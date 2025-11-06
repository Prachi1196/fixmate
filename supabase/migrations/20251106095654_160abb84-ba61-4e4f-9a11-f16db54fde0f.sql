-- Restore foreign key constraint linking technicians to auth.users
-- This ensures referential integrity and prevents orphaned technician records

ALTER TABLE public.technicians 
ADD CONSTRAINT technicians_user_id_fkey 
FOREIGN KEY (user_id) 
REFERENCES auth.users(id) 
ON DELETE CASCADE;

-- Add comment for documentation
COMMENT ON CONSTRAINT technicians_user_id_fkey ON public.technicians IS 
'Ensures every technician is linked to a valid auth user. CASCADE delete removes technician when user is deleted.';