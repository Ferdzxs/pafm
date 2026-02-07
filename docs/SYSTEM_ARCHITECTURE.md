# Public Assets & Facilities Management Sub-System
## Government Service Management System (GSMS) — LGU Municipal

**Design philosophy:** Process-driven, role-based, end-to-end, audit-ready. Operational realism over flashy features. No roles or features outside the approved TO-BE process.

---

## 1. System Architecture

### 1.1 Architecture Style
**Layered Modular Architecture**

```
┌─────────────────────────────────────────────────────────────────────────┐
│ USERS (TO-BE roles only)                                                 │
│ Citizen │ Helpdesk │ Cemetery │ Parks/Facilities │ Engineering │ RMCD   │
│ Inventory Ops │ Approving Authority │ Treasury │ System Administrator    │
└─────────────────────────────────────┬─────────────────────────────────┘
                                       ▼
┌─────────────────────────────────────────────────────────────────────────┐
│ PRESENTATION LAYER                                                       │
│ Role-based sidebars │ Role-specific dashboards │ Per-role routes only   │
│ React + Vite │ TailwindCSS │ ShadcnUI                                    │
└─────────────────────────────────────┬─────────────────────────────────┘
                                       ▼
┌─────────────────────────────────────────────────────────────────────────┐
│ APPLICATION LAYER                                                       │
│ Workflow engine │ Status transitions │ Role hand-offs │ Audit logging    │
└─────────────────────────────────────┬─────────────────────────────────┘
                                       ▼
┌─────────────────────────────────────────────────────────────────────────┐
│ INTEGRATION LAYER                                                        │
│ Payment gateway │ Notifications │ Citizen registry │ HCDRD │ Engineering│
└─────────────────────────────────────┬─────────────────────────────────┘
                                       ▼
┌─────────────────────────────────────────────────────────────────────────┐
│ DATA LAYER                                                               │
│ Supabase (PostgreSQL) │ RLS per role │ audit_logs for all critical actions│
└─────────────────────────────────────────────────────────────────────────┘
```

### 1.2 Core Requirements
- **Authentication & Security:** Secure login/logout; RBAC only.
- **Role-based UI:** Each user sees only permitted modules; designated sidebar; role-specific dashboard.
- **Audit:** All actions logged (who, what, when) for COA and internal audit.
- **Full lifecycle workflows:** Start and end per process; role hand-offs; status transitions; no isolated CRUD without workflow context.

### 1.3 Tech Stack
| Layer | Technology |
|-------|------------|
| Framework | React 18 + Vite |
| Language | TypeScript |
| Styling | TailwindCSS + ShadcnUI |
| Backend / DB | Supabase (PostgreSQL, Auth, Storage) |
| State / Data | TanStack Query + React Router |

---

## 2. Module Breakdown (TO-BE Scope Only)

| Module | Roles involved | Lifecycle |
|--------|----------------|-----------|
| Cemetery & Burial | Citizen, Cemetery Office, (Treasury), (Approving Authority) | Request → Plot assign → Payment → Schedule → Complete |
| Parks & Recreation | Citizen, Parks & Facilities Staff, Approving Authority, (Treasury) | Request → Review → Approve → Permit |
| Facility Reservation | Citizen, Parks & Facilities Staff, Approving Authority, (Treasury) | Request → Review → Approve → Permit |
| Water & Drainage | Citizen, Helpdesk, Utility Engineering, (Treasury), (Approving Authority) | Ticket → Validate → Inspect → (Clearance) → Quotation → Payment → Execute → Close |
| Asset Inventory | RMCD, Inventory/Operations, Approving Authority | Cycle → Scope → Inspect → Report → Approve → Submit → Archive |

---

## 3. User Roles (Strictly from TO-BE)

| # | Role | Code | Derived from |
|---|------|------|--------------|
| 1 | Citizen / Client | `citizen` | Cemetery, Parks, Facility, Water & Drainage |
| 2 | Utility Business Area / Helpdesk | `helpdesk` | Water Supply & Drainage |
| 3 | Cemetery Office Staff | `cemetery_staff` | Cemetery & Burial Management |
| 4 | Parks & Facilities Management Staff | `parks_facilities_staff` | Parks + Facility Reservation |
| 5 | Utility Engineering / Maintenance Team | `utility_engineering` | Water Supply & Drainage |
| 6 | Records Management & Control Division | `rmcd` | Asset Inventory Tracker |
| 7 | Inventory / Operations Team | `inventory_ops` | Asset Inventory inspection |
| 8 | Management / Approving Authority | `approving_authority` | Approval steps across modules |
| 9 | Revenue Collection & Treasury Staff | `treasury` | Digital Payment Integration |
| 10 | System Administrator | `admin` | System governance |

Detailed sidebars and dashboards per role: **TO-BE_ROLES_AND_UI.md**.  
Sample end-to-end flows: **USER_JOURNEYS.md**.

---

## 4. Security & Audit

- **Authentication:** Supabase Auth (secure login/logout).
- **Authorization:** RBAC only; routes and sidebar items filtered by role; RLS supports role where needed.
- **Audit:** Every critical action (create/update status/approve/close/payment/OR) writes to `audit_logs` (user_id, entity_type, entity_id, action, old_values, new_values, created_at).
- **Delete:** Restricted; admin-only; always logged.

---

## 5. Mandatory Integrations

Citizen Registry; Notification & Alert System; Digital Payment; Digital Official Receipt (OR).  
Conditional: HCDRD (new water connection); City Engineering (excavation clearance).
