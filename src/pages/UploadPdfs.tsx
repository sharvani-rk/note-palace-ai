import { useEffect, useState, useRef } from "react";
import AppLayout from "@/components/AppLayout";
import { Button } from "@/components/ui/button";
import { Upload, FileText, Trash2, Download, Share2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";

interface FileRow { id: string; name: string; storage_path: string; mime_type: string | null; size_bytes: number | null; category: string; is_public: boolean; }

export default function UploadPdfs({ category = "pdf", title = "Notes / PDF to Video", accept = "application/pdf,video/*" }: { category?: string; title?: string; accept?: string }) {
  const { user } = useAuth();
  const { toast } = useToast();
  const [files, setFiles] = useState<FileRow[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  const load = async () => {
    const { data } = await supabase.from("uploaded_files").select("*").eq("category", category).order("created_at", { ascending: false });
    if (data) setFiles(data as any);
  };
  useEffect(() => { load(); }, [category]);

  const upload = async (f: File) => {
    if (!user) return;
    const path = `${user.id}/${Date.now()}-${f.name}`;
    const { error } = await supabase.storage.from("user-files").upload(path, f);
    if (error) { toast({ title: "Upload failed", description: error.message, variant: "destructive" }); return; }
    await supabase.from("uploaded_files").insert({
      user_id: user.id, name: f.name, storage_path: path, mime_type: f.type, size_bytes: f.size, category,
    });
    toast({ title: "Uploaded ✅" });
    load();
  };

  const remove = async (file: FileRow) => {
    await supabase.storage.from("user-files").remove([file.storage_path]);
    await supabase.from("uploaded_files").delete().eq("id", file.id);
    load();
  };

  const getUrl = async (file: FileRow) => {
    const { data } = await supabase.storage.from("user-files").createSignedUrl(file.storage_path, 3600);
    return data?.signedUrl;
  };

  const download = async (file: FileRow) => {
    const url = await getUrl(file);
    if (url) window.open(url, "_blank");
  };

  const share = async (file: FileRow) => {
    await supabase.from("uploaded_files").update({ is_public: !file.is_public }).eq("id", file.id);
    if (!file.is_public) {
      const { data } = supabase.storage.from("user-files").getPublicUrl(file.storage_path);
      navigator.clipboard.writeText(data.publicUrl);
      toast({ title: "Public link copied!", description: data.publicUrl });
    }
    load();
  };

  return (
    <AppLayout>
      <div className="px-6 py-8 container mx-auto max-w-4xl">
        <div className="flex items-center justify-between mb-6">
          <h1 className="font-heading text-3xl font-bold flex items-center gap-2"><FileText className="w-7 h-7 text-primary" /> {title}</h1>
          <Button variant="hero" onClick={() => inputRef.current?.click()}>
            <Upload className="w-4 h-4 mr-1" /> Upload
          </Button>
          <input ref={inputRef} type="file" accept={accept} className="hidden"
            onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} />
        </div>
        <div className="space-y-2">
          {files.map((f) => (
            <div key={f.id} className="flex items-center gap-3 p-4 rounded-lg bg-card border border-border">
              <FileText className="w-5 h-5 text-primary flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="font-medium truncate">{f.name}</p>
                <p className="text-xs text-muted-foreground">
                  {f.size_bytes ? `${(f.size_bytes / 1024).toFixed(1)} KB` : ""} {f.is_public && "· Public"}
                </p>
              </div>
              <Button size="sm" variant="ghost" onClick={() => download(f)}><Download className="w-4 h-4" /></Button>
              <Button size="sm" variant="ghost" onClick={() => share(f)}><Share2 className="w-4 h-4" /></Button>
              <Button size="sm" variant="ghost" onClick={() => remove(f)}><Trash2 className="w-4 h-4 text-destructive" /></Button>
            </div>
          ))}
          {files.length === 0 && <p className="text-center text-muted-foreground py-12">No files yet. Upload to get started.</p>}
        </div>
      </div>
    </AppLayout>
  );
}
