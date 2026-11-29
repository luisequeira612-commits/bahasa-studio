# BS-ADS GitHub Controller — Phase 6 (dry-run)

This phase introduces a deterministic proposal preview only. It is not a GitHub
API client and cannot create branches, commits, pull requests, approve changes,
or merge pull requests.

## Current behavior

- Accepts a proposal against `main` and requires the supplied base SHA to match
  the caller's observed `main` SHA.
- Limits a plan to 12 unique file paths.
- Restricts proposal paths to `autonomous/github/` and `tests/`.
- Rejects application, curriculum, audio, Service Worker, package/dependency,
  IndexedDB, backup-related, policy, orchestration, and verification paths.
- Hashes proposed text and the normalized manifest with SHA-256.
- Returns `ready_for_human_review` or `stale_base`.
- Always reports `writesPerformed: false`.

## Explicit non-capabilities

There is no network access, GitHub token, filesystem writer, command execution,
agent tool access, approval UI, branch creation, PR creation, or merge path.
The manifest hash is an integrity fingerprint of the proposal, not a signature,
identity proof, or human authorization.

## Tests

Run the focused tests with:

```sh
node --test tests/autonomous-github-controller.test.mjs
```

This code does not change the educational app, runtime, curriculum, audio,
Service Worker, IndexedDB, backup format, dependencies, or provider settings.
