-- Fix #1: Create public view for reviews that excludes sensitive user data
CREATE VIEW public.reviews_public AS
SELECT 
  id,
  rating,
  review_text,
  helpful_count,
  response_from_technician,
  created_at,
  technician_id
FROM public.reviews;

-- Grant access to the view
GRANT SELECT ON public.reviews_public TO anon, authenticated;

-- Remove the open public access policy
DROP POLICY IF EXISTS "Anyone can view reviews" ON public.reviews;

-- Add policy so users can view their own reviews
CREATE POLICY "Users can view their own reviews"
ON public.reviews FOR SELECT
USING (auth.uid() = user_id);

-- Add policy so technicians can view reviews for their services
CREATE POLICY "Technicians can view reviews for their services"
ON public.reviews FOR SELECT
USING (technician_id IN (
  SELECT id FROM technicians WHERE user_id = auth.uid()
));

-- Fix #2: Create public view for technicians that excludes contact info
CREATE VIEW public.technicians_public AS
SELECT 
  id,
  business_name,
  bio,
  profile_picture,
  services,
  experience_years,
  certifications,
  hourly_rate,
  service_area_cities,
  service_area_radius_km,
  response_time_avg,
  is_verified,
  is_active,
  background_check_status,
  insurance_verified,
  rating_average,
  total_jobs,
  completed_jobs,
  created_at,
  sample_work_images
  -- Excluded: mobile_number, full_name, location, user_id
FROM public.technicians
WHERE is_active = true AND is_verified = true;

-- Grant access to the view
GRANT SELECT ON public.technicians_public TO anon, authenticated;

-- Remove open public access policy on technicians table
DROP POLICY IF EXISTS "Anyone can view active verified technicians" ON public.technicians;

-- Fix #3: Modify booking INSERT policy to prevent setting technician_id on creation
-- Bookings should be created without technician assignment, technician accepts later
DROP POLICY IF EXISTS "Users can create bookings" ON public.bookings;

CREATE POLICY "Users can create bookings without technician"
ON public.bookings FOR INSERT
WITH CHECK (
  auth.uid() = user_id 
  AND technician_id IS NULL
);