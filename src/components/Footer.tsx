import { MapPin, Phone, Mail } from "lucide-react";

const Footer = () => (
  <footer className="bg-primary text-primary-foreground">
    <div className="container mx-auto px-4 py-12 grid md:grid-cols-3 gap-8">
      <div>
        <h3 className="font-serif text-xl font-bold text-secondary mb-4">Season King Enterprise</h3>
        <p className="text-sm text-primary-foreground/70 leading-relaxed">
          A Day Starter Product — Premium Indian tea exporters since 2022. Bringing the finest teas from India's best estates to the world.
        </p>
      </div>
      <div>
        <h4 className="font-serif text-lg font-semibold mb-4">Quick Links</h4>
        <ul className="space-y-2 text-sm text-primary-foreground/70">
          <li><a href="/" className="hover:text-secondary transition-colors">Home</a></li>
          <li><a href="/shop" className="hover:text-secondary transition-colors">Shop Tea</a></li>
          <li><a href="/about" className="hover:text-secondary transition-colors">About Us</a></li>
          <li><a href="/contact" className="hover:text-secondary transition-colors">Contact</a></li>
        </ul>
      </div>
      <div>
        <h4 className="font-serif text-lg font-semibold mb-4">Contact Us</h4>
        <div className="space-y-3 text-sm text-primary-foreground/70">
          <p className="flex items-start gap-2">
            <MapPin size={16} className="mt-0.5 shrink-0 text-secondary" />
            59/1/1 Satchasi Para Road, Matri Sakti School, Para Road, Satchasipara, Kolkata-700002, West Bengal
          </p>
          <p className="flex items-center gap-2">
            <Phone size={16} className="shrink-0 text-secondary" />
            +91-XXXXX-XXXXX
          </p>
          <p className="flex items-center gap-2">
            <Mail size={16} className="shrink-0 text-secondary" />
            info@seasonking.in
          </p>
        </div>
      </div>
    </div>
    <div className="border-t border-primary-foreground/10 py-4 text-center text-xs text-primary-foreground/50">
      © {new Date().getFullYear()} Season King Enterprise. All rights reserved.
    </div>
  </footer>
);

export default Footer;
