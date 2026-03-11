import { useScrollFade } from "@/hooks/useScrollFade";

const steps = [
  { number: "01", title: "Discovery", description: "Understanding your brand, goals, and audience." },
  { number: "02", title: "Concept", description: "Crafting initial design directions." },
  { number: "03", title: "Refinement", description: "Iterating based on your feedback." },
  { number: "04", title: "Delivery", description: "Final files, ready to use everywhere." },
];

const ProcessSection = () => {
  const ref = useScrollFade();

  return (
    <section id="process" ref={ref} className="section-spacing opacity-0">
      <div className="content-container">
        <h2 className="font-display text-4xl md:text-5xl font-bold mb-16">How We Work Together</h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-4 relative">
          {/* Connecting line (desktop) */}
          <div className="hidden md:block absolute top-8 left-[12.5%] right-[12.5%] h-px bg-border" />

          {steps.map((step) => (
            <div key={step.number} className="relative text-center md:text-left">
              <span className="font-display text-4xl font-bold text-gold">{step.number}</span>
              <div className="hidden md:block w-3 h-3 rounded-full bg-gold mx-auto md:mx-0 mt-2 mb-4 relative z-10" />
              <h3 className="font-display text-xl font-semibold mt-2 md:mt-0 mb-2">{step.title}</h3>
              <p className="font-body text-sm text-muted-foreground">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
