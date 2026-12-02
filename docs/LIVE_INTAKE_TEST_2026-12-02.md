# Live quiz intake test — 2026-12-02

Owner explicitly requested an actual synthetic submission and readback. Sent one POST to the public portal /api/leads/intake with Origin https://kivme1984.github.io, source=calculator, conspicuous TEST / DO NOT CALL name, nonworking +70000000000. No order created and no data deleted. Calendar destination setting was pmk (value=2/version=1), unchanged.

Request ID 4c3fbc35-fe1f-4bd7-bde9-97cc160cfa58. Portal receipt 47657675-bca6-46ed-ab8f-1f407955119e, public number 02-12-2026-1, createdAt 2026-12-02T11:08:38.759Z. Read-only SQLite lookup: one portal lead, status=new, destination=pmk; zero queue rows; no calculator_deliveries entry. Read-only PostgreSQL lookup by portal/request external IDs: zero matching CRM leads. Repeat same body from server through public HTTPS endpoint returned same receipt/duplicate=true. Local retry hit TLS handshake timeout; retry from VPS succeeded. No false duplicate lead observed.

RESULT: FAIL for dual delivery. Portal acceptance works, actual production forwarding is missing. Runtime image pmk-analytics-website-intake:20261202 has server/leads source without bridge registration, despite CRM_SERVICE_TOKEN/CRM_OUTBOX_ENABLED/CRM_INTAKE_URL variable names existing and CRM intake enabled/configured. Values were not printed. Existing crm_delivery_outbox table is not evidence that current runtime enqueues new requests.

CRM /api/ready status=ok, version=0.30.3; image pmk-crm:61b71f76e984. Production must not be overwritten with old PR5 code. Next safe correction: patch the current portal runtime source preserving site-admin/price functionality; wire atomic enqueue + worker; test candidate and backup, then explicit controlled activation (issue4 prohibits automatic production deploy). After activation replay only this known missing synthetic lead with same stable ID, verify one CRM lead; do not bulk-import history. No activation performed in this test.

Scope limitation: submitted the real quiz-shaped portal contract directly, not a complete browser quiz submission. Quiz draft PR2 still unmerged/unpublished. Full browser cross-origin and test delivery after forwarding fix remain open.
