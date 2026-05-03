import { useEffect, useState } from "react";
import AppLayout from "@/components/AppLayout";
import { useNavigate } from "react-router-dom";
import { Lock, Unlock } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { LockDialog } from "@/components/LockDialog";

interface Project { id: string; title: string; password_hash: string | null; }

export default function LockedModules() {
  const navigate = useNavigate();
  const [projects, setProjects] = useState<Project[]>([]);
  const [unlock, setUnlock] = useState<Project | null>(null);

  const load = async () => {
    const { data } = await supabase.from("projects").select("id,title,password_hash").eq("is_locked", true);
    if (data) setProjects(data as any);
  };
  useEffect(() => { load(); }, []);

  return (
    <AppLayout>
      <div className="px-6 py-8 container mx-auto max-w-4xl">
        <h1 className="font-heading text-3xl font-bold flex items-center gap-2 mb-6"><Lock className="w-7 h-7 text-primary" /> Locked Folders</h1>
        <div className="grid sm:grid-cols-2 gap-4">
          {projects.map((p) => (
            <button key={p.id} onClick={() => setUnlock(p)}
              className="p-5 rounded-2xl bg-card border border-border hover:border-primary/40 text-left flex items-center gap-3">
              <Lock className="w-5 h-5 text-amber-500" />
              <span className="font-medium">{p.title}</span>
            </button>
          ))}
          {projects.length === 0 && <p className="text-muted-foreground col-span-2 text-center py-12">No locked folders yet. Lock one from your Dashboard.</p>}
        </div>
      </div>
      {unlock && (
        <LockDialog open={!!unlock} onOpenChange={(v) => !v && setUnlock(null)} mode="unlock"
          projectId={unlock.id} passwordHash={unlock.password_hash}
          onSuccess={() => navigate(`/learn?project=${unlock.id}`)} />
      )}
    </AppLayout>
  );
}
