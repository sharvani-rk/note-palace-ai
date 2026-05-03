
-- Replace broad SELECT policy with owner-only listing
DROP POLICY IF EXISTS "Anyone can view user-files" ON storage.objects;
CREATE POLICY "Owners can list own files" ON storage.objects FOR SELECT
  USING (bucket_id = 'user-files' AND auth.uid()::text = (storage.foldername(name))[1]);

-- Recreate update_updated_at_column without SECURITY DEFINER
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS trigger
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;
