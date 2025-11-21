import { useParams, Link } from "react-router-dom";
import { ArrowLeft, CheckCircle2, Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { products } from "@/data/products";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <h1 className="text-2xl font-bold">Product not found</h1>
          <Button asChild>
            <Link to="/">Return Home</Link>
          </Button>
        </div>
      </div>
    );
  }

  const handleWhatsAppOrder = () => {
    const phoneNumber = "254781553044";
    const message = encodeURIComponent(
      `Hello! I would like to order ${product.name} cement. Price: KES ${product.price}/bag. Please provide more information.`
    );
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
  };

  const handleCallOrder = () => {
    window.location.href = "tel:+254781553044";
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Breadcrumb */}
        <div className="bg-secondary/30 py-6 border-b border-border/50">
          <div className="container px-4 md:px-6">
            <Link 
              to="/" 
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Products
            </Link>
          </div>
        </div>

        {/* Product Details */}
        <section className="py-12 md:py-20">
          <div className="container px-4 md:px-6">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Image */}
              <div className="animate-fade-in">
                <Card className="overflow-hidden border-border/50 shadow-elegant">
                  <CardContent className="p-0">
                    <div className="aspect-square bg-secondary flex items-center justify-center">
                      <img 
                        src={product.imageUrl} 
                        alt={product.name}
                        className="w-full h-full object-contain p-12"
                      />
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Details */}
              <div className="space-y-8 animate-slide-up">
                <div className="space-y-4">
                  <div className="inline-block rounded-full bg-accent/10 px-4 py-2">
                    <span className="text-sm font-semibold text-accent">Premium Cement</span>
                  </div>
                  
                  <h1 className="text-4xl md:text-5xl font-bold text-foreground">
                    {product.name}
                  </h1>
                  
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold text-accent">KES {product.price}</span>
                    <span className="text-muted-foreground">/ 50kg bag</span>
                  </div>
                  
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    {product.description}
                  </p>
                </div>

                {/* Features */}
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-foreground">Key Features</h3>
                  <div className="grid gap-3">
                    {product.features.map((feature, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Uses */}
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-foreground">Recommended Uses</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {product.uses}
                  </p>
                </div>

                {/* Order Buttons */}
                <div className="space-y-4 pt-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Button 
                      size="lg"
                      onClick={handleWhatsAppOrder}
                      className="gradient-accent text-accent-foreground shadow-accent hover:shadow-hover transition-all hover:scale-105 group"
                    >
                      <MessageCircle className="mr-2 h-5 w-5" />
                      Order via WhatsApp
                    </Button>
                    
                    <Button 
                      size="lg"
                      variant="outline"
                      onClick={handleCallOrder}
                      className="border-accent/50 text-accent hover:bg-accent/10 group"
                    >
                      <Phone className="mr-2 h-5 w-5" />
                      Call +254 781 553044
                    </Button>
                  </div>
                  
                  <p className="text-sm text-muted-foreground text-center">
                    Our team is ready to assist you with bulk orders and delivery arrangements.
                  </p>
                </div>

                {/* Additional Info */}
                <Card className="bg-secondary/50 border-border/50">
                  <CardContent className="p-6 space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Packaging</span>
                      <span className="font-medium text-foreground">50kg bags</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Delivery</span>
                      <span className="font-medium text-foreground">Available nationwide</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Quality Standard</span>
                      <span className="font-medium text-foreground">ISO Certified</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Related Products */}
        <section className="py-12 bg-secondary/30">
          <div className="container px-4 md:px-6">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8">
              Other Products You May Like
            </h2>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {products
                .filter(p => p.id !== product.id)
                .slice(0, 4)
                .map((relatedProduct) => (
                  <Card 
                    key={relatedProduct.id}
                    className="group overflow-hidden border-border/50 hover:border-accent/50 shadow-elegant hover:shadow-hover transition-all hover:-translate-y-2"
                  >
                    <CardContent className="p-4 space-y-4">
                      <div className="aspect-square bg-secondary rounded-lg overflow-hidden">
                        <img 
                          src={relatedProduct.imageUrl} 
                          alt={relatedProduct.name}
                          className="w-full h-full object-contain p-4 group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <h3 className="font-bold text-foreground">{relatedProduct.name}</h3>
                        <div className="text-lg font-bold text-accent">KES {relatedProduct.price}</div>
                      </div>
                      
                      <Button 
                        asChild 
                        variant="outline"
                        className="w-full border-accent/50 text-accent hover:bg-accent/10"
                      >
                        <Link to={`/product/${relatedProduct.id}`}>
                          View Details
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default ProductDetail;
