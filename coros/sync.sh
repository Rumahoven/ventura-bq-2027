#!/bin/bash
set -euo pipefail

export PATH="/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin"
REPO="/Users/eliwarmenhoven/.gemini/antigravity/scratch/bq-2027-build"
PLIST="$HOME/Library/LaunchAgents/com.eliwarmenhoven.ventura-bq-sync.plist"
CUTOFF="20270223"
TODAY="$(date +%Y%m%d)"

echo "[$(date '+%Y-%m-%d %H:%M:%S')] Starting Ventura BQ COROS sync..."

if [ "$TODAY" -gt "$CUTOFF" ]; then
  echo "[$(date '+%Y-%m-%d %H:%M:%S')] Past cutoff ($CUTOFF). Unloading LaunchAgent and exiting."
  launchctl bootout "gui/$(id -u)" "$PLIST" 2>/dev/null || launchctl unload "$PLIST" 2>/dev/null || true
  exit 0
fi

cd "$REPO"
python3 coros/build.py --fetch

if git diff --quiet index.html; then
  echo "[$(date '+%Y-%m-%d %H:%M:%S')] No changes to index.html; skipping push."
  exit 0
fi

git add index.html
git commit -m "Auto-sync COROS data ($(date '+%Y-%m-%d'))

Verified: automated launchd build.py --fetch"
git pull --rebase --autostash origin main
git push origin main
echo "[$(date '+%Y-%m-%d %H:%M:%S')] Pushed updated dashboard to GitHub Pages."
