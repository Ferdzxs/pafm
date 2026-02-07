# GSMS — Public Assets & Facilities Management (Setup)

This folder contains the **system architecture**, **database schema**, and **application scaffold** for the Government Service Management System (GSMS) — **Public Assets & Facilities Management Sub-System** (LGU Municipal).

## Contents

| Item | Location |
|------|----------|
| **System architecture** | `docs/SYSTEM_ARCHITECTURE.md` |
| **Workflow logic** | `docs/WORKFLOWS.md` |
| **Database entities** | `docs/DATABASE_ENTITIES.md` |
| **User roles & RBAC** | `docs/USER_ROLES_RBAC.md` |
| **Supabase migration** | `supabase/migrations/001_initial_schema.sql` |
| **React app (Vite + TS + Tailwind + ShadcnUI + Supabase)** | `gsms-app/` |

## Modules (in scope)

1. **Cemetery & Burial Management** — Simplified workflow  
2. **Parks & Recreation Scheduling** — Simplified workflow  
3. **Facility Reservation System** — Simplified workflow  
4. **Water Supply & Drainage Requests** — Complex workflow (tickets, clearances, inspections)  
5. **Asset Inventory Tracker** — Complex workflow (land & buildings, COA/Accounting/OCM)

## Tech stack (optional, as chosen)

- **React + Vite** — Framework  
- **TypeScript** — Language  
- **TailwindCSS** — Global design  
- **ShadcnUI** — Templated UI (Radix + CVA + Tailwind)  
- **Supabase** — Database, Auth, Storage  

## TO-BE design (process-driven, role-based)

- **10 roles:** Citizen, Helpdesk, Cemetery Office Staff, Parks & Facilities Staff, Utility Engineering, RMCD, Inventory/Operations, Approving Authority, Treasury, System Administrator.
- **Role-based UI:** Designated sidebar and role-specific dashboard per role; no one-role-fits-all.
- **Audit:** All critical actions logged; see `docs/USER_JOURNEYS.md` for end-to-end flows.

Key docs: `docs/TO-BE_ROLES_AND_UI.md`, `docs/USER_JOURNEYS.md`, `docs/USER_ROLES_RBAC.md`.

## Quick start

1. **Database**: In [Supabase](https://supabase.com) SQL Editor, run `supabase/migrations/001_initial_schema.sql`, then `002_to_be_roles.sql`.
2. **App**:
   - `cd gsms-app`
   - Create `.env` with `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`
   - `npm install` then `npm run dev`
3. **Demo accounts (optional):** To log in as each role and see different sidebars/dashboards, see **gsms-app/DEMO_ACCOUNTS.md**. Add `SUPABASE_SERVICE_ROLE_KEY` to `.env` and run `npm run seed:demo` from `gsms-app`.

## Excluded (per SRS)

DRRM, Urban Planning & Zoning, Health & Sanitation, Social Services, Education, Transport & Mobility.

## Mandatory integrations (stubs in app)

- Citizen Registry System  
- Notification & Alert System  
- Digital Payment Integration  
- Digital Official Receipt (OR)  

## Conditional integrations (stubs in app)

- HCDRD — Socialized housing clearance (new water connection)  
- City Engineering — Excavation clearance (when required)
