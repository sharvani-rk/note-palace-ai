import {
  BookOpen, Brain, FileText, Presentation, Image, StickyNote,
  Cloud, Search, GraduationCap, Wand2, Video, Chrome
} from "lucide-react";

const features = [
  {
    icon: Chrome,
    title: "Chrome Extension",
    description: "Capture text, screenshots & highlights from any webpage. One-click save to notebooks.",
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    icon: BookOpen,
    title: "Smart Notebooks",
    description: "Notion-like notebooks with AI auto-organization, tagging, search, and voice-to-notes.",
    color: "text-teal",
    bg: "bg-teal/10",
  },
  {
    icon: Brain,
    title: "AI Chatbot",
    description: "Academic assistant that explains concepts, solves problems, and generates exam-ready answers.",
    color: "text-accent",
    bg: "bg-accent/10",
  },
  {
    icon: FileText,
    title: "Smart Converter",
    description: "PDF, video, image, audio → structured notes instantly. Notes → PPT in one click.",
    color: "text-amber",
    bg: "bg-amber/10",
  },
  {
    icon: Video,
    title: "PDF ↔ Video",
    description: "Convert PDFs into animated explanations or videos into structured study notes.",
    color: "text-rose",
    bg: "bg-rose/10",
  },
  {
    icon: Image,
    title: "AI Image Generator",
    description: "Create diagrams, flowcharts, and posters for your presentations with AI.",
    color: "text-indigo",
    bg: "bg-indigo/10",
  },
  {
    icon: StickyNote,
    title: "Productivity Suite",
    description: "AI-prioritized to-do lists, sticky notes, and smart reminders for deadlines.",
    color: "text-teal",
    bg: "bg-teal/10",
  },
  {
    icon: Cloud,
    title: "Cloud & Sharing",
    description: "Secure encrypted storage. Share as links, PDFs, or images with role-based access.",
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    icon: Search,
    title: "Template Hub",
    description: 'Search "DBMS notes" or "AI in healthcare PPT" and get templates, slides, and diagrams.',
    color: "text-accent",
    bg: "bg-accent/10",
  },
  {
    icon: GraduationCap,
    title: "Research Mode",
    description: "Upload papers. AI explains, summarizes, extracts key points, and generates PPTs.",
    color: "text-amber",
    bg: "bg-amber/10",
  },
  {
    icon: Wand2,
    title: "AI Reorganizer",
    description: "Upload messy notes — AI cleans, structures, and formats into exam-ready material.",
    color: "text-rose",
    bg: "bg-rose/10",
  },
  {
    icon: Presentation,
    title: "Quiz Generator",
    description: "Auto-generate MCQs and flashcards with spaced repetition for effective revision.",
    color: "text-indigo",
    bg: "bg-indigo/10",
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-24 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sm font-semibold text-primary tracking-wide uppercase">Features</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold mt-3 text-foreground">
            Everything You Need to
            <span className="text-gradient"> Study Smarter</span>
          </h2>
          <p className="text-muted-foreground mt-4 text-lg">
            12 powerful modules working together as your complete academic operating system.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {features.map((feature, i) => (
            <div
              key={feature.title}
              className="group relative p-6 rounded-2xl bg-card border border-border hover:shadow-card-hover hover:border-primary/20 transition-all duration-300 cursor-default"
              style={{ animation: `fade-up 0.5s ease-out ${i * 0.05}s forwards`, opacity: 0 }}
            >
              <div className={`w-11 h-11 rounded-xl ${feature.bg} flex items-center justify-center mb-4`}>
                <feature.icon className={`w-5 h-5 ${feature.color}`} />
              </div>
              <h3 className="font-heading font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
