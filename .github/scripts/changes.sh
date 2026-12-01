#!/usr/bin/env bash
# Decides what this ci run does. Inputs (env): EVENT, DRAFT, HEAD_REF, RUN_NUMBER. Writes to $GITHUB_OUTPUT.
#  - Drafts run nothing and fail `ci`, except batch branches (train-*, mergify/merge-queue/*), which always run everything.
#  - A pull request that only touches *.md runs lint only (scope=docs). Batch branches and main are always scope=full.
#  - On a push to main: premerge=true when this exact tree passed a full pull-request run (refs/verified/<tree>/*);
#    trained=true when it passed on this exact parent too and the commit has one parent. Trained heads skip the work jobs.
#  - Work jobs rotate over three capacity slots by run number, so at most three work jobs run at once repo-wide.
set -euo pipefail
tree=$(git rev-parse 'HEAD^{tree}')
parent=$(git rev-parse 'HEAD^1')
nparents=$(( $(git rev-list --parents -n1 HEAD | wc -w) - 1 ))
batch=false
case "${HEAD_REF:-}" in train-*|mergify/merge-queue/*) batch=true ;; esac
run=true; draft_blocked=false; scope=full; premerge=false; trained=false; evidence=none
if [ "$EVENT" = pull_request ]; then
  if [ "${DRAFT:-false}" = true ] && [ $batch = false ]; then run=false; draft_blocked=true; fi
  if [ $batch = false ]; then
    files=$(git diff --name-only HEAD^1 HEAD)
    if [ -n "$files" ] && ! grep -qvE '\.md$' <<<"$files"; then scope=docs; fi
  fi
fi
if [ "$EVENT" = push ]; then
  refs=$(git ls-remote origin "refs/verified/$tree/*" | awk '{print $2}')
  [ -n "$refs" ] && premerge=true
  if [ "$nparents" = 1 ] && grep -qx "refs/verified/$tree/$parent" <<<"$refs"; then
    git fetch -q --no-tags origin "refs/verified/$tree/$parent"
    if [ "$(git rev-parse 'FETCH_HEAD^{tree}')" = "$tree" ] && [ "$(git rev-parse 'FETCH_HEAD^1')" = "$parent" ]; then
      trained=true
      evidence=$(git log -1 --format=%s FETCH_HEAD | tr '\t' ' ')
    fi
  fi
fi
n=${RUN_NUMBER:-0}
{
  echo "run=$run"; echo "draft_blocked=$draft_blocked"; echo "scope=$scope"; echo "batch=$batch"
  echo "premerge=$premerge"; echo "trained=$trained"; echo "evidence=$evidence"
  echo "tree=$tree"; echo "parent=$parent"
  echo "slot_lint=$(( n % 3 + 1 ))"; echo "slot_unit=$(( (n + 1) % 3 + 1 ))"; echo "slot_e2e=$(( (n + 2) % 3 + 1 ))"
} >> "$GITHUB_OUTPUT"
echo "event=$EVENT ref=${HEAD_REF:-main} run=$run draft_blocked=$draft_blocked scope=$scope premerge=$premerge trained=$trained"
