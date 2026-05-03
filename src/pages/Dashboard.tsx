import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Brain, BookOpen, Palette, Plus, LogOut, Search, FolderOpen, MoreVertical } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

type SortOption = "az" | "newest" | "oldest";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface Project {
  id: string;
  title: string;
  description: string | null;
  type: string;
  created_at: string;
  updated_at: string;
}

const Dashboard = () => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [projects, setProjects] = useState<Project[]>([]);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("az");
  const [showNewProject, setShowNewProject] = useState(false);
  const [newTitle, setNewTitle] = useState("");

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .order("title", { ascending: true });
    if (data) setProjects(data);
    if (error) console.error(error);
  };

  const createProject = async () => {
    if (!newTitle.trim() || !user) return;
    const { error } = await supabase.from("projects").insert({
      title: newTitle.trim(),
      user_id: user.id,
      type: "notebook",
    });
    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      setNewTitle("");
      setShowNewProject(false);
      fetchProjects();
    }
  };

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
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
    <div className="min-h-screen bg-background">
      {/* Top bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-hero-gradient flex items-center justify-center shadow-glow">
              <Brain className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-heading font-bold text-xl text-foreground">UNI-NOTE-AI</span>
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate("/learn")}
              className="text-muted-foreground hover:text-foreground"
            >
              <BookOpen className="w-4 h-4 mr-1" />
              Learn
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate("/create")}
              className="text-muted-foreground hover:text-foreground"
            >
              <Palette className="w-4 h-4 mr-1" />
              Create
            </Button>
            <Button variant="ghost" size="sm" onClick={handleSignOut} className="text-muted-foreground hover:text-foreground">
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </nav>

      {/* Content */}
      <div className="pt-24 pb-12 px-6">
        <div className="container mx-auto max-w-5xl">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="font-heading text-3xl font-bold text-foreground">My Projects</h1>
              <p className="text-muted-foreground mt-1">
                {projects.length} project{projects.length !== 1 ? "s" : ""}
              </p>
            </div>
            <Button variant="hero" onClick={() => setShowNewProject(true)}>
              <Plus className="w-4 h-4 mr-1" /> New Project
            </Button>
          </div>

          {/* Search & Sort */}
          <div className="flex gap-3 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search projects..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10 bg-secondary border-border"
              />
            </div>
            <Select value={sortBy} onValueChange={(v) => setSortBy(v as SortOption)}>
              <SelectTrigger className="w-[200px] border-border bg-secondary">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="az">A to Z</SelectItem>
                <SelectItem value="newest">Newest to Oldest</SelectItem>
                <SelectItem value="oldest">Oldest to Newest</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* New Project Modal */}
          {showNewProject && (
            <div className="mb-6 p-6 rounded-2xl bg-card border border-border shadow-card">
              <h3 className="font-heading font-semibold text-foreground mb-3">New Project</h3>
              <div className="flex gap-3">
                <Input
                  placeholder="Project name"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="bg-secondary border-border"
                  onKeyDown={(e) => e.key === "Enter" && createProject()}
                />
                <Button variant="hero" onClick={createProject}>Create</Button>
                <Button variant="ghost" onClick={() => setShowNewProject(false)}>Cancel</Button>
              </div>
            </div>
          )}

          {/* Projects Grid */}
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <FolderOpen className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-muted-foreground mb-2">No projects yet</h3>
              <p className="text-sm text-muted-foreground/60">Create your first project to get started</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filtered.map((project) => (
                <div
                  key={project.id}
                  className="group p-5 rounded-2xl bg-card border border-border hover:border-primary/20 hover:shadow-card-hover transition-all duration-300 cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-3">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${typeColors[project.type] || typeColors.notebook}`}>
                      {project.type}
                    </span>
                    <button className="opacity-0 group-hover:opacity-100 transition-opacity">
                      <MoreVertical className="w-4 h-4 text-muted-foreground" />
                    </button>
                  </div>
                  <h3 className="font-heading font-semibold text-foreground mb-1">{project.title}</h3>
                  <p className="text-xs text-muted-foreground">
                    Updated {new Date(project.updated_at).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
