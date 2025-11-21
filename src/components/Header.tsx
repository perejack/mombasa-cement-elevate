import { Phone } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import logo from "@/assets/logo.png";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4 md:px-6">
        <NavLink to="/" className="flex items-center gap-2 transition-transform hover:scale-105">
          <img src={logo} alt="Mombasa Cement" className="h-10 w-10 object-contain" />
          <span className="hidden font-bold text-lg md:inline-block">Mombasa Cement</span>
        </NavLink>
        
        <nav className="hidden md:flex items-center gap-6">
          <NavLink 
            to="/" 
            className="text-sm font-medium text-foreground/80 transition-colors hover:text-accent"
            activeClassName="text-accent"
          >
            Home
          </NavLink>
          <NavLink 
            to="/#about" 
            className="text-sm font-medium text-foreground/80 transition-colors hover:text-accent"
          >
            About
          </NavLink>
          <NavLink 
            to="/#products" 
            className="text-sm font-medium text-foreground/80 transition-colors hover:text-accent"
          >
            Products
          </NavLink>
        </nav>

        <a 
          href="tel:+254781553044" 
          className="flex items-center gap-2 rounded-lg bg-accent px-3 py-2 text-sm font-medium text-accent-foreground shadow-accent transition-all hover:shadow-hover hover:scale-105"
        >
          <Phone className="h-4 w-4" />
          <span>+254 781 553044</span>
        </a>
      </div>
    </header>
  );
};

export default Header;
