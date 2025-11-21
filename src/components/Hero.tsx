import { ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-cement.jpg";

const Hero = () => {
  const scrollToProducts = () => {
    const productsSection = document.getElementById("products");
    productsSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/85 to-primary/75" />
      </div>

      {/* Content */}
      <div className="container relative z-10 px-4 md:px-6 py-20">
        <div className="max-w-3xl space-y-6 animate-fade-in">
          <div className="inline-block rounded-full bg-accent/10 px-4 py-2 backdrop-blur-sm">
            <span className="text-sm font-semibold text-accent">Premium Quality Cement</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground leading-tight">
            Building Kenya's
            <span className="block text-gradient">Future Together</span>
          </h1>
          
          <p className="text-lg md:text-xl text-primary-foreground/90 leading-relaxed max-w-2xl">
            Premium quality cement products engineered for strength, durability, and excellence. 
            Trusted by contractors and builders across the nation.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button 
              size="lg"
              onClick={scrollToProducts}
              className="gradient-accent text-accent-foreground shadow-accent hover:shadow-hover transition-all hover:scale-105 group"
            >
              View Products
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
            
            <Button 
              size="lg"
              variant="outline"
              asChild
              className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10 backdrop-blur-sm"
            >
              <a href="tel:+254781553044" className="flex items-center">
                <Phone className="mr-2 h-5 w-5" />
                Call Us Now
              </a>
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 pt-8 max-w-2xl">
            <div className="space-y-1">
              <div className="text-3xl md:text-4xl font-bold text-primary-foreground">20+</div>
              <div className="text-sm text-primary-foreground/80">Years Experience</div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl md:text-4xl font-bold text-primary-foreground">5</div>
              <div className="text-sm text-primary-foreground/80">Premium Products</div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl md:text-4xl font-bold text-primary-foreground">100%</div>
              <div className="text-sm text-primary-foreground/80">Quality Assured</div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default Hero;
