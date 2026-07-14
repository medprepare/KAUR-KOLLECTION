import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, Truck, Shield, Gift, Sparkles } from "lucide-react";
import { useProducts } from "@/lib/product-context";
import { ProductCard } from "@/components/product-card";

import heroImage from '@assets/hero-women-indian-fashion-v2.png';
import heroCurated from '@assets/hero-curated-flatlay.png';
import categoryHomeware from '@assets/category-homeware.png';
import categoryAccessories from '@assets/category-accessories.png';
import categoryClothing from '@assets/category-clothing.png';
import categoryGifts from '@assets/category-gifts.png';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" }
  })
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } }
};

export default function Home() {
  const { products } = useProducts();
  const featuredProducts = products.filter(p => p.isFeatured).slice(0, 4);
  const newArrivals = products.filter(p => p.isNew).slice(0, 4);
  const displayProducts = featuredProducts.length > 0 ? featuredProducts : products.slice(0, 4);

  const categories = [
    { title: "Clothing", subtitle: "Curated Fashion", image: categoryClothing, slug: "all" },
    { title: "Homeware", subtitle: "Refined Living", image: categoryHomeware, slug: "all" },
    { title: "Accessories", subtitle: "Statement Pieces", image: categoryAccessories, slug: "all" },
    { title: "Gifts", subtitle: "Thoughtful Luxuries", image: categoryGifts, slug: "all" },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section - Full Viewport */}
      <section className="relative h-[90vh] min-h-[600px] w-full">
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent z-10" />
        <img 
          src={heroImage} 
          alt="Kaur Kollection - Curated Living" 
          className="absolute inset-0 w-full h-full object-cover"
          data-testid="img-hero"
        />
        <div className="relative z-20 container mx-auto h-full flex flex-col justify-center px-4 md:px-8">
          <div className="max-w-2xl">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="inline-block text-xs font-medium tracking-[0.4em] uppercase mb-6 text-secondary border border-secondary/40 px-4 py-1.5"
              data-testid="text-hero-label"
            >
              New Season Collection
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.7 }}
              className="font-serif text-4xl md:text-6xl lg:text-7xl font-light text-white mb-6 leading-[1.1] tracking-wide"
              data-testid="text-hero-title"
            >
              Where Style<br/>
              Meets <span className="italic text-secondary">Luxury</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="text-base md:text-lg mb-10 max-w-md text-white/75 font-light leading-relaxed"
              data-testid="text-hero-subtitle"
            >
              Thoughtfully curated clothing, homeware & lifestyle pieces
              for the modern home. Handpicked with care.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.5 }}
              className="flex flex-wrap gap-4"
            >
              <Link href="/category/all">
                <Button 
                  size="lg" 
                  className="bg-secondary text-secondary-foreground hover:bg-secondary/90 rounded-none px-10 h-13 text-sm tracking-[0.15em] uppercase font-medium group"
                  data-testid="button-shop-collection"
                >
                  Shop Collection
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/category/all">
                <Button 
                  size="lg" 
                  variant="outline"
                  className="border-white/40 text-white hover:bg-white/10 rounded-none px-10 h-13 text-sm tracking-[0.15em] uppercase font-medium"
                  data-testid="button-explore"
                >
                  Explore All
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
        >
          <motion.div 
            animate={{ y: [0, 8, 0] }} 
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-[1px] h-12 bg-gradient-to-b from-white/60 to-transparent"
          />
        </motion.div>
      </section>

      {/* Trust Bar */}
      <section className="bg-primary text-primary-foreground py-5">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {[
              { icon: Truck, text: "Free Shipping Over $150" },
              { icon: Shield, text: "Authentic & Handpicked" },
              { icon: Gift, text: "Gift Wrapping Available" },
              { icon: Sparkles, text: "Premium Quality" },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-center gap-2 text-xs md:text-sm tracking-wide">
                <item.icon className="h-4 w-4 text-secondary flex-shrink-0" />
                <span className="font-medium">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Category Grid */}
      <section className="py-20 md:py-28 container mx-auto px-4">
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-14"
        >
          <motion.span variants={fadeUp} custom={0} className="text-xs tracking-[0.4em] uppercase text-secondary font-medium">
            Explore
          </motion.span>
          <motion.h2 variants={fadeUp} custom={1} className="font-serif text-3xl md:text-5xl font-light text-primary mt-3 mb-4">
            Shop by Category
          </motion.h2>
          <motion.div variants={fadeUp} custom={2} className="w-16 h-[1px] bg-secondary mx-auto" />
        </motion.div>

        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-50px" }}
          variants={stagger}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6"
        >
          {categories.map((cat, i) => (
            <motion.div key={cat.title} variants={fadeUp} custom={i}>
              <Link href={`/category/${cat.slug}`} data-testid={`link-category-${cat.title.toLowerCase()}`}>
                <div className="group relative overflow-hidden cursor-pointer aspect-[3/4]">
                  <img 
                    src={cat.image} 
                    alt={cat.title} 
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
                    <p className="text-[10px] md:text-xs tracking-[0.3em] uppercase text-white/60 mb-1">{cat.subtitle}</p>
                    <h3 className="font-serif text-xl md:text-2xl text-white font-light">{cat.title}</h3>
                    <div className="mt-3 flex items-center gap-1 text-secondary text-xs font-medium tracking-wider uppercase opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                      Shop Now <ArrowRight className="h-3 w-3" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Featured Products */}
      {displayProducts.length > 0 && (
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="container mx-auto px-4">
            <motion.div 
              initial="hidden" 
              whileInView="visible" 
              viewport={{ once: true, margin: "-100px" }}
              className="flex flex-col md:flex-row md:items-end md:justify-between mb-12"
            >
              <div>
                <motion.span variants={fadeUp} custom={0} className="text-xs tracking-[0.4em] uppercase text-secondary font-medium">
                  Handpicked for You
                </motion.span>
                <motion.h2 variants={fadeUp} custom={1} className="font-serif text-3xl md:text-5xl font-light text-primary mt-3">
                  Featured Pieces
                </motion.h2>
              </div>
              <motion.div variants={fadeUp} custom={2}>
                <Link href="/category/all">
                  <Button 
                    variant="outline" 
                    className="border-primary text-primary hover:bg-primary hover:text-white rounded-none px-8 tracking-[0.1em] uppercase text-xs mt-4 md:mt-0"
                    data-testid="button-view-all-featured"
                  >
                    View All <ArrowRight className="ml-2 h-3 w-3" />
                  </Button>
                </Link>
              </motion.div>
            </motion.div>

            <motion.div 
              initial="hidden" 
              whileInView="visible" 
              viewport={{ once: true, margin: "-50px" }}
              variants={stagger}
              className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6"
            >
              {displayProducts.map((product, i) => (
                <motion.div key={product.id} variants={fadeUp} custom={i}>
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      )}

      {/* Editorial / Lifestyle Banner */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-0 overflow-hidden">
            <div className="relative aspect-[4/3] md:aspect-auto">
              <img 
                src={heroCurated} 
                alt="Curated Collection" 
                className="absolute inset-0 w-full h-full object-cover"
                data-testid="img-editorial"
              />
            </div>
            <motion.div 
              initial="hidden" 
              whileInView="visible" 
              viewport={{ once: true }}
              className="bg-primary text-primary-foreground p-10 md:p-16 flex flex-col justify-center"
            >
              <motion.span variants={fadeUp} custom={0} className="text-xs tracking-[0.4em] uppercase text-secondary font-medium mb-4">
                Our Philosophy
              </motion.span>
              <motion.h2 variants={fadeUp} custom={1} className="font-serif text-3xl md:text-4xl lg:text-5xl font-light mb-6 leading-tight">
                Curated with<br/>Intention
              </motion.h2>
              <motion.div variants={fadeUp} custom={2} className="w-12 h-[1px] bg-secondary mb-6" />
              <motion.p variants={fadeUp} custom={3} className="text-primary-foreground/70 leading-relaxed mb-8 max-w-md">
                Every piece in our collection tells a story. From artisan homeware to
                timeless fashion, we source only what we truly love — pieces that bring
                warmth, character, and quiet luxury to your everyday life.
              </motion.p>
              <motion.div variants={fadeUp} custom={4}>
                <Link href="/category/all">
                  <Button 
                    variant="outline" 
                    className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground rounded-none px-8 tracking-[0.1em] uppercase text-sm w-fit"
                    data-testid="button-discover"
                  >
                    Discover More
                  </Button>
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      {newArrivals.length > 0 && (
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="container mx-auto px-4">
            <motion.div 
              initial="hidden" 
              whileInView="visible" 
              viewport={{ once: true, margin: "-100px" }}
              className="flex flex-col md:flex-row md:items-end md:justify-between mb-12"
            >
              <div>
                <motion.span variants={fadeUp} custom={0} className="text-xs tracking-[0.4em] uppercase text-secondary font-medium">
                  Just Arrived
                </motion.span>
                <motion.h2 variants={fadeUp} custom={1} className="font-serif text-3xl md:text-5xl font-light text-primary mt-3">
                  New In
                </motion.h2>
              </div>
              <motion.div variants={fadeUp} custom={2}>
                <Link href="/category/all">
                  <Button 
                    variant="outline" 
                    className="border-primary text-primary hover:bg-primary hover:text-white rounded-none px-8 tracking-[0.1em] uppercase text-xs mt-4 md:mt-0"
                    data-testid="button-view-all-new"
                  >
                    View All <ArrowRight className="ml-2 h-3 w-3" />
                  </Button>
                </Link>
              </motion.div>
            </motion.div>

            <motion.div 
              initial="hidden" 
              whileInView="visible" 
              viewport={{ once: true, margin: "-50px" }}
              variants={stagger}
              className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6"
            >
              {newArrivals.map((product, i) => (
                <motion.div key={product.id} variants={fadeUp} custom={i}>
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      )}

      {/* Newsletter / CTA */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-center"
          >
            <motion.span variants={fadeUp} custom={0} className="text-xs tracking-[0.4em] uppercase text-secondary font-medium">
              Stay Connected
            </motion.span>
            <motion.h2 variants={fadeUp} custom={1} className="font-serif text-3xl md:text-4xl font-light text-primary mt-3 mb-4">
              Join the Kaur Kollection World
            </motion.h2>
            <motion.p variants={fadeUp} custom={2} className="text-muted-foreground mb-8 max-w-md mx-auto">
              Be the first to discover new arrivals, exclusive offers, and
              curated inspiration for your home and wardrobe.
            </motion.p>
            <motion.div variants={fadeUp} custom={3} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="flex-1 px-5 py-3 border border-border bg-background text-sm tracking-wide focus:outline-none focus:ring-1 focus:ring-primary"
                data-testid="input-newsletter-email"
              />
              <Button 
                className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-none px-8 py-3 text-sm tracking-[0.1em] uppercase font-medium"
                data-testid="button-newsletter-subscribe"
              >
                Subscribe
              </Button>
            </motion.div>
            <motion.p variants={fadeUp} custom={4} className="text-[11px] text-muted-foreground/60 mt-4">
              No spam, ever. Unsubscribe anytime.
            </motion.p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
