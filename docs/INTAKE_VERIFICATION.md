# Quiz intake verification — 2026-12-02

Baseline origin/main 3787bb1. Existing style, prices and calculation logic preserved. GitHub Pages serves main/root, so pushing this feature branch does not publish. No real leads submitted.

Fixed:
- Main pmk-quiz and carpet-quiz no longer perform browser no-cors Calendar POST after portal receipt. Calendar routing belongs to existing portal setting, not a second browser fallback.
- public/pmk-quiz legacy copy now uses the existing PMKLeadPortal client, explicit consent and readable durable portal receipt. Opaque HTTP response is not proof of acceptance.
- Each calculation has portalSubmissionId retained across retries and cleared by restart. Intentional new identical inquiry gets a different identity; phone is not a dedup key.
- Avoid logging exception objects from lead submission.

Checks: node tests/intake.mjs PASS. Compiles every inline JS block in all three HTML entry points; verifies main submit success, offline error, missing consent, retry identity and new inquiry identity; no direct Apps Script fetch. There is no package.json/npm check script in this repository; syntax is checked with vm.Script instead. Diff check uses cr-at-eol because original carpet-quiz.html is stored with CRLF; original line endings retained.

Browser: modified main quiz served locally at 127.0.0.1:3215. Walked size -> material -> services -> cart -> result -> additional rug offer -> contacts. Existing 2x3 synthetic/flat calculation displayed 2100 from current price feed. Price code not changed. Missing consent blocked submission visibly. At 390 and 360 viewport widths measured contact layout within viewport (351/321 px); no horizontal overflow. Chrome debugger was unavailable, so test continued in in-app browser. Final submit was not clicked with consent, to avoid production lead intake. Successful/error submission paths tested with synthetic VM portal responses, not a real production request.

Not yet verified here: actual browser quiz submission through isolated portal to CRM, iframe parent attribution and production publication. Production portal is already pmk-analytics-website-intake:20261202 according to read-only docker inspection; do not overwrite it with historical snapshots from CRM PR5. Public old copy still has historical pricing and remains a compatibility artifact, not proof of current price parity. Publishing requires review of actual iframe owner.
