import { CheckCircle2, Award, Shield, Users } from "lucide-react";
import aboutImage from "@/assets/about-cement.jpg";

const About = () => {
  const features = [
    { icon: Award, text: "ISO Certified Quality Standards" },
    { icon: Shield, text: "Trusted by Major Contractors" },
    { icon: Users, text: "Expert Technical Support" },
  ];

  return (
    <section id="about" className="py-20 md:py-32 bg-secondary/30">
      <div className="container px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image Side */}
          <div className="relative animate-slide-up">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-elegant">
              <img 
                src={aboutImage} 
                alt="Mombasa Cement Facility" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-accent text-accent-foreground rounded-2xl p-6 shadow-accent hidden md:block">
              <div className="text-3xl font-bold">20+</div>
              <div className="text-sm">Years of Excellence</div>
            </div>
          </div>

          {/* Content Side */}
          <div className="space-y-6 animate-fade-in">
            <div className="inline-block rounded-full bg-accent/10 px-4 py-2">
              <span className="text-sm font-semibold text-accent">About Us</span>
            </div>
            
            <h2 className="text-3xl md:text-5xl font-bold text-foreground leading-tight">
              Kenya's Leading
              <span className="block text-gradient">Cement Manufacturer</span>
            </h2>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              For over two decades, Mombasa Cement has been the cornerstone of Kenya's construction industry. 
              We combine traditional craftsmanship with modern technology to deliver cement products that exceed 
              international quality standards.
            </p>

            <p className="text-muted-foreground">
              Our commitment to excellence, sustainable practices, and customer satisfaction has made us the 
              preferred choice for builders, contractors, and developers across East Africa.
            </p>

            {/* Features List */}
            <div className="space-y-4 pt-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3 group">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                    <feature.icon className="h-5 w-5 text-accent" />
                  </div>
                  <span className="text-foreground font-medium">{feature.text}</span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="pt-4">
              <a 
                href="tel:+254781553044"
                className="inline-flex items-center gap-2 text-accent font-semibold hover:gap-3 transition-all"
              >
                Contact our team
                <CheckCircle2 className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
