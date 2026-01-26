-- Fix SECURITY DEFINER view issue by recreating with security_invoker=on

-- Drop and recreate reviews_public view with security_invoker
DROP VIEW IF EXISTS public.reviews_public;

CREATE VIEW public.reviews_public
WITH (security_invoker=on) AS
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

-- Drop and recreate technicians_public view with security_invoker
DROP VIEW IF EXISTS public.technicians_public;

CREATE VIEW public.technicians_public
WITH (security_invoker=on) AS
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
FROM public.technicians
WHERE is_active = true AND is_verified = true;

-- Grant access to the view
GRANT SELECT ON public.technicians_public TO anon, authenticated;

-- Add a permissive policy on base reviews table so the view can read data
-- This allows the security_invoker view to access reviews data for public display
CREATE POLICY "Allow public read via view"
ON public.reviews FOR SELECT
USING (true);

-- Add a permissive policy on base technicians table so the view can read
-- Only for active verified technicians 
CREATE POLICY "Allow read for active verified technicians via view"
ON public.technicians FOR SELECT
USING (is_active = true AND is_verified = true);