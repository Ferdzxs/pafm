/**
 * Database entity types aligned with Supabase schema.
 * See docs/DATABASE_ENTITIES.md and supabase/migrations/001_initial_schema.sql
 */

/** TO-BE roles only. Legacy: engineering → utility_engineering, approver → approving_authority in UI */
export type AppRole =
  | "citizen"
  | "helpdesk"
  | "cemetery_staff"
  | "parks_facilities_staff"
  | "utility_engineering"
  | "rmcd"
  | "inventory_ops"
  | "approving_authority"
  | "treasury"
  | "admin"
  | "engineering"   // legacy, treat as utility_engineering
  | "approver";     // legacy, treat as approving_authority

export type BurialRequestStatus =
  | "draft"
  | "submitted"
  | "document_check"
  | "plot_assigned"
  | "payment_pending"
  | "paid"
  | "scheduled"
  | "completed"
  | "cancelled";

export type ReservationStatus =
  | "draft"
  | "submitted"
  | "pending_approval"
  | "approved"
  | "rejected"
  | "payment_pending"
  | "paid"
  | "permit_issued"
  | "completed"
  | "cancelled";

export type TicketClassification = "new_connection" | "leak" | "drainage";

export type TicketStatus =
  | "created"
  | "doc_validated"
  | "clearance_pending"
  | "assessed"
  | "inspected"
  | "quotation_issued"
  | "payment_pending"
  | "paid"
  | "repair_scheduled"
  | "in_progress"
  | "work_completed"
  | "installation_scheduled"
  | "completed";

export type AssetType = "land" | "building";

export type InventoryRunStatus =
  | "draft"
  | "in_progress"
  | "validation"
  | "approval_pending"
  | "approved"
  | "reported"
  | "submitted"
  | "archived";

export type InspectionItemStatus = "pending" | "inspected" | "validated" | "approved";

export interface Profile {
  id: string;
  email: string | null;
  full_name: string | null;
  role: AppRole;
  department: string | null;
  phone: string | null;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface Citizen {
  id: string;
  user_id: string | null;
  first_name: string;
  last_name: string;
  middle_name: string | null;
  address: string | null;
  barangay: string | null;
  phone: string | null;
  email: string | null;
  registry_ref: string | null;
  created_at: string;
  updated_at: string;
}

export interface BurialRequest {
  id: string;
  citizen_id: string;
  deceased_first_name: string;
  deceased_last_name: string;
  deceased_middle_name: string | null;
  date_of_death: string | null;
  preferred_section: string | null;
  preferred_plot_id: string | null;
  assigned_plot_id: string | null;
  status: BurialRequestStatus;
  requested_burial_date: string | null;
  created_at: string;
  updated_at: string;
}

export interface UtilityTicket {
  id: string;
  ticket_number: string;
  classification: TicketClassification;
  status: TicketStatus;
  citizen_id: string;
  address: string | null;
  created_by: string | null;
  created_at: string;
  updated_at: string;
}

export interface Asset {
  id: string;
  type: AssetType;
  code: string;
  name: string;
  location: string | null;
  current_custodian: string | null;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface Payment {
  id: string;
  entity_type: string;
  entity_id: string;
  amount: number;
  status: string;
  gateway_ref: string | null;
  paid_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface OfficialReceipt {
  id: string;
  payment_id: string;
  or_number: string;
  pdf_url: string | null;
  issued_at: string;
}
