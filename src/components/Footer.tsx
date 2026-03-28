import { Linkedin, Twitter, Github, Terminal } from "lucide-react";

const socials = [
  { icon: Github, href: "#", label: "GitHub" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Twitter, href: "#", label: "Twitter" },
];

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const serviceLinks = [
  "Web Development",
  "Mobile Apps",
  "Cloud Solutions",
  "AI Integration",
  "UI/UX Design",
];

const Footer = () => (
  <footer className="bg-dark-surface border-t border-border">
    <div className="container mx-auto py-16 px-4">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <a href="#home" className="flex items-center gap-2 mb-4">
            <Terminal className="text-cyan" size={20} />
            <span className="font-display text-xl font-bold text-foreground">
              Tech<span className="text-cyan">Nova</span>
            </span>
          </a>
          <p className="text-muted-foreground text-sm leading-relaxed mb-6">
            Building modern digital solutions that scale. From startups to enterprise.
          </p>
          <div className="flex gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="w-9 h-9 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-cyan hover:bg-cyan/10 transition-colors"
              >
                <s.icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-semibold text-foreground text-sm mb-4">Quick Links</h4>
          <ul className="space-y-2">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-muted-foreground hover:text-cyan text-sm transition-colors">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-foreground text-sm mb-4">Services</h4>
          <ul className="space-y-2">
            {serviceLinks.map((s) => (
              <li key={s}>
                <span className="text-muted-foreground text-sm">{s}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-foreground text-sm mb-4">Contact</h4>
          <ul className="space-y-2 text-muted-foreground text-sm">
            <li>456 Innovation Drive</li>
            <li>San Francisco, CA 94105</li>
            <li>+1 (415) 555-0199</li>
            <li className="text-cyan">hello@technova.dev</li>
          </ul>
        </div>
      </div>

      <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-muted-foreground text-sm">
          © {new Date().getFullYear()} TechNova. All rights reserved.
        </p>
        <p className="text-muted-foreground text-xs font-mono">
          Built with <span className="text-cyan">♥</span> and clean code
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
