import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "FinTrack Dashboard",
    category: "Web App",
    description: "Real-time financial analytics dashboard with AI-powered insights for hedge fund managers.",
    tech: ["React", "Python", "PostgreSQL"],
  },
  {
    title: "MediConnect",
    category: "Mobile App",
    description: "Telemedicine platform connecting patients with doctors, featuring video calls and e-prescriptions.",
    tech: ["React Native", "Node.js", "AWS"],
  },
  {
    title: "LogiChain",
    category: "Cloud Platform",
    description: "Supply chain management system processing 10M+ transactions daily with real-time tracking.",
    tech: ["Next.js", "Kubernetes", "GraphQL"],
  },
  {
    title: "EduVerse",
    category: "AI Platform",
    description: "Adaptive learning platform using ML to personalize curriculum for 200K+ students.",
    tech: ["TypeScript", "TensorFlow", "Docker"],
  },
];

const ProjectsSection = () => (
  <section id="projects" className="section-padding bg-dark-surface">
    <div className="container mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <p className="text-cyan font-mono text-sm uppercase tracking-widest mb-3">// Portfolio</p>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">
          Featured <span className="gradient-text">Projects</span>
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((project) => (
          <div
            key={project.title}
            className="group bg-card rounded-xl border border-border overflow-hidden card-hover"
          >
            {/* Colored top bar */}
            <div className="h-1 bg-gradient-to-r from-cyan to-cyan-glow" />
            <div className="p-8">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <span className="text-cyan font-mono text-xs uppercase tracking-wider">{project.category}</span>
                  <h3 className="text-xl font-semibold text-foreground mt-1">{project.title}</h3>
                </div>
                <ExternalLink className="text-muted-foreground group-hover:text-cyan transition-colors mt-1 flex-shrink-0" size={18} />
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span key={t} className="px-3 py-1 rounded-full bg-secondary text-muted-foreground text-xs font-mono">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ProjectsSection;
