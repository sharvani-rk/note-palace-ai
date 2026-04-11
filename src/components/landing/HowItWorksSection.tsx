import { Upload, Cpu, Rocket } from "lucide-react";

const steps = [
  {
    icon: Upload,
    step: "1",
    title: "Capture Anything",
    description: "Use the Chrome extension, upload files, or paste content. UniNote AI accepts PDFs, videos, images, audio, and handwritten notes.",
  },
  {
    icon: Cpu,
    step: "2",
    title: "AI Processes & Organizes",
    description: "Our AI engine summarizes, converts, cleans, and structures your content into beautifully organized, exam-ready material.",
  },
  {
    icon: Rocket,
    step: "3",
    title: "Create & Present",
    description: "Generate PPTs, flashcards, quizzes, and study plans. Share securely or collaborate with classmates in real-time.",
  },
];

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="py-24 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sm font-semibold text-primary tracking-wide uppercase">How It Works</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold mt-3 text-foreground">
            Three Steps to <span className="text-gradient">Academic Success</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-16 left-[20%] right-[20%] h-0.5 bg-gradient-to-r from-primary/20 via-primary/40 to-primary/20" />

          {steps.map((step, i) => (
            <div
              key={step.step}
              className="relative text-center"
              style={{ animation: `fade-up 0.5s ease-out ${i * 0.15}s forwards`, opacity: 0 }}
            >
              <div className="w-16 h-16 rounded-2xl bg-hero-gradient flex items-center justify-center mx-auto mb-6 shadow-lg relative z-10">
                <step.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 w-6 h-6 rounded-full bg-card border-2 border-primary flex items-center justify-center text-xs font-bold text-primary z-20">
                {step.step}
              </div>
              <h3 className="font-heading text-xl font-bold text-foreground mb-3">{step.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
