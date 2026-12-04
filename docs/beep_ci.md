# CI verification

This library verifies pull requests and its default branch on disposable CI
runners. the CI dependency manifest declares complete immutable sibling commits and source
paths. Public references clone without authentication; private references use
only the job-scoped, read-only credential file through Git's credential pipe.

The actual runtime is Perl 5.40.2, relocatable SDK 5.40.2.1, with Mise 2026.10.3
and Python 3.14.3. Browser/MCP jobs additionally use Node 22.23.3; MCP uses uv
0.12.23 and its reference harness's locked official clients. CPAN dependencies
install into the disposable job directory, with declared constraints checked
before testing. The full configure/build/runtime CPAN distribution closure is pinned in
`ci/deps.lock.json` with exact archive URLs and SHA256 hashes, using the same
`ci/lock_deps.py` generator as selecto-perl. Dependencies install before sibling
checkout, into a fresh prefix, from a verified local-only mirror. Missing or
dynamically requested unlisted dependencies fail closed; no public CPAN resolver
is available during installation. Refresh deliberately with Perl 5.40.2 and
`python3 ci/lock_deps.py --cache /path/to/archives`, then review the lock diff.
Use `--check` to regenerate and compare without writing. The lock records the
exact seeds from `ci/deps.txt` and `dynamic_config` review flags for all 42
archives. Installation checks seed agreement and every requirement constraint
against the locked providers and Perl 5.40.2 SDK core before downloading.
Builders receive only PATH, LANG and SDKROOT plus isolated HOME, TMPDIR and
cpanm home. The disposable Linux CI guest uses `--unprivileged`; VM installs
without it fail. Local non-VM tooling can invoke `deps.py` directly without that
flag. Dependency builds finish and their processes are terminated before sibling
checkout.

The workflow installs mise SDKs under `/opt/hostedtoolcache/mise`, prepared
runner-owned with mode 0755 before mise-action runs. The CPAN build uid can
execute Perl there while `/home/runner` retains its private permissions.
Dependency-stage reports include only exact, source-authored boundary failure
messages; arbitrary builder stderr remains private.

`python3 -B ci/test_deps.py` checks the offline installer boundary.

The workflow runs the complete package verifier, mandatory native controls,
and distribution tests. Raw command output stays in bounded temporary files;
artifacts contain stage statuses, TAP counts/skips and source/runtime identities.
SQL Patterns' six-dialect output is compilation evidence; optional database
backends are not certified by this workflow. No production database is used.

The pinned MCP sibling supplies the real Explorer URL builder for the saved-view
round-trip assertions. The API Console source pin must match both committed
shared CSS and the packaged Console assets; changing generated assets also
requires advancing that source pin.
