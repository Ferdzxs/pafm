-- Public Assets & Facilities Management — Initial Schema
-- Run in Supabase SQL Editor or via Supabase CLI

-- Enums
CREATE TYPE app_role AS ENUM (
  'citizen', 'helpdesk', 'engineering', 'rmcd', 'approver', 'treasury', 'admin'
);

CREATE TYPE burial_request_status AS ENUM (
  'draft', 'submitted', 'document_check', 'plot_assigned', 'payment_pending', 'paid', 'scheduled', 'completed', 'cancelled'
);

CREATE TYPE reservation_status AS ENUM (
  'draft', 'submitted', 'pending_approval', 'approved', 'rejected', 'payment_pending', 'paid', 'permit_issued', 'completed', 'cancelled'
);

CREATE TYPE ticket_classification AS ENUM ('new_connection', 'leak', 'drainage');

CREATE TYPE ticket_status AS ENUM (
  'created', 'doc_validated', 'clearance_pending', 'assessed', 'inspected',
  'quotation_issued', 'payment_pending', 'paid', 'repair_scheduled', 'in_progress',
  'work_completed', 'installation_scheduled', 'completed'
);

CREATE TYPE asset_type_enum AS ENUM ('land', 'building');

CREATE TYPE inventory_run_status AS ENUM (
  'draft', 'in_progress', 'validation', 'approval_pending', 'approved', 'reported', 'submitted', 'archived'
);

CREATE TYPE inspection_item_status AS ENUM ('pending', 'inspected', 'validated', 'approved');

-- Profiles (extends Supabase auth.users)
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT,
  full_name TEXT,
  role app_role NOT NULL DEFAULT 'citizen',
  department TEXT,
  phone TEXT,
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Citizens (from registry or local)
CREATE TABLE citizens (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id),
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  middle_name TEXT,
  address TEXT,
  barangay TEXT,
  phone TEXT,
  email TEXT,
  registry_ref TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Audit logs
CREATE TABLE audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id),
  entity_type TEXT NOT NULL,
  entity_id UUID,
  action TEXT NOT NULL,
  old_values JSONB,
  new_values JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Notifications
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id),
  channel TEXT NOT NULL, -- 'email' | 'sms' | 'in_app'
  subject TEXT,
  body TEXT,
  sent_at TIMESTAMPTZ,
  read_at TIMESTAMPTZ,
  meta JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Payments
CREATE TABLE payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  entity_type TEXT NOT NULL, -- 'burial' | 'park_reservation' | 'facility_reservation' | 'utility_ticket'
  entity_id UUID NOT NULL,
  amount DECIMAL(12,2) NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending', -- pending, completed, failed, refunded
  gateway_ref TEXT,
  paid_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Official receipts
CREATE TABLE official_receipts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  payment_id UUID NOT NULL REFERENCES payments(id),
  or_number TEXT UNIQUE NOT NULL,
  pdf_url TEXT,
  issued_at TIMESTAMPTZ DEFAULT NOW()
);

-- Documents (uploads)
CREATE TABLE documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  entity_type TEXT NOT NULL,
  entity_id UUID NOT NULL,
  document_type TEXT NOT NULL,
  file_url TEXT NOT NULL,
  file_name TEXT,
  verified_at TIMESTAMPTZ,
  verified_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Cemetery
CREATE TABLE cemetery_plots (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  section TEXT NOT NULL,
  lot_number TEXT NOT NULL,
  row_label TEXT,
  status TEXT NOT NULL DEFAULT 'available', -- available, reserved, occupied
  burial_request_id UUID,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(section, lot_number)
);

CREATE TABLE burial_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  citizen_id UUID NOT NULL REFERENCES citizens(id),
  deceased_first_name TEXT NOT NULL,
  deceased_last_name TEXT NOT NULL,
  deceased_middle_name TEXT,
  date_of_death DATE,
  preferred_section TEXT,
  preferred_plot_id UUID REFERENCES cemetery_plots(id),
  assigned_plot_id UUID REFERENCES cemetery_plots(id),
  status burial_request_status NOT NULL DEFAULT 'draft',
  requested_burial_date DATE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE cemetery_plots ADD CONSTRAINT fk_burial_request
  FOREIGN KEY (burial_request_id) REFERENCES burial_requests(id);

CREATE TABLE burial_records (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  burial_request_id UUID NOT NULL REFERENCES burial_requests(id),
  plot_id UUID NOT NULL REFERENCES cemetery_plots(id),
  actual_burial_date DATE,
  remarks TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Parks
CREATE TABLE parks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  location TEXT,
  description TEXT,
  default_fee DECIMAL(12,2) DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE park_schedules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  park_id UUID NOT NULL REFERENCES parks(id),
  date DATE NOT NULL,
  time_slot TEXT NOT NULL,
  is_blocked BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(park_id, date, time_slot)
);

CREATE TABLE park_reservations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  park_id UUID NOT NULL REFERENCES parks(id),
  citizen_id UUID NOT NULL REFERENCES citizens(id),
  date DATE NOT NULL,
  time_slot TEXT NOT NULL,
  status reservation_status NOT NULL DEFAULT 'draft',
  fee DECIMAL(12,2) DEFAULT 0,
  permit_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Facilities
CREATE TABLE facilities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  type TEXT,
  capacity INT,
  default_fee DECIMAL(12,2) DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE facility_schedules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  facility_id UUID NOT NULL REFERENCES facilities(id),
  date DATE NOT NULL,
  time_slot TEXT NOT NULL,
  is_blocked BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(facility_id, date, time_slot)
);

CREATE TABLE facility_reservations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  facility_id UUID NOT NULL REFERENCES facilities(id),
  citizen_id UUID NOT NULL REFERENCES citizens(id),
  date DATE NOT NULL,
  time_slot TEXT NOT NULL,
  purpose TEXT,
  status reservation_status NOT NULL DEFAULT 'draft',
  permit_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Water & Drainage
CREATE TABLE utility_tickets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_number TEXT UNIQUE NOT NULL,
  classification ticket_classification NOT NULL,
  status ticket_status NOT NULL DEFAULT 'created',
  citizen_id UUID NOT NULL REFERENCES citizens(id),
  address TEXT,
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE utility_ticket_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_id UUID NOT NULL REFERENCES utility_tickets(id) ON DELETE CASCADE,
  event_type TEXT NOT NULL,
  payload JSONB,
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE water_connections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_id UUID NOT NULL REFERENCES utility_tickets(id) UNIQUE,
  quotation_amount DECIMAL(12,2),
  installation_date DATE,
  meter_number TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE water_leak_repairs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_id UUID NOT NULL REFERENCES utility_tickets(id) UNIQUE,
  urgency TEXT,
  excavation_clearance_ref TEXT,
  repair_date DATE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE drainage_works (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_id UUID NOT NULL REFERENCES utility_tickets(id) UNIQUE,
  program_of_works_url TEXT,
  materials_json JSONB,
  completion_date DATE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE clearances (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  entity_type TEXT NOT NULL, -- 'utility_ticket' | etc
  entity_id UUID NOT NULL,
  clearance_type TEXT NOT NULL, -- 'hcdrd' | 'excavation'
  external_ref TEXT,
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Asset Inventory
CREATE TABLE assets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  type asset_type_enum NOT NULL,
  code TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  location TEXT,
  current_custodian TEXT,
  status TEXT DEFAULT 'active',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE asset_inventory_runs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  run_type TEXT NOT NULL, -- 'scheduled' | 'on_demand'
  period_from DATE,
  period_to DATE,
  status inventory_run_status NOT NULL DEFAULT 'draft',
  approved_by UUID REFERENCES auth.users(id),
  approved_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE asset_inspections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  inventory_run_id UUID NOT NULL REFERENCES asset_inventory_runs(id) ON DELETE CASCADE,
  asset_id UUID NOT NULL REFERENCES assets(id),
  inspected_at TIMESTAMPTZ,
  inspected_by UUID REFERENCES auth.users(id),
  condition TEXT,
  occupancy TEXT,
  notes TEXT,
  status inspection_item_status NOT NULL DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(inventory_run_id, asset_id)
);

CREATE TABLE inventory_reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  inventory_run_id UUID NOT NULL REFERENCES asset_inventory_runs(id) ON DELETE CASCADE,
  report_type TEXT NOT NULL, -- 'coa' | 'accounting' | 'ocm'
  file_url TEXT NOT NULL,
  submitted_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE inventory_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  inventory_run_id UUID NOT NULL REFERENCES asset_inventory_runs(id) ON DELETE CASCADE,
  recipient TEXT NOT NULL, -- 'COA' | 'City Accounting' | 'OCM'
  submitted_at TIMESTAMPTZ DEFAULT NOW()
);

-- RLS: enable and policies (example: profiles)
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE citizens ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE official_receipts ENABLE ROW LEVEL SECURITY;
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE cemetery_plots ENABLE ROW LEVEL SECURITY;
ALTER TABLE burial_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE burial_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE parks ENABLE ROW LEVEL SECURITY;
ALTER TABLE park_schedules ENABLE ROW LEVEL SECURITY;
ALTER TABLE park_reservations ENABLE ROW LEVEL SECURITY;
ALTER TABLE facilities ENABLE ROW LEVEL SECURITY;
ALTER TABLE facility_schedules ENABLE ROW LEVEL SECURITY;
ALTER TABLE facility_reservations ENABLE ROW LEVEL SECURITY;
ALTER TABLE utility_tickets ENABLE ROW LEVEL SECURITY;
ALTER TABLE utility_ticket_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE water_connections ENABLE ROW LEVEL SECURITY;
ALTER TABLE water_leak_repairs ENABLE ROW LEVEL SECURITY;
ALTER TABLE drainage_works ENABLE ROW LEVEL SECURITY;
ALTER TABLE clearances ENABLE ROW LEVEL SECURITY;
ALTER TABLE assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE asset_inventory_runs ENABLE ROW LEVEL SECURITY;
ALTER TABLE asset_inspections ENABLE ROW LEVEL SECURITY;
ALTER TABLE inventory_reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE inventory_submissions ENABLE ROW LEVEL SECURITY;

-- Profile: user can read own
CREATE POLICY profiles_select_own ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY profiles_update_own ON profiles FOR UPDATE USING (auth.uid() = id);

-- Trigger: create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (NEW.id, NEW.email, NEW.raw_user_meta_data->>'full_name');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Indexes for common queries
CREATE INDEX idx_burial_requests_status ON burial_requests(status);
CREATE INDEX idx_burial_requests_citizen ON burial_requests(citizen_id);
CREATE INDEX idx_park_reservations_status ON park_reservations(status);
CREATE INDEX idx_facility_reservations_status ON facility_reservations(status);
CREATE INDEX idx_utility_tickets_status ON utility_tickets(status);
CREATE INDEX idx_utility_tickets_ticket_number ON utility_tickets(ticket_number);
CREATE INDEX idx_audit_logs_entity ON audit_logs(entity_type, entity_id);
CREATE INDEX idx_notifications_user ON notifications(user_id);
