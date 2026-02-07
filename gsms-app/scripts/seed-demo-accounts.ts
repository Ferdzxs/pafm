/**
 * Creates one demo account per TO-BE role for testing role-based UI.
 * Requires: SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY in .env
 * Run: npm run seed:demo (from gsms-app)
 */
import "dotenv/config";
import { createClient } from "@supabase/supabase-js";

const DEMO_PASSWORD = "Demo123!";

const DEMO_ROLES = [
  { role: "citizen" as const, fullName: "Demo Citizen" },
  { role: "helpdesk" as const, fullName: "Demo Helpdesk" },
  { role: "cemetery_staff" as const, fullName: "Demo Cemetery Staff" },
  { role: "parks_facilities_staff" as const, fullName: "Demo Parks & Facilities" },
  { role: "utility_engineering" as const, fullName: "Demo Engineering" },
  { role: "rmcd" as const, fullName: "Demo RMCD" },
  { role: "inventory_ops" as const, fullName: "Demo Inventory Ops" },
  { role: "approving_authority" as const, fullName: "Demo Approving Authority" },
  { role: "treasury" as const, fullName: "Demo Treasury" },
  { role: "admin" as const, fullName: "Demo Administrator" },
];

async function main() {
  const url = process.env.SUPABASE_URL ?? process.env.VITE_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceRoleKey) {
    console.error("Missing SUPABASE_URL (or VITE_SUPABASE_URL) and SUPABASE_SERVICE_ROLE_KEY in environment.");
    process.exit(1);
  }

  const supabase = createClient(url, serviceRoleKey, { auth: { autoRefreshToken: false, persistSession: false } });

  for (const { role, fullName } of DEMO_ROLES) {
    const email = `${role}@demo.lgu.gov.ph`;
    try {
      const { data: userData, error: createError } = await supabase.auth.admin.createUser({
        email,
        password: DEMO_PASSWORD,
        email_confirm: true,
        user_metadata: { full_name: fullName },
      });

      if (createError) {
        if (createError.message.includes("already") || createError.message.includes("registered")) {
          const { data: listData } = await supabase.auth.admin.listUsers({ page: 1, perPage: 1000 });
          const existing = listData?.users?.find((u) => u.email === email);
          if (existing) {
            await supabase.from("profiles").update({ role, full_name: fullName }).eq("id", existing.id);
            console.log(`Updated profile role for ${email} -> ${role}`);
          } else {
            console.warn(`User ${email} exists but could not find in list: ${createError.message}`);
          }
        } else {
          console.warn(`Could not create ${email}: ${createError.message}`);
        }
        continue;
      }

      const userId = userData?.user?.id;
      if (userId) {
        await supabase.from("profiles").update({ role, full_name: fullName }).eq("id", userId);
        console.log(`Created ${email} (${role})`);
      }
    } catch (e) {
      console.warn(`Error processing ${email}:`, e);
    }
  }

  console.log("\nDone. Demo credentials: see DEMO_ACCOUNTS.md");
}

main();
