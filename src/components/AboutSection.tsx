import { Target, Eye } from "lucide-react";

const AboutSection = () => (
  <section id="about" className="section-padding bg-background">
    <div className="container mx-auto">
      <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
        <div>
          <p className="text-gold font-semibold text-sm uppercase tracking-widest mb-3">About Us</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground leading-tight mb-6">
            Building the Future of Business Excellence
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-8">
            Since 2010, ApexCorp has been at the forefront of business innovation. We partner with
            forward-thinking organizations to deliver strategies, technology, and talent that create
            lasting competitive advantages. Our team of 200+ experts across 12 countries is committed
            to your success.
          </p>

          <div className="grid sm:grid-cols-2 gap-6">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center">
                <Target className="text-gold" size={22} />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Our Mission</h3>
                <p className="text-sm text-muted-foreground">Empower businesses with cutting-edge solutions and unparalleled expertise.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center">
                <Eye className="text-gold" size={22} />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Our Vision</h3>
                <p className="text-sm text-muted-foreground">Be the world's most trusted partner for business transformation.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-navy to-navy-deep flex items-center justify-center overflow-hidden">
            <div className="text-center p-8">
              <p className="text-6xl md:text-7xl font-display font-bold text-gold">14+</p>
              <p className="text-primary-foreground/70 mt-2 text-lg">Years of Excellence</p>
            </div>
          </div>
          <div className="absolute -bottom-6 -left-6 w-32 h-32 rounded-xl bg-gold/20 -z-10" />
          <div className="absolute -top-6 -right-6 w-24 h-24 rounded-xl bg-navy/10 -z-10" />
        </div>
      </div>
    </div>
  </section>
);

export default AboutSection;
