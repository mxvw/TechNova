import { Code, Smartphone, Palette, Cloud, BrainCircuit, ShieldCheck } from "lucide-react";

const services = [
  { icon: Code, title: "Web Development", description: "Custom web applications built with React, Next.js, and Node.js for maximum performance and scalability." },
  { icon: Smartphone, title: "Mobile App Development", description: "Cross-platform mobile apps using React Native and Flutter that deliver native-like experiences." },
  { icon: Palette, title: "UI/UX Design", description: "Research-driven design systems and interfaces that are beautiful, intuitive, and conversion-optimized." },
  { icon: Cloud, title: "Cloud Solutions", description: "AWS, Azure, and GCP architecture, migration, and DevOps to keep your infrastructure reliable and cost-effective." },
  { icon: BrainCircuit, title: "AI Integration", description: "Machine learning models, NLP, and intelligent automation integrated directly into your products and workflows." },
  { icon: ShieldCheck, title: "Cybersecurity", description: "Comprehensive security audits, penetration testing, and compliance solutions to protect your digital assets." },
];

const ServicesSection = () => (
  <section id="services" className="section-padding bg-dark-surface">
    <div className="container mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <p className="text-cyan font-mono text-sm uppercase tracking-widest mb-3">// Services</p>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">
          What We <span className="gradient-text">Build</span>
        </h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service, i) => (
          <div
            key={service.title}
            className="group bg-card rounded-xl p-8 border border-border card-hover"
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            <div className="w-14 h-14 rounded-xl bg-cyan/10 flex items-center justify-center mb-6 group-hover:bg-cyan/20 transition-colors">
              <service.icon className="text-cyan" size={26} />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-3">{service.title}</h3>
            <p className="text-muted-foreground leading-relaxed text-sm">{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;
