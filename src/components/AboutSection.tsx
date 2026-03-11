import { useScrollFade } from "@/hooks/useScrollFade";

const stats = [
  { value: "3+", label: "Years Experience" },
  { value: "20+", label: "Projects Delivered" },
  { value: "15+", label: "Happy Clients" },
];

const AboutSection = () => {
  const ref = useScrollFade();

  return (
    <section id="about" ref={ref} className="section-spacing opacity-0">
      <div className="content-container flex flex-col md:flex-row gap-12 md:gap-20 items-center">
        {/* Photo placeholder */}
        <div className="w-55 h-55 md:w-56 md:h-56 flex-shrink-0  flex items-center justify-center rounded-sm">
          <img src="/me.JPG"/>
        </div>

        <div className="flex-1 text-center md:text-left">
          <p className="font-display text-2xl md:text-3xl font-semibold leading-relaxed">
            I'm a graphic designer crafting visual identities that command attention and build trust.
          </p>

          <div className="flex flex-wrap justify-center md:justify-start gap-8 md:gap-12 mt-10">
            {stats.map((stat) => (
              <div key={stat.label}>
                <span className="font-display text-3xl md:text-4xl font-bold text-gold">{stat.value}</span>
                <p className="font-body text-xs uppercase tracking-[0.2em] text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
