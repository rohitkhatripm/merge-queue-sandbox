# merge-queue-sandbox

A disposable, public sandbox for a merge-queue experiment. Everything here is synthetic: a toy bookshop
service in TypeScript with unit tests, a small lint, and a slow synthetic end-to-end check. There is no product
code, no real data and no secrets.

The experiment merges the same scripted set of pull requests into a protected `main` in two ways:

- **A**: a batching merge-train script run by the lead.
- **B**: a hosted merge queue.

## CI (`.github/workflows/ci.yml`)

- `changes` decides what runs. Draft pull requests run nothing and fail `ci`, except batch branches
  (`train-*`, `mergify/merge-queue/*`), which always run everything. Docs-only pull requests run lint only.
- `lint`, `unit` and `e2e` are the work jobs. They run in three capacity lanes (job concurrency groups with a
  queue): e2e alternates over two lanes and lint and unit share the third, so at most three work jobs run at once
  across the repository.
- `ci` is the required check and always reports. A green full pull-request run records the tested tree and
  its parent under `refs/verified/<tree>/<parent>`.
- On a push to `main`, a head whose tree and parent were both verified before merge skips the work jobs
  ("trained"); every other head runs everything.
- `deploy` (synthetic) runs on a push to `main` only after that head's own full run is green, or with trained
  evidence. `deploy-log` records every head, with counters for unverified code reaching `main` and deployment.

## Approvals (`.github/workflows/approval.yml`)

The `lead-approved` label is bound to a head commit by an `approved-head: <sha>` comment. A push after
approval, or a label without a matching comment, removes the label.

## Local

```sh
npm ci
npm run lint
npm test
E2E_SECONDS=5 npm run e2e
```
