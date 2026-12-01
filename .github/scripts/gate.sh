#!/usr/bin/env bash
# The always-run `ci` verdict. Inputs (env): CHANGES, LINT, UNIT, E2E (job results) and the changes outputs.
# On a green full pull-request run, records the tested tree and parent as refs/verified/<tree>/<parent>.
set -euo pipefail
fail() { echo "ci: FAIL - $*"; exit 1; }
[ "$CHANGES" = success ] || fail "changes job $CHANGES"
[ "$DRAFT_BLOCKED" = true ] && fail "draft pull request: ci runs when it is ready for review"
if [ "$TRAINED" = true ]; then
  for r in "$LINT" "$UNIT" "$E2E"; do [ "$r" = skipped ] || fail "trained head ran work jobs ($LINT/$UNIT/$E2E)"; done
  echo "ci: ok - trained: identical tree and parent passed before merge ($EVIDENCE)"; exit 0
fi
[ "$LINT" = success ] || fail "lint $LINT"
if [ "$SCOPE" = docs ]; then
  echo "ci: ok - docs-only change, lint passed"; exit 0
fi
[ "$UNIT" = success ] || fail "unit $UNIT"
[ "$E2E" = success ] || fail "e2e $E2E"
echo "ci: ok - full run"
if [ "$EVENT" = pull_request ]; then
  git config user.name sbx-ci
  git config user.email sbx-ci@users.noreply.github.com
  [ "$(git rev-parse 'HEAD^{tree}')" = "$TREE" ] || fail "checkout moved: tree differs from the changes job"
  v=$(git commit-tree "$TREE" -p "$PARENT" -m "verified: run $GITHUB_RUN_ID attempt $GITHUB_RUN_ATTEMPT pr $PR branch $HEAD_REF head $PR_HEAD merge $(git rev-parse HEAD)")
  if git push -q origin "$v:refs/verified/$TREE/$PARENT" 2>/dev/null; then echo "recorded refs/verified/$TREE/$PARENT"
  else echo "tree already verified on this parent"; fi
fi
