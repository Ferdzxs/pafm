# Workflow Logic — Public Assets & Facilities Management

---

## 1. Cemetery & Burial Management (Simplified)

```
Citizen → Submit burial permit request (deceased details, preferred plot/section)
    → System: validate required documents (digitally)
    → Helpdesk/RMCD: verify & assign plot
    → System: check plot availability
    → Citizen: pay fees → Treasury: process → Digital OR issued
    → Burial scheduled → Digital burial record created
    → Notifications: confirmation, reminder to family
```

**States**: `draft` → `submitted` → `document_check` → `plot_assigned` → `payment_pending` → `paid` → `scheduled` → `completed`

---

## 2. Parks & Recreation Scheduling (Simplified)

```
Citizen → Select park/area + date/time → Submit reservation
    → System: check availability
    → RMCD/Approver: approve or reject
    → Fee computation (if applicable) → Payment → Digital permit
    → Notifications: approval, permit, reminder before use
```

**States**: `draft` → `submitted` → `pending_approval` → `approved` | `rejected` → `payment_pending` → `paid` → `permit_issued` → `completed` | `cancelled`

---

## 3. Facility Reservation System (Simplified)

```
Citizen → Select facility + date/time + purpose
    → System: check availability
    → Approval workflow (RMCD/Approver)
    → Digital permit
    → Usage reminders (before event)
```

**States**: `draft` → `submitted` → `pending_approval` → `approved` | `rejected` → `permit_issued` → `completed` | `cancelled`

---

## 4. Water Supply & Drainage Requests (Complex)

### 4.1 General
- Every request becomes a **Service Ticket** (utility ticket).
- **Classification**: New Water Connection | Water Leak | Drainage.

### 4.2 New Water Connection
```
Citizen → Submit request + documents
    → Document validation
    → [Conditional] HCDRD clearance (socialized housing)
    → Engineering: inspection
    → Quotation → Payment → Digital OR
    → Installation & activation
    → Notifications at each stage
```

**States**: `created` → `doc_validated` → `clearance_pending` (if HCDRD) → `inspected` → `quotation_issued` → `payment_pending` → `paid` → `installation_scheduled` → `completed`

### 4.3 Water Leak
```
Report → Urgency assessment
    → [Conditional] Excavation clearance (City Engineering)
    → Repair & closure
    → Ticket closed
```

**States**: `created` → `assessed` → `clearance_pending` (if excavation) → `repair_scheduled` → `in_progress` → `completed`

### 4.4 Drainage
```
Request → Inspection
    → Program of works
    → Material tracking
    → Work completion
    → Ticket closed
```

**States**: `created` → `inspected` → `program_of_works` → `materials_tracked` → `work_completed` → `completed`

---

## 5. Asset Inventory Tracker — Land & Buildings (Complex)

- **Scope**: Land and buildings only.
- **Modes**: Scheduled inventory (e.g. annual) | On-demand (ad-hoc).

```
Create inventory run (scheduled or on-demand)
    → Assign areas/buildings to inspectors
    → Physical inspection (data capture: condition, occupancy, documents)
    → Ownership/validation checks
    → Approval workflow (e.g. RMCD/Admin)
    → Report generation
    → Submission to COA, City Accounting, OCM
    → Digital archiving
```

**Inventory run states**: `draft` → `in_progress` → `validation` → `approval_pending` → `approved` → `reported` → `submitted` → `archived`

**Inspection item states**: `pending` → `inspected` → `validated` → `approved`

---

## 6. Cross-Cutting

- **Notifications**: Triggered on state transitions (configurable per module).
- **Payments**: Always link to Digital OR; Treasury role for reconciliation.
- **Audit**: Log all state changes and key actions (user, timestamp, old/new value where relevant).
