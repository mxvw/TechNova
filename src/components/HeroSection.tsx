import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => (
  <section
    id="home"
    className="relative min-h-screen flex items-center justify-center overflow-hidden"
  >
    <img
      src={heroBg}
      alt=""
      className="absolute inset-0 w-full h-full object-cover"
      width={1920}
      height={1080}
    />
    <div className="absolute inset-0 bg-navy-deep/70" />

    <div className="relative z-10 container mx-auto text-center px-4">
      <h1 className="font-display text-4xl sm:text-5xl md:text-7xl font-bold text-primary-foreground leading-tight animate-fade-up">
        Elevate Your Business<br />
        <span className="text-gradient-gold">Beyond Limits</span>
      </h1>
      <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-primary-foreground/70 animate-fade-up" style={{ animationDelay: "0.2s" }}>
        We deliver innovative solutions that drive growth, streamline operations,
        and transform the way you do business.
      </p>
      <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center animate-fade-up" style={{ animationDelay: "0.4s" }}>
        <a
          href="#contact"
          className="inline-flex items-center justify-center px-8 py-4 rounded-md bg-gold text-accent-foreground font-semibold text-lg hover:bg-gold-light transition-colors"
        >
          Get Started
        </a>
        <a
          href="#about"
          className="inline-flex items-center justify-center px-8 py-4 rounded-md border-2 border-primary-foreground/30 text-primary-foreground font-semibold text-lg hover:border-gold hover:text-gold transition-colors"
        >
          Learn More
        </a>
      </div>
    </div>
  </section>
);

export default HeroSection;
