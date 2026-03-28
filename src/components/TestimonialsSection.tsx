import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "David Kim",
    role: "CTO, FinTrack",
    comment: "TechNova delivered our analytics dashboard 2 weeks ahead of schedule. Their React expertise is unmatched. We've seen a 3x improvement in our data processing workflows.",
    avatar: "DK",
  },
  {
    name: "Maria Santos",
    role: "Founder, MediConnect",
    comment: "From concept to App Store in 4 months. The team's technical depth and communication were exceptional. They truly understood our healthcare domain.",
    avatar: "MS",
  },
  {
    name: "Alex Thompson",
    role: "VP Engineering, LogiChain",
    comment: "Their cloud architecture handles our 10M daily transactions flawlessly. The migration from our legacy system was seamless. Best IT partner we've worked with.",
    avatar: "AT",
  },
];

const TestimonialsSection = () => (
  <section className="section-padding bg-dark-surface">
    <div className="container mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <p className="text-cyan font-mono text-sm uppercase tracking-widest mb-3">// Testimonials</p>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">
          Client <span className="gradient-text">Feedback</span>
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {testimonials.map((t) => (
          <div
            key={t.name}
            className="bg-card rounded-xl p-8 border border-border card-hover relative"
          >
            <Quote className="text-cyan/20 absolute top-6 right-6" size={32} />
            <div className="flex gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} className="fill-cyan text-cyan" />
              ))}
            </div>
            <p className="text-muted-foreground leading-relaxed mb-6 text-sm">"{t.comment}"</p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan to-cyan-glow flex items-center justify-center text-primary-foreground font-semibold text-xs">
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
