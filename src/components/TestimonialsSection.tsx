import { useScrollFade } from "@/hooks/useScrollFade";

const testimonials = [
  {
    quote: "Working with this team transformed our entire brand presence. The attention to detail is unmatched.",
    name: "Sarah Mitchell",
    role: "CEO, Bloom Collective",
    stars: 5,
  },
  {
    quote: "They didn't just design a logo — they gave us a visual language that our customers instantly connected with.",
    name: "James Thornton",
    role: "Founder, Apex Ventures",
    stars: 5,
  },
  {
    quote: "From concept to final delivery, the process was seamless. Our social media engagement tripled.",
    name: "Elena Cruz",
    role: "Marketing Director, Solara",
    stars: 5,
  },
];

const TestimonialsSection = () => {
  const ref = useScrollFade();

  return (
    <section id="testimonials" ref={ref} className="section-spacing opacity-0">
      <div className="content-container">
        <h2 className="font-display text-4xl md:text-5xl font-bold mb-16">What Clients Say</h2>

        <div className="flex flex-col gap-8">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-cream/5 border border-border p-8 md:p-12"
            >
              <div className="flex gap-1 mb-6">
                {Array.from({ length: t.stars }).map((_, i) => (
                  <span key={i} className="text-gold text-sm">★</span>
                ))}
              </div>
              <blockquote className="font-display text-xl md:text-2xl font-medium leading-relaxed mb-8">
                "{t.quote}"
              </blockquote>
              <div>
                <p className="font-body text-sm font-semibold">{t.name}</p>
                <p className="font-body text-xs text-muted-foreground uppercase tracking-widest">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
