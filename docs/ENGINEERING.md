# Engineering workflow

Use `develop` for integration and `main` for owner-approved stable releases. Task branches target develop; release PRs target main. Require exact-head build/typecheck, secret scan, independent review and resolved discussions. No automatic main promotion. Verify Cloudflare production branch and previews before release; no new deployment integration is required.

Owner settings: protect develop and main with required PRs, strict current checks (`Checks`, `Secret scan`), resolved conversations, no force pushes/deletion, no routine bypass; require independent approval when another eligible reviewer exists. Native auto-merge only for expressly eligible non-content changes after protections are verified; public content always needs owner approval before it enters GitHub. Enable branch cleanup if safe. Settings are not enforced by this document.

Keep CI inexpensive: standard Linux, immutable dependencies, cancellation, bounded jobs, no extra schedules beyond routine dependency maintenance, no paid services. Use the existing site hosting. Review workflow and security changes separately. No account settings or production deployment are implied by this bootstrap.

## Milestone delivery integration
Implement #6 and #8 using a verified release-to-main event, not an arbitrary push or milestone closure. Require source allowlist, accepted milestone, release SHA, authenticated dispatch, durable deduplication, bounded retry/replay and observable receipt. This event records a private case-study candidate only. Drafting requires a separate explicit owner request; writing public content requires exact copy review and a separate explicit publishing instruction. Keep the public site independent of agent runtime. No live dispatch until independently reviewed fixture tests and scoped credentials are approved. See PORTFOLIO-AGENT.md.
