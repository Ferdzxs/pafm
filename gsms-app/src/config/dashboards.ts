/**
 * TO-BE: Role-specific dashboard widget descriptions.
 * Each role has a designated dashboard with relevant counts and actions.
 */
import type { AppRole } from "@/types";

export interface DashboardWidget {
  id: string;
  title: string;
  description: string;
  /** Route or action link */
  link?: string;
  linkLabel?: string;
}

export type DashboardConfig = DashboardWidget[];

const citizenDashboard: DashboardConfig = [
  { id: "active", title: "Active Requests", description: "Your requests in progress", link: "/requests", linkLabel: "View all" },
  { id: "pending_payments", title: "Pending Payments", description: "Fees awaiting payment", link: "/payments", linkLabel: "Pay now" },
  { id: "completed", title: "Completed Services", description: "Recently completed", link: "/requests", linkLabel: "View history" },
  { id: "timeline", title: "Status Timeline", description: "Latest updates on your requests" },
];

const helpdeskDashboard: DashboardConfig = [
  { id: "awaiting_validation", title: "Awaiting Validation", description: "Requests with documents to validate", link: "/helpdesk/validation", linkLabel: "Validate" },
  { id: "active_tickets", title: "Active Service Tickets", description: "Open tickets", link: "/helpdesk/tickets", linkLabel: "View tickets" },
  { id: "pending_payment", title: "Pending Payment", description: "Quotations issued, awaiting payment", link: "/helpdesk/quotations", linkLabel: "View" },
  { id: "for_closure", title: "For Closure", description: "Ready to close", link: "/helpdesk/closed", linkLabel: "Close" },
];

const cemeteryStaffDashboard: DashboardConfig = [
  { id: "pending_requests", title: "Pending Burial Requests", description: "Requests to process", link: "/cemetery/requests", linkLabel: "Process" },
  { id: "scheduled", title: "Scheduled Burials", description: "Today and upcoming", link: "/cemetery/schedule", linkLabel: "Schedule" },
  { id: "recently_completed", title: "Recently Completed", description: "Latest burial records", link: "/cemetery/records", linkLabel: "Records" },
];

const parksFacilitiesDashboard: DashboardConfig = [
  { id: "pending_reservations", title: "Pending Reservations", description: "Awaiting review", link: "/parks-facilities/requests", linkLabel: "Review" },
  { id: "upcoming_events", title: "Upcoming Events", description: "Approved events", link: "/parks-facilities/approved", linkLabel: "View" },
  { id: "facility_usage", title: "Facility Usage", description: "Next 7 days", link: "/parks-facilities/calendar", linkLabel: "Calendar" },
];

const utilityEngineeringDashboard: DashboardConfig = [
  { id: "scheduled", title: "Inspections Scheduled", description: "Assigned to you", link: "/engineering/inspections", linkLabel: "Inspections" },
  { id: "work_in_progress", title: "Work in Progress", description: "Active work orders", link: "/engineering/work-orders", linkLabel: "Work orders" },
  { id: "completed", title: "Completed Tasks", description: "Recently completed", link: "/engineering/completed", linkLabel: "Completed" },
];

const rmcdDashboard: DashboardConfig = [
  { id: "active_cycles", title: "Active Inventory Cycles", description: "In progress", link: "/rmcd/cycles", linkLabel: "Cycles" },
  { id: "pending_approval", title: "Reports Pending Approval", description: "Finalized, awaiting approval", link: "/rmcd/reports", linkLabel: "Reports" },
  { id: "submitted", title: "Submitted Reports", description: "Transmitted to oversight", link: "/rmcd/archived", linkLabel: "Archived" },
];

const inventoryOpsDashboard: DashboardConfig = [
  { id: "scheduled", title: "Scheduled Inspections", description: "Assigned to you", link: "/inventory/inspections", linkLabel: "Inspections" },
  { id: "for_preparation", title: "Reports for Preparation", description: "Draft reports", link: "/inventory/drafts", linkLabel: "Drafts" },
  { id: "returned", title: "Returned for Correction", description: "Reports returned by approver", link: "/inventory/drafts", linkLabel: "Correct" },
];

const approvingAuthorityDashboard: DashboardConfig = [
  { id: "pending", title: "Pending Approvals", description: "Items awaiting your approval", link: "/approval/pending", linkLabel: "Review" },
  { id: "approved", title: "Recently Approved", description: "Your recent approvals", link: "/approval/approved", linkLabel: "View" },
  { id: "returned", title: "Returned Items", description: "Returned for correction", link: "/approval/returned", linkLabel: "View" },
];

const treasuryDashboard: DashboardConfig = [
  { id: "awaiting_confirmation", title: "Awaiting Confirmation", description: "Payments to confirm", link: "/treasury/pending", linkLabel: "Confirm" },
  { id: "daily_summary", title: "Daily Transaction Summary", description: "Today's transactions", link: "/treasury/completed", linkLabel: "View" },
  { id: "or_issued", title: "ORs Issued Today", description: "Digital official receipts", link: "/treasury/or", linkLabel: "ORs" },
];

const adminDashboard: DashboardConfig = [
  { id: "activity", title: "System Activity", description: "Recent activity", link: "/admin/audit", linkLabel: "Audit logs" },
  { id: "logins", title: "User Login Logs", description: "Authentication events", link: "/admin/audit", linkLabel: "View" },
  { id: "alerts", title: "Security Alerts", description: "Alerts and issues", link: "/admin/settings", linkLabel: "Settings" },
];

const roleToDashboard: Record<AppRole, DashboardConfig> = {
  citizen: citizenDashboard,
  helpdesk: helpdeskDashboard,
  cemetery_staff: cemeteryStaffDashboard,
  parks_facilities_staff: parksFacilitiesDashboard,
  utility_engineering: utilityEngineeringDashboard,
  rmcd: rmcdDashboard,
  inventory_ops: inventoryOpsDashboard,
  approving_authority: approvingAuthorityDashboard,
  treasury: treasuryDashboard,
  admin: adminDashboard,
  engineering: utilityEngineeringDashboard,
  approver: approvingAuthorityDashboard,
};

export function getDashboardForRole(role: AppRole | null): DashboardConfig {
  if (!role) return citizenDashboard;
  return roleToDashboard[role] ?? citizenDashboard;
}
