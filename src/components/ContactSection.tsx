import { useState, type FormEvent } from "react";
import { MapPin, Phone, Mail, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { toast } = useToast();

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Invalid email address";
    if (!form.message.trim()) e.message = "Message is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    toast({ title: "Message sent!", description: "We'll get back to you within 24 hours." });
    setForm({ name: "", email: "", message: "" });
    setErrors({});
  };

  const inputClasses = "w-full px-5 py-4 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-all";

  return (
    <section id="contact" className="section-padding bg-background">
      <div className="container mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-cyan font-mono text-sm uppercase tracking-widest mb-3">// Contact</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Let's <span className="gradient-text">Connect</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          <form onSubmit={handleSubmit} className="lg:col-span-3 space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <input
                  type="text"
                  placeholder="Your Name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={inputClasses}
                />
                {errors.name && <p className="text-destructive text-sm mt-1.5">{errors.name}</p>}
              </div>
              <div>
                <input
                  type="email"
                  placeholder="Your Email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className={inputClasses}
                />
                {errors.email && <p className="text-destructive text-sm mt-1.5">{errors.email}</p>}
              </div>
            </div>
            <div>
              <textarea
                rows={6}
                placeholder="Tell us about your project..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className={`${inputClasses} resize-none`}
              />
              {errors.message && <p className="text-destructive text-sm mt-1.5">{errors.message}</p>}
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-cyan text-primary-foreground font-semibold hover:bg-cyan-glow transition-colors box-glow"
            >
              Send Message <Send size={18} />
            </button>
          </form>

          <div className="lg:col-span-2 space-y-6">
            {[
              { icon: MapPin, title: "Office", lines: ["456 Innovation Drive", "San Francisco, CA 94105"] },
              { icon: Phone, title: "Phone", lines: ["+1 (415) 555-0199"] },
              { icon: Mail, title: "Email", lines: ["hello@technova.dev"] },
            ].map((item) => (
              <div key={item.title} className="flex gap-4 p-5 rounded-xl bg-card border border-border card-hover">
                <div className="w-11 h-11 rounded-lg bg-cyan/10 flex items-center justify-center flex-shrink-0">
                  <item.icon className="text-cyan" size={18} />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground text-sm mb-1">{item.title}</h4>
                  {item.lines.map((line) => (
                    <p key={line} className="text-muted-foreground text-sm">{line}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
