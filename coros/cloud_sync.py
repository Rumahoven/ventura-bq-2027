"""Collect an incremental public supplement. Session state stays in a separate private repo."""
import contextlib
import datetime as dt
import json
import os
from pathlib import Path
import re
import shlex
import subprocess
import sys
import tempfile

import backup
import build

STATE = 'git@github.com:Rumahoven/ventura-coros-state.git'
HOST = 'github.com ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIOMqqnkVzrm0SdG6UOoqKLsabgH5C9okWi0dh2l9GKJl'
CUTOFF = dt.date(2027, 2, 23)


@contextlib.contextmanager
def private_session(root):
    from cryptography.fernet import Fernet
    cipher = Fernet(os.environ.pop('SESSION_KEY').encode())
    key = root / 'deploy'
    key.write_text(os.environ.pop('STATE_SSH_KEY').rstrip() + '\n')
    hosts = root / 'known_hosts'
    hosts.write_text(HOST + '\n')
    ssh = shlex.join(['ssh', '-F', '/dev/null', '-i', str(key),
                      '-o', 'IdentitiesOnly=yes', '-o', 'BatchMode=yes',
                      '-o', 'StrictHostKeyChecking=yes', '-o', 'UserKnownHostsFile='+str(hosts)])
    state = root / 'state'

    def git(*args):
        subprocess.run(['git', *args], cwd=root, env=dict(os.environ, GIT_SSH_COMMAND=ssh),
                       capture_output=True, check=True, timeout=45)

    git('clone', '--depth=1', '--single-branch', '--branch=main', STATE, 'state')
    blob = state / 'session.bin'
    if blob.is_symlink() or not blob.is_file():
        raise ValueError('Missing private state')
    original = cipher.decrypt(blob.read_bytes())
    session = root / 'token.json'
    session.write_bytes(original)
    os.environ.update(MCP_ISSUER_URL='https://mcpus.coros.com',
                      MCP_CACHE_PATH=str(session), MCP_CACHE_ROOT=str(root))
    try:
        yield
    finally:
        # The CLI can renew its grant before a later data request fails.
        # Save that renewal even if no public update can be made.
        if not session.is_file():
            raise ValueError('Session could not be renewed')
        current = session.read_bytes()
        if current != original:
            credentials = json.loads(current)
            if not all(credentials.get(k) for k in ('access_token', 'refresh_token', 'client_id')):
                raise ValueError('Incomplete session')
            blob.write_bytes(cipher.encrypt(current))
            if cipher.decrypt(blob.read_bytes()) != current:
                raise ValueError('Invalid encrypted state')
            git('-C', 'state', '-c', 'user.name=Ventura sync', '-c', 'user.email=sync@users.noreply.github.com',
                'commit', '-qm', 'Renew encrypted session', '-m',
                'Verified: session fields and authenticated encryption round trip', '--', 'session.bin')
            git('-C', 'state', 'push', 'origin', 'HEAD:main')


def combined(base, prior):
    return dict(runs=base['runs'] + [{'splits': []} | r for r in prior['runs']],
                bikes=base['bikes'] + [b for rides in prior.get('bikes', {}).values() for b in rides],
                sleep=base['sleep'] + prior['sleep'])


def validate(data, base, prior):
    if set(data) - {'runs','bikes','sleep','hrv','rhr','load','fitness'}:
        raise ValueError('Unexpected supplement field')
    fields = {'id','date','mi','secs','pace','hr','splits','gap','gain','loss'}
    runs = {r['id']:r for r in data['runs']}
    if len(runs) != len(data['runs']):
        raise ValueError('Duplicate activity')
    for r in data['runs']:
        if set(r) - fields or not r['id'].isdigit() or r['mi'] <= 0 or r['secs'] <= 0:
            raise ValueError('Invalid activity')
    for s in data['sleep']:
        if set(s) - {'date','mins','score','deep','rem','hrAvg','hrMin'}:
            raise ValueError('Unexpected sleep field')
    for rides in data.get('bikes', {}).values():
        for ride in rides:
            if set(ride) - {'date','mins','hr','name'} or ride.get('name') != 'Bike':
                raise ValueError('Unexpected bike field')
    if set(data.get('fitness', {})) - {'vo2','level','thr','k5','k10','half','mar','recovery','recLevel'}:
        raise ValueError('Unexpected fitness field')
    for metric, width in [('hrv', 6), ('rhr', 2), ('load', 5)]:
        for row in data.get(metric, []):
            if len(row) != width or any(type(v) not in (int,float,str) for v in row):
                raise ValueError('Unexpected reading')
    known = {r['id']:r for r in base['runs']}
    for r in prior['runs']:
        current = runs.get(r['id']) or known.get(r['id'])
        if not current or (r.get('splits') and not current.get('splits')):
            raise ValueError('Lost activity or laps')


def collect(full):
    base = json.loads(re.search(r'^const D = (.+);$', (backup.ROOT/'index.html').read_text(), re.M)[1])
    prior = json.loads(backup.TARGET.read_text()[len(backup.PREFIX):].strip().rstrip(';'))
    if not full and not build.morning_changes(combined(base, prior)):
        return None
    data = backup.fetch(base, prior)
    validate(data, base, prior)
    if data != prior:
        public = json.dumps(data, separators=(',', ':'), allow_nan=False)
        credentials = json.loads(Path(os.environ['MCP_CACHE_PATH']).read_bytes())
        if any(credentials[k] in public for k in ('access_token', 'refresh_token', 'client_id')):
            raise ValueError('Private value in output')
        return backup.PREFIX + public + ';\n'
    return None


def main():
    if build.TODAY > CUTOFF:
        return
    os.umask(0o077)
    trigger = os.getenv('TRIGGER')
    now = dt.datetime.now()
    full = not trigger or trigger == '3 12,18 * * *' or (now.hour == 8 and now.minute < 18)
    stage = 'opening private session'
    try:
        with tempfile.TemporaryDirectory() as tmp, private_session(Path(tmp)):
            stage = 'collecting or renewing COROS data'
            # All provider and collector output is private, including errors.
            with open(os.devnull, 'w') as sink, contextlib.redirect_stdout(sink), contextlib.redirect_stderr(sink):
                update = collect(full)
        if update:
            backup.TARGET.write_text(update)
            print('Supplement validated. New data available.')
        else:
            print('Dashboard already current.')
    except (Exception, SystemExit):
        sys.exit('Failed while ' + stage + '. No dashboard data published.')


if __name__ == '__main__':
    main()
