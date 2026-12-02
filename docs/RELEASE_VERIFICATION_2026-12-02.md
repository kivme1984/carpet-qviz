# Quiz release verification — 2026-12-02

Explicit owner instruction to apply the fixes. PR2 merged at 8c80fa5ab2cd9283d6f48f88702dcedac4c0ac7c. GitHub Pages run 46963783280 completed successfully. Downloaded published HTML from release URL and exact existing Tilda iframe URL: retry loader, per-flow portalSubmissionId and removal of blind browser Calendar POST all present. Existing prices/calculation unchanged; no Tilda publication required because iframe URL serves updated Pages content.

Pre-release tests: node tests/pricing-loader.mjs and node tests/intake.mjs PASS. Published browser test through ordinary controls: default 2x3 synthetic/flat rug, no extra services -> 2100 RUB; cart, result, additional-rug offer, contact form, consent and submit all completed. Conspicuous TEST / DO NOT CALL name, nonworking phone, test address (no real personal data). UI showed receipt 02-12-2026-10.

Portal receipt f807e1d7-b506-49f3-b776-af0d548621f6, delivery sent, last_error=null. Production PostgreSQL readback: CRM lead 7ced08db-15ff-47a5-8a30-e9728d6dc5a9, external_id matches portal, source=calculator, status=new, details.total=2100. This verifies actual published quiz -> PMK portal -> durable queue -> CRM, not a VM-only success. No Calendar event/order created (portal destination pmk).

Cleanup as previously instructed: this one known synthetic lead removed reversibly from portal via existing login/CSRF PATCH API, session logged out; CRM counterpart removed through private loopback invocation of existing removal route on owner instruction with owner actor/audit. Both removals returned success, no other leads targeted. CRM ready remains ok/0.30.3. Earlier synthetic receipts 1-9 remain removed; no cleanup of customer history.

No false claim of exact prior network root cause: earlier failure was intermittent. Published mitigation retries once, exposes a retry button and keeps pricing blocked if invalid/unavailable. Tests cover persistent outage and malformed base rates; successful live submission verifies normal public path. No rates changed and no advertising launched.

Rollback: revert PR2 merge in a new Git commit and let Pages rebuild; do not revert unrelated price updates or alter stored CRM/portal data. Reverting also removes intake safety fixes; prefer targeted revert if only loader behavior changes.
