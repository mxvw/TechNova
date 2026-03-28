const technologies = [
  { name: "React", color: "61DAFB" },
  { name: "TypeScript", color: "3178C6" },
  { name: "Node.js", color: "339933" },
  { name: "Python", color: "3776AB" },
  { name: "Next.js", color: "FFFFFF" },
  { name: "PostgreSQL", color: "4169E1" },
  { name: "Docker", color: "2496ED" },
  { name: "AWS", color: "FF9900" },
  { name: "Figma", color: "F24E1E" },
  { name: "TensorFlow", color: "FF6F00" },
  { name: "Kubernetes", color: "326CE5" },
  { name: "GraphQL", color: "E10098" },
];

const TechStackSection = () => (
  <section className="section-padding bg-background">
    <div className="container mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <p className="text-cyan font-mono text-sm uppercase tracking-widest mb-3">// Tech Stack</p>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">
          Technologies We <span className="gradient-text">Master</span>
        </h2>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
        {technologies.map((tech) => (
          <div
            key={tech.name}
            className="group flex flex-col items-center gap-3 py-6 px-4 rounded-xl bg-card border border-border card-hover"
          >
            <img
              src={`https://cdn.simpleicons.org/${tech.name.replace(/\./g, 'dot').replace(/\s/g, '')}/${tech.color}`}
              alt={tech.name}
              className="w-10 h-10 group-hover:scale-110 transition-transform"
              loading="lazy"
              width={40}
              height={40}
            />
            <span className="text-xs font-medium text-muted-foreground group-hover:text-foreground transition-colors text-center">
              {tech.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default TechStackSection;
