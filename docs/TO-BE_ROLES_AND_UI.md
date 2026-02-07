# TO-BE Process: Role-Based UI Structure

**Design rule:** Each user sees only permitted modules, has a designated sidebar, and a role-specific dashboard. No one-role-fits-all UI. All actions are logged for audit.

---

## 1. Citizen / Client

**Source:** Cemetery, Parks, Facility, Water & Drainage processes

**Responsibilities:** Submit service requests (burial, park/event, facility, water connection, leak, drainage); upload documents; pay fees online; view request status; receive notifications.

| Sidebar | Route / Purpose |
|---------|------------------|
| Dashboard | `/` — Role dashboard |
| Submit Request | `/requests/new` — Choice: Burial, Park, Facility, Water/Drainage |
| My Requests | `/requests` — List and status of own requests |
| Payments | `/payments` — Pending and completed |
| Notifications | `/notifications` |
| Profile | `/profile` |

**Dashboard widgets:** Active requests count; Pending payments; Completed services; Status timeline per request (recent).

---

## 2. Utility Business Area / Helpdesk

**Source:** Water Supply & Drainage Requests (core role)

**Responsibilities:** Log and register requests; generate service tickets; classify (new connection / leak / drainage); validate documents; generate quotations and Orders of Payment; confirm service activation; close tickets.

| Sidebar | Route / Purpose |
|---------|------------------|
| Dashboard | `/` |
| Incoming Requests | `/helpdesk/requests` — New, unregistered |
| Service Tickets | `/helpdesk/tickets` — All tickets by status |
| Document Validation | `/helpdesk/validation` — Documents to validate |
| Payments & Quotations | `/helpdesk/quotations` — Quotations and OP issued |
| Closed Requests | `/helpdesk/closed` — Closed tickets |

**Dashboard:** Requests awaiting validation; Active service tickets; Requests pending payment; Requests for closure.

---

## 3. Cemetery Office Staff

**Source:** Cemetery & Burial Management

**Responsibilities:** Check plot availability; schedule burial services; update burial records; confirm burial completion.

| Sidebar | Route / Purpose |
|---------|------------------|
| Dashboard | `/` |
| Burial Requests | `/cemetery/requests` — Pending and in-progress |
| Plot Inventory | `/cemetery/plots` — Sections, availability |
| Burial Schedule | `/cemetery/schedule` — Calendar of scheduled burials |
| Burial Records | `/cemetery/records` — Completed burials |

**Dashboard:** Pending burial requests; Scheduled burials (today/upcoming); Recently completed burials.

---

## 4. Parks & Facilities Management Staff

**Source:** Parks & Recreation + Facility Reservation

**Responsibilities:** Review reservation requests; check facility/venue availability; approve or reject; coordinate event/facility usage.

| Sidebar | Route / Purpose |
|---------|------------------|
| Dashboard | `/` |
| Reservation Requests | `/parks-facilities/requests` — Pending review |
| Venue Availability | `/parks-facilities/availability` — Parks and facilities calendar |
| Approved Events | `/parks-facilities/approved` — Approved reservations |
| Facility Usage Calendar | `/parks-facilities/calendar` — Combined view |

**Dashboard:** Pending reservations; Upcoming events; Approved facility usage (next 7 days).

---

## 5. Utility Engineering / Maintenance Team

**Source:** Water Supply & Drainage

**Responsibilities:** Site inspections; feasibility assessments; execute connections, leak repairs, drainage works; record inspection results; verify work completion.

| Sidebar | Route / Purpose |
|---------|------------------|
| Dashboard | `/` |
| Assigned Inspections | `/engineering/inspections` — Due and in progress |
| Work Orders | `/engineering/work-orders` — Active work |
| Completed Works | `/engineering/completed` — Closed work |
| Inspection Reports | `/engineering/reports` — Reports and records |

**Dashboard:** Inspections scheduled; Work in progress; Completed tasks (recent).

---

## 6. Records Management & Control Division (RMCD)

**Source:** Asset Inventory Tracker

**Responsibilities:** Trigger inventory cycles; define scope; schedule inspections; release finalized inventory documents; transmit reports to oversight offices.

| Sidebar | Route / Purpose |
|---------|------------------|
| Dashboard | `/` |
| Inventory Cycles | `/rmcd/cycles` — Create and manage cycles |
| Inventory Scope | `/rmcd/scope` — Define assets per cycle |
| Inspection Schedules | `/rmcd/schedules` — Assign and schedule |
| Inventory Reports | `/rmcd/reports` — Finalized reports |
| Archived Records | `/rmcd/archived` — Submitted and archived |

**Dashboard:** Active inventory cycles; Reports pending approval; Submitted inventory reports.

---

## 7. Inventory / Operations Team

**Source:** Asset Inventory inspection process

**Responsibilities:** Physical/ocular inspections; verify condition, usage, boundaries; validate ownership and registry data; prepare inventory reports.

| Sidebar | Route / Purpose |
|---------|------------------|
| Dashboard | `/` |
| Assigned Inspections | `/inventory/inspections` — My assigned inspections |
| Asset Records | `/inventory/assets` — Land & buildings list |
| Draft Reports | `/inventory/drafts` — Reports in preparation |

**Dashboard:** Scheduled inspections; Reports for preparation; Returned reports for correction.

---

## 8. Management / Approving Authority

**Source:** Approval steps across modules

**Responsibilities:** Review reservations, inventory reports, service requests (when applicable); approve or return for correction.

| Sidebar | Route / Purpose |
|---------|------------------|
| Dashboard | `/` |
| For Approval | `/approval/pending` — Items awaiting approval |
| Approved Items | `/approval/approved` — Recently approved |
| Returned Items | `/approval/returned` — Returned for correction |

**Dashboard:** Pending approvals (count by type); Recently approved actions; Returned items.

---

## 9. Revenue Collection & Treasury Staff

**Source:** Digital Payment Integration

**Responsibilities:** Process online payments; issue Digital OR; validate completed transactions.

| Sidebar | Route / Purpose |
|---------|------------------|
| Dashboard | `/` |
| Pending Payments | `/treasury/pending` — Awaiting confirmation |
| Completed Transactions | `/treasury/completed` — Paid and closed |
| Digital ORs | `/treasury/or` — Issued ORs |

**Dashboard:** Payments awaiting confirmation; Daily transaction summary; ORs issued today.

---

## 10. System Administrator

**Source:** System governance

**Responsibilities:** Manage users and roles; configure permissions; view audit logs; maintain system settings.

| Sidebar | Route / Purpose |
|---------|------------------|
| Dashboard | `/` |
| User Management | `/admin/users` |
| Role Management | `/admin/roles` |
| Audit Logs | `/admin/audit` |
| System Settings | `/admin/settings` |

**Dashboard:** System activity; User login logs; Security alerts.

---

## Route–Role Access Matrix (summary)

| Route prefix | citizen | helpdesk | cemetery_staff | parks_facilities_staff | utility_engineering | rmcd | inventory_ops | approving_authority | treasury | admin |
|-------------|---------|----------|----------------|------------------------|----------------------|------|---------------|--------------------|----------|-------|
| `/` (dashboard) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| `/requests` | ✓ | — | — | — | — | — | — | — | — | ✓ |
| `/helpdesk/*` | — | ✓ | — | — | — | — | — | — | — | ✓ |
| `/cemetery/*` | — | — | ✓ | — | — | — | — | — | — | ✓ |
| `/parks-facilities/*` | — | — | — | ✓ | — | — | — | — | — | ✓ |
| `/engineering/*` | — | — | — | — | ✓ | — | — | — | — | ✓ |
| `/rmcd/*` | — | — | — | — | — | ✓ | — | — | — | ✓ |
| `/inventory/*` | — | — | — | — | — | — | ✓ | — | — | ✓ |
| `/approval/*` | — | — | — | — | — | — | — | ✓ | — | ✓ |
| `/treasury/*` | — | — | — | — | — | — | — | — | ✓ | ✓ |
| `/admin/*` | — | — | — | — | — | — | — | — | — | ✓ |
| `/payments`, `/notifications`, `/profile` | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |

Admin has full access to all routes for support and audit.
