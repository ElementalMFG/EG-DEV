-- Create a public bucket for equipment images
INSERT INTO storage.buckets (id, name, public)
VALUES ('equipment', 'equipment', true)
ON CONFLICT (id) DO NOTHING;

-- Allow public access to read images
CREATE POLICY "Public Access"
ON storage.objects FOR SELECT
USING (bucket_id = 'equipment');

-- Allow authenticated users (Admins) to upload images
CREATE POLICY "Admin Upload Access"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'equipment' AND auth.role() = 'authenticated');

-- Allow authenticated users (Admins) to update/delete images
CREATE POLICY "Admin Update Access"
ON storage.objects FOR UPDATE
USING (bucket_id = 'equipment')
WITH CHECK (bucket_id = 'equipment');

CREATE POLICY "Admin Delete Access"
ON storage.objects FOR DELETE
USING (bucket_id = 'equipment');
