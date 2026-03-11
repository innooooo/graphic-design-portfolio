import { useState, useEffect } from "react";

const HeroSection = () => {
  const [wiped, setWiped] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setWiped(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "auto" });
  };

  return (
    <section className="min-h-screen flex flex-col items-center justify-center relative px-6">
      {/* Grain overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
        }}
      />

      <div className="text-center max-w-4xl relative z-10">
        <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.05] tracking-tight animate-fade-up">
          <span className="relative inline">
            {/* Gold base layer */}
            <span className="text-gold">Design That Speaks Before You Do</span>
            {/* White wipe layer */}
            <span
              className="absolute inset-0 text-foreground"
              style={{
                clipPath: wiped ? 'inset(0 0 0 0)' : 'inset(0 100% 0 0)',
                transition: 'clip-path 1s ease-out',
              }}
              aria-hidden="true"
            >
              Design That Speaks Before You Do
            </span>
          </span>
          <span className="text-gold">.</span>
        </h1>

        <p className="font-body text-sm md:text-base uppercase tracking-[0.3em] text-muted-foreground mt-8 animate-fade-up-delay-1">
          Brand Identity · Print Design · Social Media · UI/UX
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12 animate-fade-up-delay-2">
          <button
            onClick={() => scrollTo("#work")}
            className="font-body text-sm uppercase tracking-[0.15em] px-8 py-4 bg-gold text-primary-foreground hover:opacity-90 transition-opacity"
          >
            View My Work
          </button>
          <button
            onClick={() => scrollTo("#contact")}
            className="font-body text-sm uppercase tracking-[0.15em] px-8 py-4 border border-foreground text-foreground hover:border-gold hover:text-gold transition-colors"
          >
            Let's Talk
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
