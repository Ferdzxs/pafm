# Demo Accounts (TO-BE Roles)

Use these accounts to see the **different perspective** (sidebar and dashboard) for each role.

## Password (all accounts)

**`Demo123!`**

## Accounts

| Role | Email | What you'll see |
|------|--------|------------------|
| Citizen / Client | `citizen@demo.lgu.gov.ph` | Submit Request, My Requests, Payments, Notifications, Profile |
| Utility Helpdesk | `helpdesk@demo.lgu.gov.ph` | Incoming Requests, Service Tickets, Document Validation, Quotations, Closed |
| Cemetery Office Staff | `cemetery_staff@demo.lgu.gov.ph` | Burial Requests, Plot Inventory, Schedule, Burial Records |
| Parks & Facilities Staff | `parks_facilities_staff@demo.lgu.gov.ph` | Reservation Requests, Venue Availability, Approved Events, Calendar |
| Utility Engineering | `utility_engineering@demo.lgu.gov.ph` | Assigned Inspections, Work Orders, Completed Works, Reports |
| RMCD | `rmcd@demo.lgu.gov.ph` | Inventory Cycles, Scope, Schedules, Reports, Archived |
| Inventory / Operations | `inventory_ops@demo.lgu.gov.ph` | Assigned Inspections, Asset Records, Draft Reports |
| Approving Authority | `approving_authority@demo.lgu.gov.ph` | For Approval, Approved Items, Returned Items |
| Treasury | `treasury@demo.lgu.gov.ph` | Pending Payments, Completed Transactions, Digital ORs |
| System Administrator | `admin@demo.lgu.gov.ph` | User Management, Role Management, Audit Logs, System Settings |

## Creating the demo accounts

Ensure you have run the database migrations (`001_initial_schema.sql` and `002_to_be_roles.sql`) in Supabase so the `profiles` table and auth trigger exist.

1. In your project **`.env`** (inside `gsms-app`), add your Supabase **service role** key:
   ```env
   SUPABASE_URL=https://your-project.supabase.co
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
   ```
   You can copy the URL from `VITE_SUPABASE_URL` and get the service role key from Supabase Dashboard → Settings → API.

2. Run the seed script from the **gsms-app** folder:
   ```bash
   cd gsms-app
   npm run seed:demo
   ```

3. Sign in at `/login` with any of the emails above and password **`Demo123!`**.

**Security:** Use these only in development/demo. Do not use the service role key in the browser or in production client code.
