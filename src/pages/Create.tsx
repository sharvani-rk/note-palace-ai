import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Brain, ArrowLeft, Presentation, FileText, Image, Video,
  Layout, Search, Sparkles, BookOpen, FileSpreadsheet, PenTool
} from "lucide-react";
import { useState } from "react";

const createOptions = [
  { icon: Presentation, title: "Presentation", description: "Create stunning AI-powered PPTs", color: "from-[hsl(260,70%,60%)] to-[hsl(210,100%,60%)]" },
  { icon: FileText, title: "Resume / CV", description: "Professional resume builder", color: "from-[hsl(330,100%,65%)] to-[hsl(260,70%,60%)]" },
  { icon: Image, title: "Poster", description: "Design beautiful academic posters", color: "from-[hsl(38,92%,50%)] to-[hsl(330,100%,65%)]" },
  { icon: Video, title: "Reel / Video", description: "Create short educational videos", color: "from-[hsl(172,66%,50%)] to-[hsl(210,100%,60%)]" },
  { icon: BookOpen, title: "Notes", description: "AI-generated structured notes", color: "from-[hsl(260,70%,60%)] to-[hsl(330,100%,65%)]" },
  { icon: FileSpreadsheet, title: "Flashcards", description: "Smart spaced-repetition cards", color: "from-[hsl(210,100%,60%)] to-[hsl(172,66%,50%)]" },
  { icon: PenTool, title: "Diagram", description: "AI flowcharts & diagrams", color: "from-[hsl(330,100%,65%)] to-[hsl(38,92%,50%)]" },
  { icon: Layout, title: "Templates", description: "Browse 500+ ready templates", color: "from-[hsl(260,70%,60%)] to-[hsl(172,66%,50%)]" },
];

const Create = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const filtered = createOptions.filter((o) =>
    o.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="glass fixed top-0 left-0 right-0 z-50 border-b border-border">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={() => navigate("/dashboard")} className="text-muted-foreground">
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-hero-gradient flex items-center justify-center">
                <Brain className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-heading font-semibold text-foreground">Create</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="pt-24 pb-12 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">
              What would you like to <span className="text-gradient">create</span>?
            </h1>
            <p className="text-muted-foreground text-lg mb-8">Choose a format or search for templates</p>

            {/* Search */}
            <div className="relative max-w-lg mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder='Search templates... e.g. "AI in healthcare PPT"'
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-12 h-14 text-base bg-secondary border-border rounded-2xl"
              />
              <Sparkles className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-primary/50" />
            </div>
          </div>

          {/* Options Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filtered.map((option, i) => (
              <button
                key={option.title}
                className="group relative p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-card-hover text-left"
                style={{ animation: `fade-up 0.5s ease-out ${i * 0.05}s forwards`, opacity: 0 }}
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${option.color} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <option.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <h3 className="font-heading font-semibold text-foreground mb-1">{option.title}</h3>
                <p className="text-sm text-muted-foreground">{option.description}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Create;
