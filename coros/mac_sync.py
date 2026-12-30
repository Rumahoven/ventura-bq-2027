"""Mac-only COROS publisher. No checkout, pull, rebase or force push."""
import datetime as dt
import fcntl
import json
import os
from pathlib import Path
import plistlib
import re
import shutil
import subprocess
import sys
import tempfile
import time

HOME = Path.home()
REPO = HOME / '.gemini/antigravity/scratch/bq-2027-build'
LABEL = 'com.eliwarmenhoven.ventura-bq-sync'
PLIST = HOME / 'Library/LaunchAgents' / (LABEL + '.plist')
APP = HOME / 'Library/Application Support/Ventura BQ'
LAST_FULL = APP / 'last-full-sync'
LOG = REPO / 'coros/sync.log'
DOMAIN = 'gui/' + str(os.getuid())
CUTOFF = dt.date(2027, 2, 23)
os.environ['PATH'] = '/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:' + os.environ.get('PATH','')
os.environ['GIT_TERMINAL_PROMPT'] = '0'


def git(*args, env=None, content=None):
    return subprocess.run(['git', *args], cwd=REPO, input=content, stdout=subprocess.PIPE,
                          env=env, check=True, timeout=120).stdout


def snapshot(html):
    return json.loads(re.search(rb'const D = (.*);', html)[1])


def schedule():
    morning = [dict(Hour=h, Minute=m) for h in range(6, 12) for m in range(0, 60, 15)]
    return morning + [dict(Hour=12, Minute=0), dict(Hour=18, Minute=0)]


def quick_check(now, last_full):
    # Calendar events can coalesce during sleep. Catch up on a missed full
    # sync at the first opportunity, even if the Mac wakes up after 8.
    if not (dt.time(6) <= now.time() < dt.time(12, 15)) or last_full is None:
        return False
    morning = dt.datetime.combine(now.date(), dt.time(8))
    yesterday = now.date() - dt.timedelta(days=1)
    last_due = morning if now >= morning else dt.datetime.combine(yesterday, dt.time(18))
    return last_due <= last_full <= now


def publish(quick=False):
    # An interrupted rebase in the user's checkout cannot affect this index.
    with tempfile.TemporaryDirectory(prefix='ventura-') as tmp:
        root = Path(tmp)
        env = dict(os.environ, GIT_INDEX_FILE=str(root/'index'),
                   VENTURA_CACHE=str(REPO/'coros'))
        git('fetch','--no-tags','origin','main')
        head = git('rev-parse','FETCH_HEAD').decode().strip()
        original = git('show',head+':index.html')
        source = root / 'coros'
        source.mkdir()
        for name in ('build.py','plan.py','sprite.svg','dashboard.template.html'):
            (source/name).write_bytes(git('show',head+':coros/'+name))
        before = snapshot(original)
        command = [sys.executable, str(source/'build.py'), '--fetch']
        if quick:
            command.append('--if-new')
        subprocess.run(command, input=json.dumps(before).encode() if quick else None,
                       cwd=root, env=env, timeout=1200, check=True)
        if quick and not (root/'index.html').exists():
            return
        html = (root/'index.html').read_bytes()
        after = snapshot(html)
        runs = {r['id']:r for r in after['runs']}
        if after['asof'] < before['asof'] or any(
                r['id'] not in runs or (r['splits'] and not runs[r['id']]['splits'])
                for r in before['runs']):
            raise ValueError('Incomplete COROS history. Preserving the published dashboard.')
        if len(runs) != len(after['runs']):
            raise ValueError('Duplicate activity IDs. No changes published.')
        print('Latest run:', after['runs'][-1]['date'], after['runs'][-1]['mi'], 'mi')
        if before == after:
            print('Already current.')
            LAST_FULL.touch()
            return
        git('read-tree',head,env=env)
        blob = git('hash-object','-w','--stdin',content=html).decode().strip()
        git('update-index','--add','--cacheinfo','100644',blob,'index.html',env=env)
        tree = git('write-tree',env=env).decode().strip()
        commit = git('commit-tree',tree,'-p',head,'-m',
                     'Auto-sync COROS data ('+after['asof']+')','-m',
                     'Verified: checked snapshot date, unique runs and preservation of prior runs and splits').decode().strip()
        git('push','origin',commit+':refs/heads/main')
        LAST_FULL.touch()
        print('Published',commit[:10])


def diagnose():
    print('Mac local time:',dt.datetime.now().astimezone().isoformat())
    print('COROS command:',shutil.which('coros-mcp') or 'missing')
    print('Schedule file:',PLIST,PLIST.exists())
    if PLIST.exists():
        settings = plistlib.loads(PLIST.read_bytes())
        print('Schedule:',settings.get('StartCalendarInterval'),settings.get('StartInterval'))
    state = subprocess.run(['launchctl','print',DOMAIN+'/'+LABEL],capture_output=True,text=True)
    print('Agent loaded:',state.returncode == 0)
    for line in state.stdout.splitlines():
        if re.match(r'^\s*(state|runs|last exit code) =',line):
            print(line.strip())
    repo_git = Path(git('rev-parse','--absolute-git-dir').decode().strip())
    print('Unfinished rebase:', any((repo_git/k).exists() for k in ('rebase-merge','rebase-apply')))
    # Keep device names and unrelated process details out of the output.
    if shutil.which('pmset'):
        power = subprocess.run(['pmset','-g','log'],capture_output=True,text=True)
        events = re.findall(r'^(\d{4}-\d\d-\d\d \d\d:\d\d:\d\d [+-]\d{4})\s+(Sleep|Wake|DarkWake)\s',
                            power.stdout, re.M)
        for stamp, event in events[-400:]:
            if stamp[:10] >= (dt.date.today()-dt.timedelta(days=3)).isoformat() and '07:00' <= stamp[11:16] <= '12:00':
                print(stamp,event)
    if LOG.exists():
        lines=LOG.read_text(errors='replace').splitlines()
        for line in lines[-200:]:
            if any(k in line for k in ('Starting Ventura','CONFLICT','could not apply','non-fast-forward','Pushed updated','Already current','Sync failed')):
                print(line[:160])


def install():
    # Install a separate copy so even a conflicted checkout can keep syncing.
    runner = APP/'mac_sync.py'
    config = dict(Label=LABEL,ProgramArguments=[sys.executable,str(runner),'--scheduled'],
                  RunAtLoad=True,StartCalendarInterval=schedule(),
                  StandardOutPath=str(LOG),StandardErrorPath=str(LOG),
                  EnvironmentVariables={'PATH':os.environ['PATH']})
    PLIST.parent.mkdir(parents=True,exist_ok=True)
    old = PLIST.read_bytes() if PLIST.exists() else None
    if old:
        backup = APP / ('agent-'+str(time.time_ns())+'.plist')
        backup.write_bytes(old)
        print('Previous schedule backed up at',backup)
    previous_runner = runner.read_bytes() if runner.exists() else None
    loaded = subprocess.run(['launchctl','print',DOMAIN+'/'+LABEL],capture_output=True).returncode == 0
    if loaded:
        subprocess.run(['launchctl','bootout',DOMAIN+'/'+LABEL],check=True)
    try:
        if Path(__file__).resolve()!=runner.resolve():
            shutil.copyfile(__file__,runner)
        PLIST.write_bytes(plistlib.dumps(config))
        subprocess.run(['launchctl','bootstrap',DOMAIN,str(PLIST)],check=True)
    except Exception:
        if previous_runner is not None:
            runner.write_bytes(previous_runner)
        if old:
            PLIST.write_bytes(old)
            if loaded:
                subprocess.run(['launchctl','bootstrap',DOMAIN,str(PLIST)])
        else:
            PLIST.unlink(missing_ok=True)
        raise
    print('Installed. Checks at login and every 15 minutes from 6 am through noon. '
          'Full syncs at 8 am and 6 pm Mac local time. Log:',LOG)


def main():
    os.umask(0o077)
    if dt.date.today()>CUTOFF:
        print('Past the February 23 sync cutoff.')
        if '--install' not in sys.argv and '--diagnose' not in sys.argv:
            subprocess.run(['launchctl','bootout',DOMAIN+'/'+LABEL])
        return
    if '--diagnose' in sys.argv or '--install' in sys.argv:
        diagnose()
        if '--diagnose' in sys.argv:
            return
    if not shutil.which('coros-mcp'):
        sys.exit('coros-mcp is missing from PATH. Run from your normal Mac terminal.')
    APP.mkdir(parents=True,exist_ok=True)
    with (APP/'sync.lock').open('a') as lock:
        fcntl.flock(lock,fcntl.LOCK_EX | fcntl.LOCK_NB)
        now = dt.datetime.now()
        last = dt.datetime.fromtimestamp(LAST_FULL.stat().st_mtime) if LAST_FULL.exists() else None
        quick = '--scheduled' in sys.argv and quick_check(now, last)
        print(now,'Starting Ventura BQ COROS sync...', 'morning check' if quick else 'full', flush=True)
        for attempt in range(3):
            try:
                publish(quick)
                break
            except (subprocess.SubprocessError, ValueError) as error:
                print('Sync failed:',error,flush=True)
                if attempt==2 or '--install' in sys.argv:
                    raise
                time.sleep((60,300)[attempt])
    if '--install' in sys.argv:
        install()


if __name__ == '__main__':
    main()
