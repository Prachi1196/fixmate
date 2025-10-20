-- Remove foreign key constraint on technicians.user_id to allow demo data
ALTER TABLE public.technicians DROP CONSTRAINT IF EXISTS technicians_user_id_fkey;