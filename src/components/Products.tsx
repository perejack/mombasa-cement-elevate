import { ArrowRight } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { products } from "@/data/products";

const Products = () => {
  return (
    <section id="products" className="py-20 md:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="text-center space-y-4 mb-16 animate-fade-in">
          <div className="inline-block rounded-full bg-accent/10 px-4 py-2">
            <span className="text-sm font-semibold text-accent">Our Products</span>
          </div>
          
          <h2 className="text-3xl md:text-5xl font-bold text-foreground">
            Premium Cement
            <span className="block text-gradient">Product Range</span>
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From residential projects to mega infrastructure, we have the perfect cement solution for your needs.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {products.map((product, index) => (
            <Card 
              key={product.id} 
              className="group overflow-hidden border-border/50 hover:border-accent/50 shadow-elegant hover:shadow-hover transition-all hover:-translate-y-2 animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardHeader className="p-0">
                <div className="aspect-square overflow-hidden bg-secondary">
                  <img 
                    src={product.imageUrl} 
                    alt={product.name}
                    className="w-full h-full object-contain p-8 group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
              </CardHeader>
              
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-bold text-foreground">{product.name}</h3>
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground">From</div>
                    <div className="text-xl font-bold text-accent">KES {product.price}</div>
                  </div>
                </div>
                
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {product.description}
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {product.features.slice(0, 3).map((feature, idx) => (
                    <span 
                      key={idx}
                      className="text-xs bg-secondary text-secondary-foreground px-3 py-1 rounded-full"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </CardContent>
              
              <CardFooter className="p-6 pt-0">
                <Button 
                  asChild 
                  className="w-full gradient-accent text-accent-foreground shadow-accent hover:shadow-hover group/btn"
                >
                  <Link 
                    to={`/product/${product.id}`} 
                    className="flex items-center justify-center"
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  >
                    View Details
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
