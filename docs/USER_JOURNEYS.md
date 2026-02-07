# Sample User Journeys — End-to-End (TO-BE)

Each journey follows the full lifecycle with role hand-offs, status transitions, and audit logging.

---

## Journey 1: New Water Connection

| Step | Role | Action | System state / Audit |
|------|------|--------|----------------------|
| 1 | Citizen | Submits water connection request; uploads documents | Request created → `created`; audit: `request_created` |
| 2 | Helpdesk | Logs request; generates service ticket; classifies “New water connection” | Ticket status `created`; audit: `ticket_generated` |
| 3 | Helpdesk | Validates submitted documents | Status `doc_validated`; audit: `documents_validated` |
| 4 | (Conditional) | System or Helpdesk requests HCDRD clearance | Clearance record created; status `clearance_pending` if required |
| 5 | Utility Engineering | Conducts site inspection; records result | Status `inspected`; audit: `inspection_recorded` |
| 6 | Helpdesk | Generates quotation and Order of Payment | Status `quotation_issued`; audit: `quotation_generated` |
| 7 | Citizen | Pays online | Payment record; status `payment_pending` → `paid`; audit: `payment_received` |
| 8 | Treasury | Validates payment; issues Digital OR | OR record linked to payment; audit: `or_issued` |
| 9 | Utility Engineering | Performs installation; marks completion | Status `installation_scheduled` → `completed`; audit: `installation_completed` |
| 10 | Helpdesk | Confirms service activation; closes ticket | Status `completed`; audit: `ticket_closed` |
| 11 | System | Sends notifications to Citizen (and relevant staff) | Notification records |

**End-to-end:** Create → Validate → Inspect → (Clearance) → Quotation → Payment → OR → Installation → Close → Notify.

---

## Journey 2: Burial Permit

| Step | Role | Action | System state / Audit |
|------|------|--------|----------------------|
| 1 | Citizen | Submits burial permit request; uploads documents | Burial request `submitted`; audit: `burial_request_submitted` |
| 2 | Cemetery Office | Checks plot availability; assigns plot | Status `plot_assigned`; audit: `plot_assigned` |
| 3 | (System / Treasury) | Fee computed; payment link or OP | Status `payment_pending` |
| 4 | Citizen | Pays fee | Payment + OR; status `paid` |
| 5 | Cemetery Office | Schedules burial date | Status `scheduled`; audit: `burial_scheduled` |
| 6 | Cemetery Office | Confirms burial completion; updates record | Burial record created; status `completed`; audit: `burial_completed` |
| 7 | System | Notifications to family / Citizen | Notification records |

**End-to-end:** Submit → Plot assign → Payment → Schedule → Complete → Notify.

---

## Journey 3: Park / Facility Reservation

| Step | Role | Action | System state / Audit |
|------|------|--------|----------------------|
| 1 | Citizen | Submits park or facility reservation | Reservation `submitted`; audit: `reservation_submitted` |
| 2 | Parks & Facilities Staff | Reviews request; checks availability | Status `pending_approval` (or rejected) |
| 3 | Management / Approving Authority | Approves or returns for correction | Status `approved` or `returned`; audit: `reservation_approved` / `returned` |
| 4 | (If fee) Citizen | Pays; Treasury processes and issues OR | Status `paid`; permit issued |
| 5 | Parks & Facilities Staff | Permit issued; usage reminder scheduled | Status `permit_issued`; audit: `permit_issued` |
| 6 | System | Sends reminder before event | Notification |

**End-to-end:** Submit → Review → Approve → (Pay) → Permit → Remind.

---

## Journey 4: Asset Inventory (RMCD → Inventory Team → Approval → Submission)

| Step | Role | Action | System state / Audit |
|------|------|--------|----------------------|
| 1 | RMCD | Creates inventory cycle; defines scope (land & buildings) | Cycle `draft` → `in_progress`; audit: `cycle_created` |
| 2 | RMCD | Schedules inspections; assigns to Inventory/Operations | Inspection assignments created; audit: `inspections_scheduled` |
| 3 | Inventory / Operations | Performs physical inspection; verifies condition, ownership | Inspection record `inspected`; audit: `inspection_completed` |
| 4 | Inventory / Operations | Prepares draft inventory report | Report draft; status `validation` |
| 5 | RMCD | Reviews; releases finalized report | Status `approval_pending`; audit: `report_finalized` |
| 6 | Management / Approving Authority | Approves or returns for correction | Status `approved` or returned; audit: `report_approved` / `returned` |
| 7 | RMCD | Transmits to COA, City Accounting, OCM | Status `submitted`; audit: `report_submitted` |
| 8 | RMCD | Archives cycle | Status `archived`; audit: `cycle_archived` |

**End-to-end:** Create cycle → Scope → Schedule → Inspect → Draft report → Approve → Submit → Archive.

---

## Cross-Cutting Rules

- **Status transitions:** Only allowed per role and current status (enforced in application layer and optionally in DB).
- **Audit:** Every state change and critical action writes to `audit_logs` (user_id, entity_type, entity_id, action, old_values, new_values, created_at).
- **Notifications:** Triggered on transitions (e.g. “Request approved”, “Payment received”, “Inspection assigned”).
- **Delete:** Restricted; admin-only and always logged.
