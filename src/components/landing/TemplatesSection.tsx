import { useState } from "react";
import { Search } from "lucide-react";

const sampleResults = [
  { type: "PPT", title: "AI in Healthcare Presentation", tag: "Template" },
  { type: "Notes", title: "DBMS Complete Revision Notes", tag: "Notes" },
  { type: "Slides", title: "Machine Learning Fundamentals", tag: "Slides" },
  { type: "Diagram", title: "OSI Model Flowchart", tag: "Diagram" },
  { type: "Notes", title: "Data Structures Quick Revision", tag: "Notes" },
  { type: "PPT", title: "Cloud Computing Overview", tag: "Template" },
];

const typeColors: Record<string, string> = {
  PPT: "bg-accent/10 text-accent",
  Notes: "bg-teal/10 text-teal",
  Slides: "bg-primary/10 text-primary",
  Diagram: "bg-amber/10 text-amber",
};

const TemplatesSection = () => {
  const [query, setQuery] = useState("");

  const filtered = query
    ? sampleResults.filter(
        (r) =>
          r.title.toLowerCase().includes(query.toLowerCase()) ||
          r.type.toLowerCase().includes(query.toLowerCase())
      )
    : sampleResults;

  return (
    <section id="templates" className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-sm font-semibold text-primary tracking-wide uppercase">
            Template Hub
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold mt-3 text-foreground">
            Search Like <span className="text-gradient">Canva</span>
          </h2>
          <p className="text-muted-foreground mt-4 text-lg">
            Type what you need — get templates, notes, slides, and diagrams instantly.
          </p>
        </div>

        {/* Search bar */}
        <div className="max-w-2xl mx-auto mb-10">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder='Try "AI in healthcare PPT" or "GATE revision"...'
              className="w-full h-14 pl-12 pr-6 rounded-2xl bg-card border-2 border-border focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none text-foreground placeholder:text-muted-foreground transition-all duration-200 text-base"
            />
          </div>
        </div>

        {/* Results grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
          {filtered.map((result, i) => (
            <div
              key={i}
              className="group p-5 rounded-xl bg-card border border-border hover:shadow-card-hover hover:border-primary/20 transition-all duration-300 cursor-pointer"
            >
              <div className="flex items-center justify-between mb-3">
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${typeColors[result.type]}`}>
                  {result.tag}
                </span>
                <span className="text-xs text-muted-foreground">{result.type}</span>
              </div>
              <h4 className="font-heading font-semibold text-foreground group-hover:text-primary transition-colors">
                {result.title}
              </h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TemplatesSection;
