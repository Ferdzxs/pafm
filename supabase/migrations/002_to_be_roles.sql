-- TO-BE: Add role enum values for 10 roles (existing: citizen, helpdesk, engineering, rmcd, approver, treasury, admin)
-- Adds: cemetery_staff, parks_facilities_staff, utility_engineering, inventory_ops, approving_authority
-- Keep 'engineering' and 'approver' for backward compatibility; app can map to utility_engineering / approving_authority

-- Add TO-BE role values (run once; re-run will error if values exist)
ALTER TYPE app_role ADD VALUE 'cemetery_staff';
ALTER TYPE app_role ADD VALUE 'parks_facilities_staff';
ALTER TYPE app_role ADD VALUE 'utility_engineering';
ALTER TYPE app_role ADD VALUE 'inventory_ops';
ALTER TYPE app_role ADD VALUE 'approving_authority';

-- Ensure default for new users remains citizen
-- (No change to profiles.role default needed)
