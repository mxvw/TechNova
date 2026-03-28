import { Linkedin, Twitter, Facebook, Instagram } from "lucide-react";

const socials = [
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Instagram, href: "#", label: "Instagram" },
];

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

const Footer = () => (
  <footer className="bg-navy-deep text-primary-foreground">
    <div className="container mx-auto py-16 px-4">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div className="sm:col-span-2 lg:col-span-1">
          <a href="#home" className="font-display text-2xl font-bold">
            Apex<span className="text-gold">Corp</span>
          </a>
          <p className="mt-4 text-primary-foreground/50 text-sm leading-relaxed">
            Empowering businesses worldwide with innovative strategies and technology solutions since 2010.
          </p>
        </div>

        <div>
          <h4 className="font-semibold mb-4 text-gold text-sm uppercase tracking-widest">Quick Links</h4>
          <ul className="space-y-2">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-primary-foreground/60 hover:text-gold text-sm transition-colors">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4 text-gold text-sm uppercase tracking-widest">Contact</h4>
          <ul className="space-y-2 text-primary-foreground/60 text-sm">
            <li>123 Business Avenue</li>
            <li>New York, NY 10001</li>
            <li>+1 (555) 123-4567</li>
            <li>contact@apexcorp.com</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4 text-gold text-sm uppercase tracking-widest">Follow Us</h4>
          <div className="flex gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="w-10 h-10 rounded-lg bg-primary-foreground/10 flex items-center justify-center hover:bg-gold/20 hover:text-gold transition-colors"
              >
                <s.icon size={18} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-12 pt-8 border-t border-primary-foreground/10 text-center">
        <p className="text-primary-foreground/40 text-sm">
          © {new Date().getFullYear()} ApexCorp. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
