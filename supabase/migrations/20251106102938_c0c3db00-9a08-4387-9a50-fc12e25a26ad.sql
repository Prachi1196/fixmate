-- Add missing fields to technicians table
ALTER TABLE public.technicians
ADD COLUMN IF NOT EXISTS full_name TEXT,
ADD COLUMN IF NOT EXISTS mobile_number TEXT,
ADD COLUMN IF NOT EXISTS location TEXT,
ADD COLUMN IF NOT EXISTS sample_work_images TEXT[] DEFAULT '{}';

-- Create storage bucket for technician images
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'technician-images',
  'technician-images',
  true,
  5242880, -- 5MB limit
  ARRAY['image/jpeg', 'image/jpg', 'image/png', 'image/webp']
)
ON CONFLICT (id) DO NOTHING;

-- Storage policies for technician images
CREATE POLICY "Anyone can view technician images"
ON storage.objects FOR SELECT
USING (bucket_id = 'technician-images');

CREATE POLICY "Authenticated users can upload technician images"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'technician-images' 
  AND auth.role() = 'authenticated'
);

CREATE POLICY "Users can update their own technician images"
ON storage.objects FOR UPDATE
USING (
  bucket_id = 'technician-images' 
  AND auth.uid()::text = (storage.foldername(name))[1]
);

CREATE POLICY "Users can delete their own technician images"
ON storage.objects FOR DELETE
USING (
  bucket_id = 'technician-images' 
  AND auth.uid()::text = (storage.foldername(name))[1]
);

-- Add index for mobile number lookups
CREATE INDEX IF NOT EXISTS idx_technicians_mobile_number 
ON public.technicians(mobile_number);

-- Add index for location searches
CREATE INDEX IF NOT EXISTS idx_technicians_location 
ON public.technicians(location);