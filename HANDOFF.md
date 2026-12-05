# HANDOFF: messages-saver-open-source (Open Chat Archiver)

## 2026-12-04

**What it is:** a Manifest V3 Chrome extension with no dependencies. It exports your own Facebook and Messenger conversations to JSON, CSV, TXT or HTML, using DOM-only capture of messages already rendered on the page. It sends nothing over the network. Pre-1.0.

**Where it stands (origin/main `519c063`):**
- PR #6 merged 2026-12-04. It keeps capture alive while history loads slowly and when the DOM is replaced.
- Last release cut: v0.1.2 (2026-05-01). There have been no releases since #6.
- Open issues: #2 (the popup marks unsupported Facebook pages as capture-ready), #3 (the release ZIP ships a README without its referenced assets), #4 (the capture buffer leaks across thread switches).
- Remote branches still present: `claude/thirsty-yonath-ba10fd`, `preserve/worktree-main-a5d97c6-20260918`, `reconcile/stash-2026-12-03-0`, `reconcile/2026-10-17/wip-main`, `reconcile/2026-12-03/messages-saver-local-edits`, `temp-merge-branch`. These are preserve/reconcile refs. Review them before deleting any.

**Next steps:**
1. Triage issues #4 and #2. Both are capture-correctness bugs.
2. Fix #3, then cut v0.1.3 so the #6 fix ships.
3. GitHub Actions on these accounts is billing-blocked, so run the repo's local checks (see `CONTRIBUTING.md` and `scripts/`) as the gate.

**Ownership:** `.github/CODEOWNERS` default `* @tyhallcsu @essremodel`.
