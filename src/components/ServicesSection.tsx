import { BarChart3, Globe, Shield, Lightbulb, Users, TrendingUp } from "lucide-react";

const services = [
  { icon: BarChart3, title: "Business Analytics", description: "Transform raw data into actionable insights with our advanced analytics and reporting solutions." },
  { icon: Globe, title: "Digital Strategy", description: "Navigate the digital landscape with comprehensive strategies tailored to your market and goals." },
  { icon: Shield, title: "Cybersecurity", description: "Protect your assets with enterprise-grade security solutions and 24/7 threat monitoring." },
  { icon: Lightbulb, title: "Innovation Lab", description: "Stay ahead of the curve with our R&D-driven approach to product and process innovation." },
  { icon: Users, title: "Talent Solutions", description: "Build high-performing teams with our recruitment, training, and organizational design services." },
  { icon: TrendingUp, title: "Growth Marketing", description: "Accelerate revenue with data-driven marketing strategies and conversion optimization." },
];

const ServicesSection = () => (
  <section id="services" className="section-padding bg-section-alt">
    <div className="container mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <p className="text-gold font-semibold text-sm uppercase tracking-widest mb-3">Our Services</p>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">
          Solutions That Drive Results
        </h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service) => (
          <div
            key={service.title}
            className="group bg-card rounded-xl p-8 border border-border hover:border-gold/40 hover:shadow-xl transition-all duration-300"
          >
            <div className="w-14 h-14 rounded-lg bg-gold/10 flex items-center justify-center mb-6 group-hover:bg-gold/20 transition-colors">
              <service.icon className="text-gold" size={26} />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-3">{service.title}</h3>
            <p className="text-muted-foreground leading-relaxed">{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;
