import { ArrowRight, ChevronDown } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => (
  <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
    <img
      src={heroBg}
      alt=""
      className="absolute inset-0 w-full h-full object-cover"
      width={1920}
      height={1080}
    />
    <div className="absolute inset-0 bg-background/60" />

    {/* Decorative grid */}
    <div className="absolute inset-0 opacity-[0.03]" style={{
      backgroundImage: 'linear-gradient(hsl(185 80% 50%) 1px, transparent 1px), linear-gradient(90deg, hsl(185 80% 50%) 1px, transparent 1px)',
      backgroundSize: '60px 60px',
    }} />

    <div className="relative z-10 container mx-auto text-center px-4">
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-secondary/50 text-cyan text-sm font-mono mb-8 animate-fade-up">
        <span className="w-2 h-2 rounded-full bg-cyan animate-pulse-glow" />
        Innovating since 2019
      </div>

      <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-foreground leading-[1.1] animate-fade-up">
        We Build Modern<br />
        <span className="gradient-text text-glow">Digital Solutions</span>
      </h1>

      <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground animate-fade-up" style={{ animationDelay: "0.15s" }}>
        Full-stack development, cloud architecture, and AI integration — 
        we turn complex challenges into elegant, scalable software.
      </p>

      <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center animate-fade-up" style={{ animationDelay: "0.3s" }}>
        <a
          href="#contact"
          className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-cyan text-primary-foreground font-semibold text-lg hover:bg-cyan-glow transition-colors box-glow"
        >
          Get Started <ArrowRight size={20} />
        </a>
        <a
          href="#services"
          className="inline-flex items-center justify-center px-8 py-4 rounded-lg border border-border text-foreground font-semibold text-lg hover:border-cyan/40 hover:text-cyan transition-colors"
        >
          Our Services
        </a>
      </div>

      {/* Stats row */}
      <div className="mt-20 grid grid-cols-3 max-w-lg mx-auto gap-8 animate-fade-up" style={{ animationDelay: "0.45s" }}>
        {[
          { num: "150+", label: "Projects" },
          { num: "50+", label: "Clients" },
          { num: "5+", label: "Years" },
        ].map((s) => (
          <div key={s.label} className="text-center">
            <p className="text-2xl md:text-3xl font-bold text-cyan">{s.num}</p>
            <p className="text-muted-foreground text-sm mt-1">{s.label}</p>
          </div>
        ))}
      </div>
    </div>

    {/* Scroll indicator */}
    <a href="#about" className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground animate-float">
      <ChevronDown size={28} />
    </a>
  </section>
);

export default HeroSection;
