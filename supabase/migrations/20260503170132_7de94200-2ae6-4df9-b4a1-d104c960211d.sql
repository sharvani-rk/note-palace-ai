
-- Projects: lock + share
ALTER TABLE public.projects
  ADD COLUMN IF NOT EXISTS is_locked boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS password_hash text,
  ADD COLUMN IF NOT EXISTS is_public boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS share_slug text UNIQUE;

-- Allow public read of shared projects
CREATE POLICY "Public can view shared projects"
  ON public.projects FOR SELECT
  USING (is_public = true);

-- Sticky notes
CREATE TABLE public.sticky_notes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  title text,
  content text,
  color text NOT NULL DEFAULT 'yellow',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.sticky_notes ENABLE ROW LEVEL SECURITY;
CREATE POLICY "view own notes" ON public.sticky_notes FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "insert own notes" ON public.sticky_notes FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "update own notes" ON public.sticky_notes FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "delete own notes" ON public.sticky_notes FOR DELETE USING (auth.uid() = user_id);
CREATE TRIGGER sticky_notes_updated BEFORE UPDATE ON public.sticky_notes
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Todos
CREATE TABLE public.todos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  text text NOT NULL,
  completed boolean NOT NULL DEFAULT false,
  due_date date,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.todos ENABLE ROW LEVEL SECURITY;
CREATE POLICY "view own todos" ON public.todos FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "insert own todos" ON public.todos FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "update own todos" ON public.todos FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "delete own todos" ON public.todos FOR DELETE USING (auth.uid() = user_id);
CREATE TRIGGER todos_updated BEFORE UPDATE ON public.todos
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Uploaded files (metadata; actual files in storage bucket)
CREATE TABLE public.uploaded_files (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  name text NOT NULL,
  storage_path text NOT NULL,
  mime_type text,
  size_bytes bigint,
  category text NOT NULL DEFAULT 'pdf', -- pdf, image, video, generated
  is_public boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.uploaded_files ENABLE ROW LEVEL SECURITY;
CREATE POLICY "view own files" ON public.uploaded_files FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "view public files" ON public.uploaded_files FOR SELECT USING (is_public = true);
CREATE POLICY "insert own files" ON public.uploaded_files FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "update own files" ON public.uploaded_files FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "delete own files" ON public.uploaded_files FOR DELETE USING (auth.uid() = user_id);

-- Storage bucket
INSERT INTO storage.buckets (id, name, public) VALUES ('user-files', 'user-files', true)
  ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Anyone can view user-files" ON storage.objects FOR SELECT
  USING (bucket_id = 'user-files');
CREATE POLICY "Users can upload to own folder" ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'user-files' AND auth.uid()::text = (storage.foldername(name))[1]);
CREATE POLICY "Users can update own files" ON storage.objects FOR UPDATE
  USING (bucket_id = 'user-files' AND auth.uid()::text = (storage.foldername(name))[1]);
CREATE POLICY "Users can delete own files" ON storage.objects FOR DELETE
  USING (bucket_id = 'user-files' AND auth.uid()::text = (storage.foldername(name))[1]);
