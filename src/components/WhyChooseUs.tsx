import { Rocket, Code2, Headphones, Lightbulb } from "lucide-react";

const advantages = [
  { icon: Rocket, title: "Fast Delivery", description: "Agile sprints and CI/CD pipelines ensure rapid, iterative delivery." },
  { icon: Code2, title: "Clean Code", description: "Well-documented, tested, and maintainable code that scales with your business." },
  { icon: Headphones, title: "24/7 Support", description: "Dedicated support engineers available around the clock for critical issues." },
  { icon: Lightbulb, title: "Innovation First", description: "We leverage cutting-edge technologies to give you a competitive edge." },
];

const WhyChooseUs = () => (
  <section className="section-padding bg-background relative overflow-hidden">
    {/* Background decoration */}
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-cyan/[0.02] blur-3xl" />

    <div className="container mx-auto relative">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <p className="text-cyan font-mono text-sm uppercase tracking-widest mb-3">// Why Us</p>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">
          Why Choose <span className="gradient-text">TechNova</span>
        </h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {advantages.map((item) => (
          <div key={item.title} className="text-center p-6 rounded-xl border border-border bg-card card-hover">
            <div className="w-16 h-16 rounded-2xl bg-cyan/10 flex items-center justify-center mx-auto mb-5">
              <item.icon className="text-cyan" size={28} />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default WhyChooseUs;
