import { useScrollFade } from "@/hooks/useScrollFade";

const services = [
  {
    title: "Brand Identity Design",
    description: "Logos, brand guidelines, color systems, and visual language that tells your story at a glance.",
  },
  {
    title: "Print & Packaging",
    description: "Flyers, brochures, business cards, and packaging designed with tactile precision.",
  },
  {
    title: "Social Media Design",
    description: "Templates, carousels, stories, and reel covers engineered for engagement.",
  },
  {
    title: "Digital & UI Design",
    description: "Website mockups, app screens, and digital ads that convert browsers into buyers.",
  },
];

const ServicesSection = () => {
  const ref = useScrollFade();

  return (
    <section id="services" ref={ref} className="section-spacing opacity-0">
      <div className="content-container">
        <h2 className="font-display text-4xl md:text-5xl font-bold mb-16">What I Do</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border">
          {services.map((service) => (
            <div
              key={service.title}
              className="bg-background p-8 md:p-12 group cursor-default"
            >
              <h3 className="font-display text-xl md:text-2xl font-semibold mb-4 transition-colors duration-300 group-hover:text-gold">
                {service.title}
              </h3>
              <p className="font-body text-sm leading-relaxed text-muted-foreground">
                {service.description}
              </p>
              <div className="h-px w-0 bg-gold mt-6 transition-all duration-500 group-hover:w-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
