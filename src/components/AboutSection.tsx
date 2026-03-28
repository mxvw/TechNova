import { Cpu, Users, Globe, Zap } from "lucide-react";

const highlights = [
  { icon: Cpu, value: "5+", label: "Years in IT Solutions" },
  { icon: Users, value: "50+", label: "Team Members" },
  { icon: Globe, value: "12", label: "Countries Served" },
  { icon: Zap, value: "99.9%", label: "Uptime SLA" },
];

const AboutSection = () => (
  <section id="about" className="section-padding bg-background">
    <div className="container mx-auto">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <p className="text-cyan font-mono text-sm uppercase tracking-widest mb-3">// About Us</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground leading-tight mb-6">
            Engineering the Future of <span className="gradient-text">Technology</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            TechNova is a full-service IT company specializing in web development, mobile applications, 
            cloud infrastructure, and artificial intelligence. Founded in 2019, we've grown from a small 
            startup to a team of 50+ engineers, designers, and strategists.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-8">
            <strong className="text-foreground">Our Mission:</strong> To empower businesses through innovative 
            technology solutions that are scalable, secure, and built for the future.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            <strong className="text-foreground">Our Vision:</strong> To be the most trusted technology partner 
            for companies navigating digital transformation.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {highlights.map((h) => (
            <div
              key={h.label}
              className="bg-card rounded-xl p-6 border border-border card-hover text-center"
            >
              <div className="w-12 h-12 rounded-lg bg-cyan/10 flex items-center justify-center mx-auto mb-4">
                <h.icon className="text-cyan" size={22} />
              </div>
              <p className="text-3xl font-bold text-foreground mb-1">{h.value}</p>
              <p className="text-muted-foreground text-sm">{h.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default AboutSection;
