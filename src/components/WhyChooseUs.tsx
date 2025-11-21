import { Package, Shield, Truck, Headphones, Award, Zap } from "lucide-react";

const WhyChooseUs = () => {
  const reasons = [
    {
      icon: Award,
      title: "Premium Quality",
      description: "ISO certified products meeting international standards for superior construction results."
    },
    {
      icon: Shield,
      title: "Guaranteed Strength",
      description: "Rigorously tested cement ensuring maximum durability and structural integrity."
    },
    {
      icon: Truck,
      title: "Fast Delivery",
      description: "Reliable logistics network ensuring timely delivery across Kenya."
    },
    {
      icon: Package,
      title: "Wide Range",
      description: "Five specialized cement grades for every construction requirement."
    },
    {
      icon: Headphones,
      title: "Expert Support",
      description: "Dedicated technical team providing guidance and after-sales support."
    },
    {
      icon: Zap,
      title: "Competitive Pricing",
      description: "Best value for money without compromising on quality or performance."
    }
  ];

  return (
    <section className="py-20 md:py-32 bg-secondary/30">
      <div className="container px-4 md:px-6">
        <div className="text-center space-y-4 mb-16 animate-fade-in">
          <div className="inline-block rounded-full bg-accent/10 px-4 py-2">
            <span className="text-sm font-semibold text-accent">Why Choose Us</span>
          </div>
          
          <h2 className="text-3xl md:text-5xl font-bold text-foreground">
            The Mombasa Cement
            <span className="block text-gradient">Advantage</span>
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Experience the difference that quality, reliability, and expertise can make to your projects.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <div 
              key={index}
              className="group p-8 rounded-2xl bg-card border border-border/50 hover:border-accent/50 shadow-elegant hover:shadow-hover transition-all hover:-translate-y-2 animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="mb-6 inline-flex items-center justify-center w-14 h-14 rounded-xl bg-accent/10 text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                <reason.icon className="h-7 w-7" />
              </div>
              
              <h3 className="text-xl font-bold text-foreground mb-3">
                {reason.title}
              </h3>
              
              <p className="text-muted-foreground leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
