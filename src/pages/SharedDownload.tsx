import { useEffect, useState } from "react";
import AppLayout from "@/components/AppLayout";
import { Download, FileText, Share2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

interface FileRow { id: string; name: string; storage_path: string; is_public: boolean; }

export function Downloadable() {
  const [files, setFiles] = useState<FileRow[]>([]);
  useEffect(() => {
    supabase.from("uploaded_files").select("*").then(({ data }) => data && setFiles(data as any));
  }, []);
  const dl = async (f: FileRow) => {
    const { data } = await supabase.storage.from("user-files").createSignedUrl(f.storage_path, 3600);
    if (data?.signedUrl) window.open(data.signedUrl, "_blank");
  };
  return (
    <AppLayout>
      <div className="px-6 py-8 container mx-auto max-w-4xl">
        <h1 className="font-heading text-3xl font-bold flex items-center gap-2 mb-6"><Download className="w-7 h-7 text-primary" /> Downloadable</h1>
        <div className="space-y-2">
          {files.map((f) => (
            <div key={f.id} className="flex items-center gap-3 p-4 rounded-lg bg-card border border-border">
              <FileText className="w-5 h-5 text-primary" />
              <span className="flex-1 truncate">{f.name}</span>
              <Button size="sm" variant="ghost" onClick={() => dl(f)}><Download className="w-4 h-4" /></Button>
            </div>
          ))}
          {files.length === 0 && <p className="text-center text-muted-foreground py-12">Nothing here yet — upload files to download them.</p>}
        </div>
      </div>
    </AppLayout>
  );
}

export function Shareable() {
  const { toast } = useToast();
  const [files, setFiles] = useState<FileRow[]>([]);
  const [projects, setProjects] = useState<{ id: string; title: string; share_slug: string | null }[]>([]);
  const load = async () => {
    const f = await supabase.from("uploaded_files").select("*").eq("is_public", true);
    const p = await supabase.from("projects").select("id,title,share_slug").eq("is_public", true);
    if (f.data) setFiles(f.data as any);
    if (p.data) setProjects(p.data as any);
  };
  useEffect(() => { load(); }, []);
  const copyFile = (f: FileRow) => {
    const { data } = supabase.storage.from("user-files").getPublicUrl(f.storage_path);
    navigator.clipboard.writeText(data.publicUrl);
    toast({ title: "Link copied!" });
  };
  return (
    <AppLayout>
      <div className="px-6 py-8 container mx-auto max-w-4xl">
        <h1 className="font-heading text-3xl font-bold flex items-center gap-2 mb-6"><Share2 className="w-7 h-7 text-primary" /> Shared</h1>
        <h2 className="font-heading font-semibold mb-2">Shared Projects</h2>
        <div className="space-y-2 mb-6">
          {projects.map((p) => (
            <div key={p.id} className="flex items-center gap-3 p-4 rounded-lg bg-card border border-border">
              <span className="flex-1">{p.title}</span>
              <Button size="sm" variant="ghost" onClick={() => { navigator.clipboard.writeText(`${window.location.origin}/shared/${p.share_slug}`); toast({ title: "Link copied!" }); }}>
                <Share2 className="w-4 h-4" />
              </Button>
            </div>
          ))}
          {projects.length === 0 && <p className="text-sm text-muted-foreground">No shared projects yet.</p>}
        </div>
        <h2 className="font-heading font-semibold mb-2">Shared Files</h2>
        <div className="space-y-2">
          {files.map((f) => (
            <div key={f.id} className="flex items-center gap-3 p-4 rounded-lg bg-card border border-border">
              <FileText className="w-5 h-5 text-primary" />
              <span className="flex-1 truncate">{f.name}</span>
              <Button size="sm" variant="ghost" onClick={() => copyFile(f)}><Share2 className="w-4 h-4" /></Button>
            </div>
          ))}
          {files.length === 0 && <p className="text-sm text-muted-foreground">No shared files yet.</p>}
        </div>
      </div>
    </AppLayout>
  );
}
