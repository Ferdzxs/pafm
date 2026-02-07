/**
 * TO-BE: Designated sidebar per role. Each user sees only their permitted nav items.
 */
import type { AppRole } from "@/types";

export interface NavItem {
  to: string;
  label: string;
}

const citizenSidebar: NavItem[] = [
  { to: "/", label: "Dashboard" },
  { to: "/requests/new", label: "Submit Request" },
  { to: "/requests", label: "My Requests" },
  { to: "/payments", label: "Payments" },
  { to: "/notifications", label: "Notifications" },
  { to: "/profile", label: "Profile" },
];

const helpdeskSidebar: NavItem[] = [
  { to: "/", label: "Dashboard" },
  { to: "/helpdesk/requests", label: "Incoming Requests" },
  { to: "/helpdesk/tickets", label: "Service Tickets" },
  { to: "/helpdesk/validation", label: "Document Validation" },
  { to: "/helpdesk/quotations", label: "Payments & Quotations" },
  { to: "/helpdesk/closed", label: "Closed Requests" },
];

const cemeteryStaffSidebar: NavItem[] = [
  { to: "/", label: "Dashboard" },
  { to: "/cemetery/requests", label: "Burial Requests" },
  { to: "/cemetery/plots", label: "Plot Inventory" },
  { to: "/cemetery/schedule", label: "Burial Schedule" },
  { to: "/cemetery/records", label: "Burial Records" },
];

const parksFacilitiesSidebar: NavItem[] = [
  { to: "/", label: "Dashboard" },
  { to: "/parks-facilities/requests", label: "Reservation Requests" },
  { to: "/parks-facilities/availability", label: "Venue Availability" },
  { to: "/parks-facilities/approved", label: "Approved Events" },
  { to: "/parks-facilities/calendar", label: "Facility Usage Calendar" },
];

const utilityEngineeringSidebar: NavItem[] = [
  { to: "/", label: "Dashboard" },
  { to: "/engineering/inspections", label: "Assigned Inspections" },
  { to: "/engineering/work-orders", label: "Work Orders" },
  { to: "/engineering/completed", label: "Completed Works" },
  { to: "/engineering/reports", label: "Inspection Reports" },
];

const rmcdSidebar: NavItem[] = [
  { to: "/", label: "Dashboard" },
  { to: "/rmcd/cycles", label: "Inventory Cycles" },
  { to: "/rmcd/scope", label: "Inventory Scope" },
  { to: "/rmcd/schedules", label: "Inspection Schedules" },
  { to: "/rmcd/reports", label: "Inventory Reports" },
  { to: "/rmcd/archived", label: "Archived Records" },
];

const inventoryOpsSidebar: NavItem[] = [
  { to: "/", label: "Dashboard" },
  { to: "/inventory/inspections", label: "Assigned Inspections" },
  { to: "/inventory/assets", label: "Asset Records" },
  { to: "/inventory/drafts", label: "Draft Reports" },
];

const approvingAuthoritySidebar: NavItem[] = [
  { to: "/", label: "Dashboard" },
  { to: "/approval/pending", label: "For Approval" },
  { to: "/approval/approved", label: "Approved Items" },
  { to: "/approval/returned", label: "Returned Items" },
];

const treasurySidebar: NavItem[] = [
  { to: "/", label: "Dashboard" },
  { to: "/treasury/pending", label: "Pending Payments" },
  { to: "/treasury/completed", label: "Completed Transactions" },
  { to: "/treasury/or", label: "Digital ORs" },
];

const adminSidebar: NavItem[] = [
  { to: "/", label: "Dashboard" },
  { to: "/admin/users", label: "User Management" },
  { to: "/admin/roles", label: "Role Management" },
  { to: "/admin/audit", label: "Audit Logs" },
  { to: "/admin/settings", label: "System Settings" },
];

/** Map legacy DB roles to TO-BE sidebar */
const roleToSidebar: Record<AppRole, NavItem[]> = {
  citizen: citizenSidebar,
  helpdesk: helpdeskSidebar,
  cemetery_staff: cemeteryStaffSidebar,
  parks_facilities_staff: parksFacilitiesSidebar,
  utility_engineering: utilityEngineeringSidebar,
  rmcd: rmcdSidebar,
  inventory_ops: inventoryOpsSidebar,
  approving_authority: approvingAuthoritySidebar,
  treasury: treasurySidebar,
  admin: adminSidebar,
  engineering: utilityEngineeringSidebar,
  approver: approvingAuthoritySidebar,
};

export function getSidebarForRole(role: AppRole | null): NavItem[] {
  if (!role) return citizenSidebar;
  return roleToSidebar[role] ?? citizenSidebar;
}

/** Roles that can access a route prefix (admin can access all) */
const routePrefixToRoles: Record<string, AppRole[]> = {
  "/": ["citizen", "helpdesk", "cemetery_staff", "parks_facilities_staff", "utility_engineering", "rmcd", "inventory_ops", "approving_authority", "treasury", "admin"],
  "/requests": ["citizen", "admin"],
  "/payments": ["citizen", "helpdesk", "cemetery_staff", "parks_facilities_staff", "utility_engineering", "rmcd", "inventory_ops", "approving_authority", "treasury", "admin"],
  "/notifications": ["citizen", "helpdesk", "cemetery_staff", "parks_facilities_staff", "utility_engineering", "rmcd", "inventory_ops", "approving_authority", "treasury", "admin"],
  "/profile": ["citizen", "helpdesk", "cemetery_staff", "parks_facilities_staff", "utility_engineering", "rmcd", "inventory_ops", "approving_authority", "treasury", "admin"],
  "/helpdesk": ["helpdesk", "admin"],
  "/cemetery": ["cemetery_staff", "admin"],
  "/parks-facilities": ["parks_facilities_staff", "admin"],
  "/engineering": ["utility_engineering", "engineering", "admin"],
  "/rmcd": ["rmcd", "admin"],
  "/inventory": ["inventory_ops", "admin"],
  "/approval": ["approving_authority", "approver", "admin"],
  "/treasury": ["treasury", "admin"],
  "/admin": ["admin"],
};

export function canAccessRoute(pathname: string, role: AppRole | null): boolean {
  if (!role) return false;
  if (role === "admin") return true;
  const normalized = pathname.replace(/\/$/, "") || "/";
  const prefix = Object.keys(routePrefixToRoles).filter((p) => p !== "/").find((p) => normalized === p || normalized.startsWith(p + "/"));
  const allowed = routePrefixToRoles[prefix ?? "/"] ?? [];
  return allowed.includes(role);
}
