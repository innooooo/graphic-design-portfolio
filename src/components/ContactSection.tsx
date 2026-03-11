import { useState } from "react";
import { useScrollFade } from "@/hooks/useScrollFade";

const projectTypes = ["Brand Identity", "Print & Packaging", "Social Media", "Digital & UI", "Other"];

const ContactSection = () => {
  const ref = useScrollFade();
  const [form, setForm] = useState({ name: "", email: "", type: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Valid email required";
    if (!form.type) e.type = "Select a project type";
    if (!form.message.trim()) e.message = "Message is required";
    if (form.message.length > 1000) e.message = "Message must be under 1000 characters";
    return e;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const v = validate();
    if (Object.keys(v).length) {
      setErrors(v);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  return (
    <section id="contact" ref={ref} className="section-spacing opacity-0">
      <div className="content-container max-w-3xl">
        <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
          Ready to Elevate Your Brand<span className="text-gold">?</span>
        </h2>
        <p className="font-body text-muted-foreground mb-12">
          Let's create something extraordinary together.
        </p>

        {submitted ? (
          <div className="bg-cream/5 border border-gold p-12 text-center">
            <p className="font-display text-2xl font-semibold mb-2">Thank you.</p>
            <p className="font-body text-sm text-muted-foreground">
              Your message has been received. I'll be in touch within 24 hours.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6" noValidate>
            <div>
              <input
                type="text"
                placeholder="Your Name"
                maxLength={100}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full bg-transparent border-b border-border py-4 font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold transition-colors"
              />
              {errors.name && <p className="font-body text-xs text-destructive mt-1">{errors.name}</p>}
            </div>
            <div>
              <input
                type="email"
                placeholder="Email Address"
                maxLength={255}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full bg-transparent border-b border-border py-4 font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold transition-colors"
              />
              {errors.email && <p className="font-body text-xs text-destructive mt-1">{errors.email}</p>}
            </div>
            <div>
              <select
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
                className="w-full bg-transparent border-b border-border py-4 font-body text-sm text-foreground focus:outline-none focus:border-gold transition-colors appearance-none cursor-pointer"
              >
                <option value="" disabled className="bg-background text-muted-foreground">Project Type</option>
                {projectTypes.map((t) => (
                  <option key={t} value={t} className="bg-background text-foreground">{t}</option>
                ))}
              </select>
              {errors.type && <p className="font-body text-xs text-destructive mt-1">{errors.type}</p>}
            </div>
            <div>
              <textarea
                placeholder="Tell me about your project"
                maxLength={1000}
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full bg-transparent border-b border-border py-4 font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold transition-colors resize-none"
              />
              {errors.message && <p className="font-body text-xs text-destructive mt-1">{errors.message}</p>}
            </div>
            <button
              type="submit"
              className="font-body text-sm uppercase tracking-[0.15em] px-10 py-4 bg-gold text-primary-foreground hover:opacity-90 transition-opacity"
            >
              Send Message
            </button>
          </form>
        )}

        {/* Social links */}
        <div className="flex gap-8 mt-16">
          {[
            {
              platform: "Whatsapp",
              info: "Call +254748973730",
            },
             {
              platform: "Behance",
              src: "https://www.behance.net/innocentkaruru"
            },
             {
              platform: "Linkedin",
              src: "https://www.linkedin.com/in/innocent-karuru-80599b303/"
            }].map((s) => (
            s.src ?
              <a
                key={s.platform}
                href={s.src}
                className="font-body text-xs uppercase tracking-[0.2em] text-muted-foreground hover:text-gold transition-colors"
              >
                {s?.platform}
              </a> : 
              <span className="font-body text-xs uppercase tracking-[0.2em] text-muted-foreground hover:text-gold transition-colors">{s.info}</span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
