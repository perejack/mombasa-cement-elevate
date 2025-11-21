import { Phone, Mail, MapPin } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container px-4 md:px-6 py-12 md:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <img src={logo} alt="Mombasa Cement" className="h-10 w-10 object-contain brightness-0 invert" />
              <span className="font-bold text-lg">Mombasa Cement</span>
            </div>
            <p className="text-sm text-primary-foreground/80 leading-relaxed">
              Kenya's trusted cement manufacturer, delivering quality and excellence for over 20 years.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <NavLink to="/" className="text-sm text-primary-foreground/80 hover:text-accent transition-colors">
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/#about" className="text-sm text-primary-foreground/80 hover:text-accent transition-colors">
                  About Us
                </NavLink>
              </li>
              <li>
                <NavLink to="/#products" className="text-sm text-primary-foreground/80 hover:text-accent transition-colors">
                  Products
                </NavLink>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Our Products</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>KP-SILVER</li>
              <li>KP-GOLD</li>
              <li>KP-DIAMOND</li>
              <li>KP-SUPER GOLD</li>
              <li>KP-PLATINUM</li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Contact Us</h4>
            <ul className="space-y-3">
              <li>
                <a 
                  href="tel:+254781553044" 
                  className="flex items-center gap-2 text-sm text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  <Phone className="h-4 w-4 flex-shrink-0" />
                  <span>+254 781 553044</span>
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-primary-foreground/80">
                <MapPin className="h-4 w-4 flex-shrink-0 mt-0.5" />
                <span>Mombasa, Kenya</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-12 pt-8 text-center text-sm text-primary-foreground/60">
          <p>&copy; {new Date().getFullYear()} Mombasa Cement. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
