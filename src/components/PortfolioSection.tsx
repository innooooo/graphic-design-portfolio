import { useState } from "react";
import { useScrollFade } from "@/hooks/useScrollFade";

const categories = ["All", "Event", "Social Media", "Print"];

const projects = [
  {
    title: "Half-kesha",
    category: "Event",
    aspect: "landscape",
    image: "/portfolio/Agano half-kesha.png",
  },
  {
    title: "Peugeot GP 7200",
    category: "Social Media",
    aspect: "portrait",
    image: "/portfolio/AKA Guangzhou-Peugeot GP 7200.png",
  },
  {
    title: "Thanksgiving",
    category: "Print",
    aspect: "landscape",
    image: "/portfolio/Evangelism thanks.png",
  },
  {
    title: "Thanksgiving",
    category: "Print",
    aspect: "landscape",
    image: "/portfolio/Evangelism thanks2.png",
  },
  {
    title: "Prayer and Fasting",
    category: "Event",
    aspect: "landscape",
    image: "/portfolio/Fasting poster.png",
  },
  {
    title: "Graduation Thanksgiving",
    category: "Print",
    aspect: "landscape",
    image: "/portfolio/Graduation thanks.png",
  },
  {
    title: "Jamhuri Celebration",
    category: "Event",
    aspect: "portrait",
    image: "/portfolio/Jamhuri celebs.png",
  },
  {
    title: "Thanks",
    category: "Print",
    aspect: "portrait",
    image: "portfolio/Pink Watercolor Flowers Thank You Flyer.png",
  },
  {
    title: "Shirt sales",
    category: "Event",
    aspect: "portrait",
    image: "/portfolio/t-shirts sale.png",
  },
  {
    title: "Worship experience",
    category: "Event",
    aspect: "portrait",
    image: "/portfolio/Worship experience.png",
  }
];

const PortfolioSection = () => {
  const [filter, setFilter] = useState("All");
  const ref = useScrollFade();

  const filtered =
    filter === "All"
      ? projects
      : projects.filter((p) => p.category === filter);

  return (
    <section id="work" ref={ref} className="section-spacing opacity-0">
      <div className="content-container">
        <h2 className="font-display text-4xl md:text-5xl font-bold mb-12">
          Selected Work
        </h2>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`font-body text-xs uppercase tracking-[0.2em] px-4 py-2 transition-colors duration-300 ${
                filter === cat
                  ? "text-gold border-b border-gold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((project) => (
            <div
              key={project.title}
              className={`group relative overflow-hidden bg-muted cursor-pointer border border-transparent transition-colors duration-300 hover:border-gold ${
                project.aspect === "portrait"
                  ? "row-span-2 min-h-[400px]"
                  : "min-h-[240px]"
              }`}
            >
              {/* Image */}
              <img
                src={project.image}
                alt={`${project.title} — ${project.category} project`}
                className="absolute inset-0 w-full h-full object-cover"
              />

              {/* Info overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background/80 to-transparent">
                <span className="font-body text-[10px] uppercase tracking-[0.2em] text-gold">
                  {project.category}
                </span>
                <h3 className="font-display text-lg font-semibold transition-colors duration-300 group-hover:text-gold">
                  {project.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
