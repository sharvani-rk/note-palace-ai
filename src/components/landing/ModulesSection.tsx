import { Upload, Cpu, PenTool, ListTodo, Database, FlaskConical } from "lucide-react";

const modules = [
  {
    icon: Upload,
    number: "01",
    title: "Capture",
    items: ["Chrome Extension", "PDF / Video / Image Upload", "Voice Recording", "Web Clipping"],
    gradient: "from-primary to-indigo-light",
  },
  {
    icon: Cpu,
    number: "02",
    title: "Process",
    items: ["AI Summarizer", "Smart Converter (PDF↔Video)", "AI Reorganizer", "OCR & Handwriting"],
    gradient: "from-teal to-primary",
  },
  {
    icon: PenTool,
    number: "03",
    title: "Create",
    items: ["Notes Generator", "PPT Generator", "Diagram & Image AI", "Flashcard Builder"],
    gradient: "from-accent to-amber",
  },
  {
    icon: ListTodo,
    number: "04",
    title: "Productivity",
    items: ["AI To-Do List", "Sticky Notes", "Smart Reminders", "Study Planner"],
    gradient: "from-amber to-accent",
  },
  {
    icon: Database,
    number: "05",
    title: "Storage",
    items: ["Encrypted Cloud", "Secure Sharing", "Role-based Access", "Collaborative Editing"],
    gradient: "from-indigo to-primary",
  },
  {
    icon: FlaskConical,
    number: "06",
    title: "Research",
    items: ["Paper Analyzer", "NotebookLM-like Chat", "Citation Manager", "PPT from Papers"],
    gradient: "from-rose to-accent",
  },
];

const ModulesSection = () => {
  return (
    <section id="modules" className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sm font-semibold text-primary tracking-wide uppercase">Architecture</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold mt-3 text-foreground">
            6 Powerful <span className="text-gradient">Modules</span>
          </h2>
          <p className="text-muted-foreground mt-4 text-lg">
            A clean, modular architecture designed for scalability and real-world academic needs.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((mod, i) => (
            <div
              key={mod.title}
              className="group relative p-8 rounded-2xl bg-card border border-border hover:shadow-card-hover transition-all duration-300 overflow-hidden"
              style={{ animation: `fade-up 0.5s ease-out ${i * 0.08}s forwards`, opacity: 0 }}
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-primary/5 to-transparent rounded-bl-full" />
              
              <span className="text-5xl font-heading font-extrabold text-muted/60">{mod.number}</span>
              
              <div className="flex items-center gap-3 mt-4 mb-5">
                <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${mod.gradient} flex items-center justify-center`}>
                  <mod.icon className="w-5 h-5 text-primary-foreground" />
                </div>
                <h3 className="font-heading text-xl font-bold text-foreground">{mod.title}</h3>
              </div>

              <ul className="space-y-2.5">
                {mod.items.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm text-muted-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary/40" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ModulesSection;
