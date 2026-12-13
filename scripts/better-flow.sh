#!/bin/bash
# Daily Better Flow run (.claude/skills/better-flow/SKILL.md).
# Started by launchd at 07:00, see scripts/dev.appcollective.better-flow.plist.
# Weekdays: Cursor CLI. Saturday/Sunday with weekend_use_claude: true in
# wiki/better-flow/config.yml: Claude Code, falling back to Cursor when Claude
# has hit its usage limit. Output goes to ~/Library/Logs/better-flow.log.
set -u
export PATH="$HOME/.local/bin:/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin"
REPO="$(cd "$(dirname "$0")/.." && pwd)"
cd "$REPO" || exit 1

LOCK="$REPO/build/.better-flow.lock"
mkdir -p "$REPO/build"
if ! mkdir "$LOCK" 2>/dev/null; then
  echo "$(date '+%F %T') another run is still going ($LOCK), skipping"
  exit 0
fi
trap 'rmdir "$LOCK"' EXIT

prompt() {
  echo "Run the Better Flow skill: read .claude/skills/better-flow/SKILL.md and follow it exactly for today's run ($(date +%F)). Runner: $1. No human is watching: never ask questions, decide by the skill's rules."
}

run_cursor() {
  model=$(sed -n 's/^cursor_model:[[:space:]]*//p' wiki/better-flow/config.yml)
  echo "$(date '+%F %T') runner: cursor (${model:-auto})"
  cursor-agent -p --force --approve-mcps --output-format text --model "${model:-auto}" "$(prompt cursor)"
}

run_claude() {
  echo "$(date '+%F %T') runner: claude"
  claude -p "$(prompt claude)" \
    --permission-mode acceptEdits \
    --allowedTools "Read Edit Write Glob Grep Skill Agent \
Bash(git:*) Bash(npm:*) Bash(node:*) Bash(fastlane:*) Bash(FASTLANE_SKIP_UPDATE_CHECK=1:*) \
Bash(xcodebuild:*) Bash(xcrun:*) Bash(plutil:*) Bash(find:*) Bash(grep:*) Bash(ls:*) Bash(cat:*) \
Bash(head:*) Bash(tail:*) Bash(wc:*) Bash(sed:*) Bash(date:*) Bash(mkdir:*) Bash(cp:*) Bash(mv:*) \
mcp__plugin_aso-atlas_asoatlas__* mcp__plugin_openseo_openseo__*"
}

weekday=$(date +%u)   # 6 = Saturday, 7 = Sunday
if [ "$weekday" -ge 6 ] && grep -qE '^weekend_use_claude:[[:space:]]*true' wiki/better-flow/config.yml; then
  out="$(mktemp)"
  run_claude 2>&1 | tee "$out"
  status=${PIPESTATUS[0]}
  if [ "$status" -ne 0 ] && grep -qiE 'usage limit|limit reached|hit your limit|out of (extra )?usage|rate.?limit' "$out"; then
    echo "$(date '+%F %T') Claude is out of usage, falling back to Cursor"
    rm -f "$out"
    run_cursor
    exit $?
  fi
  rm -f "$out"
  exit "$status"
fi

run_cursor
