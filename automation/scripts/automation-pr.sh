#!/usr/bin/env bash
# Shared helper for scheduled jobs that produce file changes.
#
# Why: main is a protected branch (changes must arrive through a pull
# request), so jobs that used to "git push" straight to main now fail.
# This helper keeps each job's output on its own rolling branch and
# makes sure exactly one pull request is open for it. A person reviews
# and merges that pull request; nothing reaches the live site unreviewed.
#
# Usage (inside a workflow, after actions/checkout with fetch-depth: 0):
#   automation-pr.sh prepare <branch> <bot-name>
#       Run BEFORE the job's own work. Switches to the rolling branch
#       (continuing from earlier unmerged runs if it exists) and brings
#       in the latest main.
#   automation-pr.sh publish <branch> <pr-title> <pr-body> <commit-msg> <path>...
#       Run AFTER the work. Commits the listed paths if they changed,
#       pushes the branch (plain push, never forced) and opens a pull
#       request unless one is already open.
#
# Needs GH_TOKEN in the environment for the publish step.
set -euo pipefail

BASE="${AUTOMATION_BASE_BRANCH:-main}"
cmd="${1:-}"; branch="${2:-}"
if [ -z "$cmd" ] || [ -z "$branch" ]; then
  echo "usage: automation-pr.sh prepare|publish <branch> ..." >&2
  exit 64
fi
case "$branch" in
  automation/*) ;;
  *) echo "refusing: branch must start with automation/ (got '$branch')" >&2; exit 64 ;;
esac

case "$cmd" in
  prepare)
    bot="${3:-automation-bot}"
    git config user.name "$bot"
    git config user.email "contact@aegibit.com"
    git fetch --quiet origin "$BASE"
    if git fetch --quiet origin "$branch" 2>/dev/null; then
      echo "[automation-pr] continuing existing branch $branch"
      git checkout --quiet -B "$branch" FETCH_HEAD
      # Bring in the newest main. If both sides changed the same lines,
      # main wins: it is the reviewed copy.
      git merge --quiet --no-edit -X theirs "origin/$BASE"
    else
      echo "[automation-pr] starting $branch from $BASE"
      git checkout --quiet -B "$branch" "origin/$BASE"
    fi
    ;;

  publish)
    title="${3:?pr title required}"; body="${4:?pr body required}"; msg="${5:?commit message required}"
    shift 5
    if [ "$#" -eq 0 ]; then echo "publish needs at least one path" >&2; exit 64; fi
    for p in "$@"; do
      if [ -e "$p" ]; then git add -- "$p"; fi
    done
    if git diff --cached --quiet; then
      echo "[automation-pr] no changes to publish"
      exit 0
    fi
    git commit --quiet -m "$msg"
    git push --quiet origin "HEAD:refs/heads/$branch"
    open="$(gh pr list --head "$branch" --base "$BASE" --state open --json number --jq '.[0].number // empty')"
    if [ -n "$open" ]; then
      echo "[automation-pr] pull request #$open already open, updated with a new commit"
    else
      gh pr create --base "$BASE" --head "$branch" --title "$title" --body "$body"
    fi
    ;;

  *)
    echo "unknown command: $cmd" >&2
    exit 64
    ;;
esac
