import { Award, Clock, Headphones, CheckCircle } from "lucide-react";

const advantages = [
  { icon: Award, title: "Proven Track Record", description: "500+ successful projects delivered across industries" },
  { icon: Clock, title: "Fast Turnaround", description: "Agile methodology ensures rapid, iterative delivery" },
  { icon: Headphones, title: "24/7 Support", description: "Dedicated support team available around the clock" },
  { icon: CheckCircle, title: "Quality Guaranteed", description: "ISO-certified processes with rigorous quality assurance" },
];

const WhyChooseUs = () => (
  <section className="section-padding bg-navy text-primary-foreground">
    <div className="container mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <p className="text-gold font-semibold text-sm uppercase tracking-widest mb-3">Why Choose Us</p>
        <h2 className="text-3xl md:text-4xl font-bold">
          A Partner You Can Trust
        </h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {advantages.map((item) => (
          <div key={item.title} className="text-center">
            <div className="w-16 h-16 rounded-full bg-gold/15 flex items-center justify-center mx-auto mb-5">
              <item.icon className="text-gold" size={28} />
            </div>
            <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
            <p className="text-primary-foreground/60 text-sm leading-relaxed">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default WhyChooseUs;
