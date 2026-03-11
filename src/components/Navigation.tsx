import { useEffect, useState } from "react";

const navItems = [
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

const Navigation = () => {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );

    const sections = document.querySelectorAll("section[id]");
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "auto" });
  };

  return (
    <>
      {/* Desktop: fixed vertical left nav */}
      <nav className="hidden md:flex fixed left-8 top-1/2 -translate-y-1/2 z-50 flex-col gap-6">
        {navItems.map((item) => (
          <button
            key={item.href}
            onClick={() => scrollTo(item.href)}
            className={`font-body text-sm uppercase tracking-[0.2em] text-left transition-colors duration-300 ${
              activeSection === item.href.slice(1)
                ? "text-gold"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {item.label}
          </button>
        ))}
      </nav>

      {/* Mobile: fixed bottom horizontal nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 flex justify-center gap-8 py-4 bg-background/90 backdrop-blur-sm border-t border-border">
        {navItems.map((item) => (
          <button
            key={item.href}
            onClick={() => scrollTo(item.href)}
            className={`font-body text-xs uppercase tracking-[0.2em] transition-colors duration-300 ${
              activeSection === item.href.slice(1)
                ? "text-gold"
                : "text-muted-foreground"
            }`}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </>
  );
};

export default Navigation;
