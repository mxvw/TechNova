import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "CEO, TechVentures",
    comment: "ApexCorp transformed our digital infrastructure. Revenue grew 40% in the first year. Their team is exceptional.",
    avatar: "SM",
  },
  {
    name: "James Rodriguez",
    role: "COO, GlobalRetail",
    comment: "The strategic insights we received were game-changing. They truly understand what it takes to scale a business.",
    avatar: "JR",
  },
  {
    name: "Emily Chen",
    role: "CTO, FinanceFlow",
    comment: "Best cybersecurity partner we've ever worked with. Proactive, thorough, and incredibly responsive to our needs.",
    avatar: "EC",
  },
];

const TestimonialsSection = () => (
  <section className="section-padding bg-section-alt">
    <div className="container mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <p className="text-gold font-semibold text-sm uppercase tracking-widest mb-3">Testimonials</p>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">
          What Our Clients Say
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {testimonials.map((t) => (
          <div
            key={t.name}
            className="bg-card rounded-xl p-8 border border-border hover:shadow-lg transition-shadow"
          >
            <div className="flex gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} className="fill-gold text-gold" />
              ))}
            </div>
            <p className="text-muted-foreground leading-relaxed mb-6 italic">"{t.comment}"</p>
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-navy flex items-center justify-center text-primary-foreground font-semibold text-sm">
                {t.avatar}
              </div>
              <div>
                <p className="font-semibold text-foreground text-sm">{t.name}</p>
                <p className="text-muted-foreground text-xs">{t.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default TestimonialsSection;
