# Database Entities — Public Assets & Facilities Management

---

## Core / Shared Entities

| Entity | Description |
|--------|-------------|
| **profiles** | Extended user profile (linked to Supabase Auth); role, department, contact |
| **citizens** | Citizen registry snapshot or link; name, address, contact for requests |
| **audit_logs** | Who, what, when, entity_type, entity_id, old/new values (JSON) |
| **notifications** | Recipient, channel (email/sms), subject, body, sent_at, read_at |
| **payments** | Amount, reference (request/ticket), status, payment_gateway_ref, or_number |
| **official_receipts** | OR number, payment_id, pdf_url, issued_at |
| **documents** | Uploaded files; entity_type, entity_id, document_type, file_url, verified_at |

---

## Cemetery & Burial

| Entity | Description |
|--------|-------------|
| **burial_requests** | Applicant, deceased details, preferred_section/plot_id, status, requested_date |
| **cemetery_plots** | Section, lot number, row, status (available/reserved/occupied), burial_request_id |
| **burial_records** | burial_request_id, plot_id, actual_burial_date, remarks |

---

## Parks & Recreation

| Entity | Description |
|--------|-------------|
| **parks** | Name, location, description, default_fee, is_active |
| **park_schedules** | park_id, date, time_slot, is_blocked (maintenance) |
| **park_reservations** | park_id, citizen_id, date, time_slot, status, fee, permit_url |
| **recreation_areas** | Similar to parks if distinct; or reuse parks with type |

---

## Facility Reservation

| Entity | Description |
|--------|-------------|
| **facilities** | Name, type, capacity, default_fee, is_active |
| **facility_schedules** | facility_id, date, time_slot, is_blocked |
| **facility_reservations** | facility_id, citizen_id, date, time_slot, purpose, status, permit_url |

---

## Water & Drainage

| Entity | Description |
|--------|-------------|
| **utility_tickets** | ticket_number, classification (new_connection \| leak \| drainage), status, citizen_id, address, created_by |
| **utility_ticket_events** | ticket_id, event_type, payload (JSON), created_by, created_at |
| **water_connections** | ticket_id (new_connection), quotation_amount, installation_date, meter_number |
| **water_leak_repairs** | ticket_id, urgency, excavation_clearance_ref, repair_date |
| **drainage_works** | ticket_id, program_of_works_url, materials_json, completion_date |
| **clearances** | ticket_id or request_id, clearance_type (hcdrd \| excavation), external_ref, status |

---

## Asset Inventory

| Entity | Description |
|--------|-------------|
| **asset_inventory_runs** | Run type (scheduled \| on_demand), period_from, period_to, status, approved_by |
| **assets** | Type (land \| building), code, name, location, current_custodian, status |
| **asset_inspections** | inventory_run_id, asset_id, inspected_at, inspected_by, condition, occupancy, notes, status |
| **inventory_reports** | inventory_run_id, report_type (coa \| accounting \| ocm), file_url, submitted_at |
| **inventory_submissions** | inventory_run_id, recipient (COA \| City Accounting \| OCM), submitted_at |

---

## Enums (PostgreSQL)

- **request_status**: draft, submitted, document_check, pending_approval, approved, rejected, payment_pending, paid, scheduled, completed, cancelled, etc. (module-specific where needed)
- **ticket_classification**: new_connection, leak, drainage
- **ticket_status**: created, doc_validated, clearance_pending, assessed, inspected, quotation_issued, repair_scheduled, in_progress, work_completed, completed
- **user_role**: citizen, helpdesk, engineering, rmcd, approver, treasury, admin
- **asset_type**: land, building
