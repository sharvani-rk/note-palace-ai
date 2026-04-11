import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Brain, Sparkles, BookOpen, Palette, FolderOpen, ArrowRight, Zap, Star } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();

  const steps = [
    {
      icon: BookOpen,
      title: "Learn",
      description: "AI-powered chatbot that explains concepts, solves problems, and generates exam-ready answers like ChatGPT meets NotebookLM.",
      gradient: "from-[hsl(210,100%,60%)] to-[hsl(260,70%,60%)]",
      delay: "0.1s",
    },
    {
      icon: Palette,
      title: "Create",
      description: "Generate PPTs, posters, resumes, reels and more with AI. Use beautiful templates or start from scratch.",
      gradient: "from-[hsl(260,70%,60%)] to-[hsl(330,100%,65%)]",
      delay: "0.3s",
    },
    {
      icon: FolderOpen,
      title: "Organize",
      description: "Smart notebooks with AI auto-organization, tagging, search, and cloud storage. Everything in one place.",
      gradient: "from-[hsl(330,100%,65%)] to-[hsl(38,92%,50%)]",
      delay: "0.5s",
    },
  ];

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Ambient background effects */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-[radial-gradient(ellipse,hsl(260_70%_60%/0.15),transparent_70%)]" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[400px] bg-[radial-gradient(ellipse,hsl(210_100%_60%/0.08),transparent_70%)]" />
        <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-[radial-gradient(ellipse,hsl(330_100%_65%/0.08),transparent_70%)]" />
      </div>

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <a href="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-hero-gradient flex items-center justify-center shadow-glow">
              <Brain className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-heading font-bold text-xl text-foreground">UNI-NOTE-AI</span>
          </a>

          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              className="text-muted-foreground hover:text-foreground"
              onClick={() => navigate("/register")}
            >
              Register
            </Button>
            <Button
              variant="hero"
              size="sm"
              onClick={() => navigate("/login")}
            >
              Login
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6">
        <div className="container mx-auto text-center max-w-4xl" style={{ animation: "fade-up 0.6s ease-out forwards" }}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">AI-Powered Academic Workspace</span>
          </div>

          <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-extrabold leading-[1.05] tracking-tight mb-6">
            <span className="text-foreground">All Notes</span>
            <br />
            <span className="text-gradient">In One Place</span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed">
            <span className="text-foreground font-semibold">Learn</span> · <span className="text-foreground font-semibold">Create</span> · <span className="text-foreground font-semibold">Organize</span> — Your complete AI-powered academic operating system.
          </p>

          <div className="flex flex-wrap gap-4 justify-center mb-16">
            <Button
              variant="hero"
              size="lg"
              className="text-lg px-10 h-14 shadow-glow"
              onClick={() => navigate("/register")}
            >
              Get Started Free
              <ArrowRight className="w-5 h-5 ml-1" />
            </Button>
          </div>
        </div>
      </section>

      {/* Learn → Create → Organize Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">
              How It <span className="text-gradient">Works</span>
            </h2>
            <p className="text-muted-foreground text-lg">Three steps to academic mastery</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <div
                key={step.title}
                className="group relative p-8 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-500 hover:shadow-card-hover"
                style={{ animation: `fade-up 0.6s ease-out ${step.delay} forwards`, opacity: 0 }}
              >
                <div className="absolute inset-0 rounded-2xl bg-card-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${step.gradient} flex items-center justify-center shadow-lg`}>
                      <step.icon className="w-7 h-7 text-primary-foreground" />
                    </div>
                    <span className="text-5xl font-extrabold text-muted/40 font-heading">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-foreground mb-3">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features highlights */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="grid sm:grid-cols-2 gap-6">
            {[
              { icon: Zap, text: "AI Notes Generator — PDF, Video, Image to Notes" },
              { icon: Star, text: "Smart Converter — Notes to PPT, PPT to Summary" },
              { icon: Brain, text: "Research Paper Analyzer with AI explanations" },
              { icon: Sparkles, text: "AI Reorganizer — Clean messy notes instantly" },
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-4 p-5 rounded-xl bg-card/50 border border-border/50 hover:border-primary/20 transition-all"
                style={{ animation: `fade-up 0.5s ease-out ${i * 0.1}s forwards`, opacity: 0 }}
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <p className="text-sm font-medium text-foreground">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-border">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Brain className="w-5 h-5 text-primary" />
            <span className="font-heading font-bold text-foreground">UNI-NOTE-AI</span>
          </div>
          <p className="text-sm text-muted-foreground">© 2026 UNI-NOTE-AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
