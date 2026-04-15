import { Link } from "react-router-dom";
import { Leaf, Activity, Shield, Sun, Award, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import heroTea from "@/assets/hero-tea.jpg";

const benefits = [
  { icon: Activity, title: "Wellness & Vitality", desc: "Polyphenols in tea promote cardiovascular health and help maintain healthy cholesterol levels." },
  { icon: Shield, title: "Rich in Antioxidants", desc: "Catechins and flavonoids fight free radicals, protecting cells from damage." },
  { icon: Sun, title: "Boosts Energy", desc: "Natural caffeine combined with L-theanine provides calm, sustained energy." },
  { icon: Leaf, title: "Aids Digestion", desc: "Tea promotes healthy gut bacteria and soothes the digestive system." },
  { icon: Award, title: "Premium Quality", desc: "Sourced directly from India's finest estates with strict quality controls." },
  { icon: Globe, title: "Export Grade", desc: "Meets international standards — FSSAI certified and export-ready packaging." },
];

const Index = () => {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroTea} alt="Premium Indian tea" width={1920} height={1080} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-primary/70" />
        </div>
        <div className="relative container mx-auto px-4">
          <div className="max-w-2xl animate-fade-in-up">
            <span className="text-secondary font-medium text-sm tracking-widest uppercase">
              A Day Starter Product
            </span>
            <h1 className="font-serif text-4xl md:text-7xl font-bold text-primary-foreground mt-4 leading-tight">
              Premium Indian Tea, <span className="text-gradient-gold">Globally Delivered</span>
            </h1>
            <p className="text-primary-foreground/80 text-base md:text-lg mt-4 md:mt-6 leading-relaxed max-w-lg">
              Season King Enterprise brings you the finest teas from Darjeeling, Assam, and Nilgiri — handpicked, expertly processed, and delivered worldwide.
            </p>
            <div className="flex gap-4 mt-8">
              <Button asChild size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold px-8">
                <Link to="/shop">Shop Now</Link>
              </Button>
              <Button asChild size="lg" className="bg-primary-foreground/5 backdrop-blur-sm border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary font-semibold px-8 transition-all duration-300">
                <a href="#benefits">Learn More</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section id="benefits" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-secondary font-medium text-sm tracking-widest uppercase">Why Choose Tea</span>
            <h2 className="font-serif text-4xl font-bold text-foreground mt-3">
              The Health Benefits of Premium Tea
            </h2>
            <p className="text-muted-foreground mt-4">
              For centuries, tea has been revered not just for its taste but for its remarkable health properties.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((b) => (
              <div key={b.title} className="bg-card rounded-lg p-6 shadow-card hover:shadow-card-hover transition-shadow">
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center mb-4">
                  <b.icon className="text-secondary" size={24} />
                </div>
                <h3 className="font-serif text-lg font-bold text-card-foreground">{b.title}</h3>
                <p className="text-sm text-muted-foreground mt-2">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Teas */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-secondary font-medium text-sm tracking-widest uppercase">Our Collection</span>
            <h2 className="font-serif text-4xl font-bold text-foreground mt-3">
              Explore Our Finest Teas
            </h2>
            <p className="text-muted-foreground mt-4">
              From bold Assam CTC to delicate Silver Needle, we offer a curated selection of India's best teas for retail and bulk export.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.slice(0, 3).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-10">
            <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 px-10">
              <Link to="/shop">View All Teas</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* About snippet */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <span className="text-secondary font-medium text-sm tracking-widest uppercase">About Us</span>
          <h2 className="font-serif text-4xl font-bold text-foreground mt-3">
            Season King Enterprise
          </h2>
          <p className="text-muted-foreground mt-6 leading-relaxed">
            Established in 2022 in Kolkata, West Bengal, Season King Enterprise is a trusted name in premium Indian tea exports. We source directly from the best tea estates across Darjeeling, Assam, Kangra Valley, and the Nilgiri Hills — ensuring every cup tells a story of quality, tradition, and care.
          </p>
          <p className="text-muted-foreground mt-4 leading-relaxed">
            Whether you're a retailer, café owner, or an individual tea connoisseur, we offer flexible quantities — from small packs to bulk wholesale orders — shipped globally with export-grade packaging.
          </p>
          <Button asChild variant="outline" size="lg" className="mt-8">
            <Link to="/contact">Get in Touch</Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Index;
