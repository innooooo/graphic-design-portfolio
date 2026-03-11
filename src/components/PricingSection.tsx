import { useScrollFade } from "@/hooks/useScrollFade";

const tiers = [
  {
    name: "Starter",
    price: "$499",
    popular: false,
    features: ["1 Logo Concept", "Brand Color Palette", "Business Card Design", "2 Revision Rounds", "Print-Ready Files"],
  },
  {
    name: "Standard",
    price: "$1,299",
    popular: true,
    features: ["3 Logo Concepts", "Full Brand Guidelines", "Stationery Suite", "Social Media Templates (5)", "Unlimited Revisions"],
  },
  {
    name: "Premium",
    price: "$2,999",
    popular: false,
    features: ["5 Logo Concepts", "Complete Brand System", "Packaging Design", "Social Media Kit (15+)", "Website Mockup", "Priority Support"],
  },
];

const PricingSection = () => {
  const ref = useScrollFade();

  return (
    <section id="pricing" ref={ref} className="section-spacing opacity-0">
      <div className="content-container">
        <h2 className="font-display text-4xl md:text-5xl font-bold mb-16">Packages</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border">
          {tiers.map((tier) => (
            <div key={tier.name} className="bg-background p-8 md:p-10 relative flex flex-col">
              {tier.popular && (
                <span className="absolute top-4 right-4 font-body text-[10px] uppercase tracking-[0.2em] text-primary-foreground bg-gold px-3 py-1">
                  Most Popular
                </span>
              )}
              <h3 className="font-display text-2xl font-semibold mb-2">{tier.name}</h3>
              <p className="font-display text-4xl font-bold text-gold mb-8">{tier.price}</p>
              <ul className="flex-1 space-y-3 mb-10">
                {tier.features.map((f) => (
                  <li key={f} className="font-body text-sm text-muted-foreground flex items-start gap-2">
                    <span className="text-gold mt-0.5">·</span> {f}
                  </li>
                ))}
              </ul>
              <button
                className={`font-body text-sm uppercase tracking-[0.15em] w-full py-4 transition-colors duration-300 ${
                  tier.popular
                    ? "bg-gold text-primary-foreground hover:opacity-90"
                    : "border border-foreground text-foreground hover:border-gold hover:text-gold"
                }`}
              >
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
