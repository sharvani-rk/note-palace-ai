import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AppLayout from "@/components/AppLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search, FolderOpen, Lock, Unlock, Share2, MoreVertical, Trash2 } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { LockDialog } from "@/components/LockDialog";

type SortOption = "az" | "newest" | "oldest";

interface Project {
  id: string; title: string; description: string | null; type: string;
  created_at: string; updated_at: string;
  is_locked: boolean; password_hash: string | null;
  is_public: boolean; share_slug: string | null;
}

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [projects, setProjects] = useState<Project[]>([]);
  const [unlocked, setUnlocked] = useState<Set<string>>(new Set());
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("az");
  const [showNewProject, setShowNewProject] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [lockState, setLockState] = useState<{ open: boolean; mode: "set" | "unlock"; project: Project | null }>({ open: false, mode: "set", project: null });

  useEffect(() => { fetchProjects(); }, []);

  const fetchProjects = async () => {
    const { data, error } = await supabase.from("projects").select("*").order("title", { ascending: true });
    if (data) setProjects(data as Project[]);
    if (error) console.error(error);
  };

  const createProject = async () => {
    if (!newTitle.trim() || !user) return;
    const { error } = await supabase.from("projects").insert({ title: newTitle.trim(), user_id: user.id, type: "notebook" });
    if (error) toast({ title: "Error", description: error.message, variant: "destructive" });
    else { setNewTitle(""); setShowNewProject(false); fetchProjects(); }
  };

  const removeProject = async (id: string) => {
    await supabase.from("projects").delete().eq("id", id);
    fetchProjects();
  };

  const toggleShare = async (p: Project) => {
    const slug = p.share_slug || crypto.randomUUID().slice(0, 8);
    const { error } = await supabase.from("projects").update({ is_public: !p.is_public, share_slug: slug }).eq("id", p.id);
    if (error) return toast({ title: "Error", description: error.message, variant: "destructive" });
    if (!p.is_public) {
      const url = `${window.location.origin}/shared/${slug}`;
      navigator.clipboard.writeText(url);
      toast({ title: "Share link copied!", description: url });
    } else toast({ title: "Sharing disabled" });
    fetchProjects();
  };

  const removeLock = async (p: Project) => {
    await supabase.from("projects").update({ is_locked: false, password_hash: null }).eq("id", p.id);
    setUnlocked((u) => { const n = new Set(u); n.delete(p.id); return n; });
    fetchProjects();
    toast({ title: "Lock removed" });
  };

  const openProject = (p: Project) => {
    if (p.is_locked && !unlocked.has(p.id)) {
      setLockState({ open: true, mode: "unlock", project: p });
      return;
    }
    navigate(`/learn?project=${p.id}`);
  };

  const filtered = projects
    .filter((p) => p.title.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === "az") return a.title.localeCompare(b.title);
      if (sortBy === "newest") return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
      return new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
    });

  const typeColors: Record<string, string> = {
    notebook: "bg-primary/20 text-primary",
    presentation: "bg-accent/20 text-accent",
    research: "bg-teal/20 text-teal",
  };

  return (
    <AppLayout>
      <div className="px-6 py-8">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="font-heading text-3xl font-bold text-foreground">My Projects</h1>
              <p className="text-muted-foreground mt-1">{projects.length} project{projects.length !== 1 ? "s" : ""}</p>
            </div>
            <Button variant="hero" onClick={() => setShowNewProject(true)}>
              <Plus className="w-4 h-4 mr-1" /> New Project
            </Button>
          </div>

          <div className="flex gap-3 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Search projects..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10 bg-secondary border-border" />
            </div>
            <Select value={sortBy} onValueChange={(v) => setSortBy(v as SortOption)}>
              <SelectTrigger className="w-[200px] border-border bg-secondary"><SelectValue placeholder="Sort by" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="az">A to Z</SelectItem>
                <SelectItem value="newest">Newest to Oldest</SelectItem>
                <SelectItem value="oldest">Oldest to Newest</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {showNewProject && (
            <div className="mb-6 p-6 rounded-2xl bg-card border border-border shadow-card">
              <h3 className="font-heading font-semibold text-foreground mb-3">New Project</h3>
              <div className="flex gap-3">
                <Input placeholder="Project name" value={newTitle} onChange={(e) => setNewTitle(e.target.value)}
                  className="bg-secondary border-border" onKeyDown={(e) => e.key === "Enter" && createProject()} />
                <Button variant="hero" onClick={createProject}>Create</Button>
                <Button variant="ghost" onClick={() => setShowNewProject(false)}>Cancel</Button>
              </div>
            </div>
          )}

          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <FolderOpen className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-muted-foreground mb-2">No projects yet</h3>
              <p className="text-sm text-muted-foreground/60">Create your first project to get started</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filtered.map((project) => {
                const isUnlocked = unlocked.has(project.id);
                return (
                  <div key={project.id}
                    className="group p-5 rounded-2xl bg-card border border-border hover:border-primary/40 hover:shadow-card-hover transition-all cursor-pointer"
                    onClick={() => openProject(project)}>
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <span className={`text-xs px-2 py-1 rounded-full font-medium ${typeColors[project.type] || typeColors.notebook}`}>
                          {project.type}
                        </span>
                        {project.is_locked && (
                          <button title={isUnlocked ? "Unlocked (session)" : "Locked"}
                            onClick={(e) => { e.stopPropagation(); if (!isUnlocked) setLockState({ open: true, mode: "unlock", project }); }}>
                            {isUnlocked ? <Unlock className="w-3.5 h-3.5 text-primary" /> : <Lock className="w-3.5 h-3.5 text-amber-500" />}
                          </button>
                        )}
                        {project.is_public && <Share2 className="w-3.5 h-3.5 text-accent" />}
                      </div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                          <button className="opacity-0 group-hover:opacity-100 transition-opacity p-1">
                            <MoreVertical className="w-4 h-4 text-muted-foreground" />
                          </button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" onClick={(e) => e.stopPropagation()}>
                          {!project.is_locked ? (
                            <DropdownMenuItem onClick={() => setLockState({ open: true, mode: "set", project })}>
                              <Lock className="w-4 h-4 mr-2" /> Lock folder
                            </DropdownMenuItem>
                          ) : (
                            <DropdownMenuItem onClick={() => removeLock(project)}>
                              <Unlock className="w-4 h-4 mr-2" /> Remove lock
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuItem onClick={() => toggleShare(project)}>
                            <Share2 className="w-4 h-4 mr-2" /> {project.is_public ? "Stop sharing" : "Share link"}
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => removeProject(project.id)} className="text-destructive">
                            <Trash2 className="w-4 h-4 mr-2" /> Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                    <h3 className="font-heading font-semibold text-foreground mb-1">{project.title}</h3>
                    <p className="text-xs text-muted-foreground">Updated {new Date(project.updated_at).toLocaleDateString()}</p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {lockState.project && (
        <LockDialog
          open={lockState.open}
          onOpenChange={(v) => setLockState((s) => ({ ...s, open: v }))}
          mode={lockState.mode}
          projectId={lockState.project.id}
          passwordHash={lockState.project.password_hash}
          onSuccess={() => {
            if (lockState.mode === "unlock") setUnlocked((u) => new Set(u).add(lockState.project!.id));
            fetchProjects();
          }}
        />
      )}
    </AppLayout>
  );
};

export default Dashboard;
