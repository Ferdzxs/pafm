# GSMS — Public Assets & Facilities Management

Government Service Management System (GSMS) — **Public Assets & Facilities Management Sub-System** for LGU Municipal.

## Tech stack

- **React 18** + **Vite** — UI and build
- **TypeScript** — Typing
- **TailwindCSS** — Global design
- **ShadcnUI** (Radix + CVA + tailwind-merge) — Templated UI components
- **Supabase** — Auth, PostgreSQL, Storage
- **React Router** — Routing
- **TanStack Query** — Server state

## Modules (in scope)

1. **Cemetery & Burial Management** — Burial permits, plot availability, scheduling
2. **Parks & Recreation Scheduling** — Reservations, approval, permits
3. **Facility Reservation System** — Facility booking, approval, permits
4. **Water Supply & Drainage Requests** — New connection, leak, drainage (complex workflow)
5. **Asset Inventory Tracker** — Land & buildings; inventory, inspection, COA/Accounting/OCM reports

## Setup

1. Copy `.env.example` to `.env` and set:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
2. In Supabase: run the SQL in `../supabase/migrations/001_initial_schema.sql` (or use Supabase CLI migrations).
3. Install and run:

```bash
npm install
npm run dev
```

## Project structure

- `docs/` — System architecture, workflows, database entities, RBAC (in repo root `../docs`)
- `src/lib/` — Supabase client, `cn()` utility
- `src/types/` — Shared TypeScript types (DB entities, enums)
- `src/integrations/` — Citizen registry, notifications, payment, digital OR, clearances (HCDRD, excavation)
- `src/contexts/` — Auth (user + profile/role)
- `src/components/ui/` — Shadcn-style UI (Button)
- `src/layouts/` — App layout with nav
- `src/pages/` — Dashboard, Login, and one page per module (placeholders for full UI)

## Design docs (repo root)

- `docs/SYSTEM_ARCHITECTURE.md` — Architecture, tech stack, TO-BE roles
- `docs/TO-BE_ROLES_AND_UI.md` — **Sidebars and dashboards per role** (designated UI per role)
- `docs/USER_JOURNEYS.md` — Sample end-to-end user journeys (water connection, burial, reservation, inventory)
- `docs/WORKFLOWS.md` — Workflow logic per module
- `docs/DATABASE_ENTITIES.md` — Entity list
- `docs/USER_ROLES_RBAC.md` — 10 TO-BE roles and permission matrix

## Adding ShadcnUI components

From project root (e.g. `gsms-app`), add more components as needed:

```bash
npx shadcn@latest add card input label table
```

This will install into `src/components/ui/` and extend `components.json` if you run `npx shadcn@latest init` first.
