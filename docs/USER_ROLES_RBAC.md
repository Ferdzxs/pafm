# User Roles & RBAC (TO-BE Only)

Roles are derived strictly from the approved TO-BE process. No invented roles.

---

## Roles

| # | Role | Code | Responsibilities (summary) |
|---|------|------|----------------------------|
| 1 | Citizen / Client | `citizen` | Submit requests (burial, park, facility, water/drainage); upload docs; pay fees; view status; receive notifications |
| 2 | Utility Business Area / Helpdesk | `helpdesk` | Log requests; generate tickets; classify; validate documents; quotations/OP; confirm activation; close tickets |
| 3 | Cemetery Office Staff | `cemetery_staff` | Plot availability; schedule burials; update burial records; confirm completion |
| 4 | Parks & Facilities Management Staff | `parks_facilities_staff` | Review reservations; check availability; approve/reject; coordinate usage |
| 5 | Utility Engineering / Maintenance Team | `utility_engineering` | Inspections; feasibility; execute connections/repairs/drainage; record results; verify completion |
| 6 | Records Management & Control Division | `rmcd` | Trigger cycles; define scope; schedule inspections; release reports; transmit to oversight |
| 7 | Inventory / Operations Team | `inventory_ops` | Physical inspections; verify condition/ownership; prepare inventory reports |
| 8 | Management / Approving Authority | `approving_authority` | Review and approve (or return) reservations, reports, service requests |
| 9 | Revenue Collection & Treasury Staff | `treasury` | Process payments; issue Digital OR; validate transactions |
| 10 | System Administrator | `admin` | Users; roles; permissions; audit logs; system settings |

---

## Access Rules

- Each user **sees only** their permitted modules (route and sidebar filtered by role).
- Each user has a **designated sidebar** (see TO-BE_ROLES_AND_UI.md).
- Each user has a **role-specific dashboard** (widgets and counts per role).
- **Admin** has full access to all routes for support and audit; other roles have no access to other roles’ operational routes.
- **Audit:** All critical actions are logged; only admin (and designated roles per policy) can view audit logs.

---

## Permission Matrix (Resource × Role)

| Resource | citizen | helpdesk | cemetery_staff | parks_facilities_staff | utility_engineering | rmcd | inventory_ops | approving_authority | treasury | admin |
|----------|---------|----------|----------------|------------------------|----------------------|------|---------------|---------------------|----------|-------|
| Own profile | R/W | R/W | R/W | R/W | R/W | R/W | R/W | R/W | R/W | R/W |
| Own requests / status | R/W | — | — | — | — | — | — | — | — | R |
| Service tickets (water/drainage) | Create, R own | CRUD, assign | — | — | R/W assigned | — | — | Approve when applicable | R (payment) | full |
| Burial requests | Create, R own | — | R/W (plots, schedule, records) | — | — | — | — | — | — | full |
| Park/facility reservations | Create, R own | — | — | R/W (review, approve) | — | — | — | Approve | — | full |
| Asset inventory | — | — | — | — | — | R/W (cycles, scope, reports) | R/W assigned inspections | Approve reports | — | full |
| Payments / OR | R own | R (quotations) | — | — | — | — | — | — | R/W (process, OR) | full |
| Users / Roles / Audit | — | — | — | — | — | — | — | — | — | full |

*R = Read, W = Write, CRUD = Create/Read/Update/Delete within workflow.*

---

## Implementation

- **App:** Role from `profiles.role`; sidebar and routes from config keyed by role; dashboard content by role.
- **RLS:** Policies use `auth.uid()` and, where needed, role (e.g. from `profiles`) to restrict rows.
- **Audit:** Server-side or client-triggered writes to `audit_logs` on every status change and critical action.
