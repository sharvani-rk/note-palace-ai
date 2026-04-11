import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Play } from "lucide-react";
import heroImage from "@/assets/hero-illustration.jpg";

const HeroSection = () => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-1/4 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="space-y-8" style={{ animation: "fade-up 0.6s ease-out forwards" }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">AI-Powered Academic Workspace</span>
            </div>

            <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.1] tracking-tight">
              Your Brain's
              <br />
              <span className="text-gradient">Best Friend</span>
              <br />
              for College
            </h1>

            <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
              Notes, presentations, research — all powered by AI. Capture anything, 
              convert everything, ace every exam. The complete academic operating system.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button variant="hero" size="lg" className="text-base px-8 h-12">
                Start for Free
                <ArrowRight className="w-5 h-5 ml-1" />
              </Button>
              <Button variant="hero-outline" size="lg" className="text-base px-8 h-12">
                <Play className="w-5 h-5 mr-1" />
                Watch Demo
              </Button>
            </div>

            <div className="flex items-center gap-6 pt-2">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full bg-muted border-2 border-background flex items-center justify-center text-xs font-bold text-muted-foreground"
                  >
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">10,000+ Students</p>
                <p className="text-xs text-muted-foreground">Already studying smarter</p>
              </div>
            </div>
          </div>

          {/* Right image */}
          <div
            className="relative"
            style={{ animation: "scale-in 0.7s ease-out 0.2s forwards", opacity: 0 }}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-card-hover">
              <img
                src={heroImage}
                alt="UniNote AI workspace showing smart notebooks and AI features"
                width={1280}
                height={800}
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent" />
            </div>
            {/* Floating badges */}
            <div className="absolute -top-4 -right-4 px-4 py-2 rounded-xl bg-card shadow-card border border-border animate-float">
              <p className="text-xs font-semibold text-foreground">🧠 AI Summarizer</p>
            </div>
            <div className="absolute -bottom-4 -left-4 px-4 py-2 rounded-xl bg-card shadow-card border border-border animate-float" style={{ animationDelay: "2s" }}>
              <p className="text-xs font-semibold text-foreground">📄 PDF → Notes</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
