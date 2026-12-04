#!/usr/bin/env bash
set -u

repo=${DEVIN_PROJECT_DIR:-$(pwd)}
cd "$repo" || exit 1

stashed=0
if ! git diff --quiet || ! git diff --cached --quiet || [ -n "$(git ls-files --others --exclude-standard)" ]; then
  echo "session-start: stashing uncommitted changes before pull"
  if git stash push --include-untracked --message "devin session-start autostash"; then
    stashed=1
  else
    echo "session-start: stash failed; pull skipped" >&2
    exit 1
  fi
fi

pull_status=0
git pull --ff-only || pull_status=$?

if [ "$stashed" -eq 1 ]; then
  echo "session-start: restoring stashed changes"
  if ! git stash pop --index; then
    echo "session-start: stash restore failed; inspect 'git stash list'" >&2
    exit 1
  fi
fi

exit "$pull_status"
