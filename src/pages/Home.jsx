import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ProductCard from '@/components/shared/ProductCard';
import { MOCK_PRODUCTS, MOCK_CATEGORIES } from '@/lib/mockData';
import { HERO_IMAGES, CATEGORY_IMAGES } from '@/lib/images';

const HERO_SLIDES = [
  { title: 'The Art of\nTimeless Elegance', subtitle: 'New Season Collection', cta: 'Explore Collection', link: '/shop' },
  { title: 'Crafted by\nMaster Artisans', subtitle: 'Leather Goods', cta: 'Shop Leather', link: '/categories' },
  { title: 'Brilliance\nRedefined', subtitle: 'Fine Jewelry', cta: 'Discover Pieces', link: '/shop' },
];

function HeroCarousel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent(p => (p + 1) % HERO_SLIDES.length), 6000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setCurrent(p => (p - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const next = () => setCurrent(p => (p + 1) % HERO_SLIDES.length);

  return (
    <section className="relative h-[85vh] lg:h-[92vh] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2 }}
          className="absolute inset-0"
        >
          <img src={HERO_IMAGES[current]} alt="Hero" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/50 via-brand-dark/20 to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-ultra mx-auto px-6 lg:px-12 w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="max-w-xl"
            >
              <p className="text-brand-primary font-sans text-xs tracking-[0.3em] uppercase mb-4">
                {HERO_SLIDES[current].subtitle}
              </p>
              <h2 className="font-serif text-5xl lg:text-7xl text-white font-semibold mb-8 whitespace-pre-line leading-tight">
                {HERO_SLIDES[current].title}
              </h2>
              <Link
                to={HERO_SLIDES[current].link}
                className="inline-flex items-center gap-3 bg-brand-primary/90 hover:bg-brand-primary text-white font-sans text-sm font-medium tracking-wider uppercase px-8 py-4 rounded-sm transition-all duration-300 hover:gap-5"
              >
                {HERO_SLIDES[current].cta}
                <ArrowRight size={16} />
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-3 z-10">
        <button onClick={prev} className="p-2 text-white/60 hover:text-white transition-colors" aria-label="Previous">
          <ChevronLeft size={20} />
        </button>
        <div className="flex gap-2">
          {HERO_SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-0.5 rounded-full transition-all duration-500 ${
                i === current ? 'w-8 bg-brand-primary' : 'w-4 bg-white/30'
              }`}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
        <button onClick={next} className="p-2 text-white/60 hover:text-white transition-colors" aria-label="Next">
          <ChevronRight size={20} />
        </button>
      </div>
    </section>
  );
}

function CategoryGrid() {
  return (
    <section className="max-w-ultra mx-auto px-6 lg:px-12 py-20 lg:py-28">
      <div className="text-center mb-14">
        <p className="text-brand-primary font-sans text-xs tracking-[0.3em] uppercase mb-3">Curated Collections</p>
        <h2 className="font-serif text-3xl lg:text-4xl text-brand-dark">Shop by Category</h2>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
        {MOCK_CATEGORIES.map(cat => (
          <Link
            key={cat.id}
            to={`/shop?category=${cat.slug}`}
            className="group relative aspect-[4/3] overflow-hidden rounded-sm"
          >
            <img
              src={CATEGORY_IMAGES[cat.slug]}
              alt={cat.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-brand-dark/30 group-hover:bg-brand-dark/40 transition-all duration-500" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
              <h3 className="font-serif text-xl lg:text-2xl text-white mb-2">{cat.name}</h3>
              <p className="text-white/70 text-xs font-sans tracking-wide opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                {cat.description}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function FeaturedProducts() {
  const featured = MOCK_PRODUCTS.filter(p => p.is_featured).slice(0, 4);

  return (
    <section className="max-w-ultra mx-auto px-6 lg:px-12 py-16 lg:py-24">
      <div className="flex items-end justify-between mb-12">
        <div>
          <p className="text-brand-primary font-sans text-xs tracking-[0.3em] uppercase mb-3">Handpicked for You</p>
          <h2 className="font-serif text-3xl lg:text-4xl text-brand-dark">Featured Pieces</h2>
        </div>
        <Link to="/shop" className="hidden md:flex items-center gap-2 text-sm font-sans font-medium text-brand-dark hover:text-brand-primary transition-colors tracking-wide">
          View All
          <ArrowRight size={14} />
        </Link>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
        {featured.map((product, i) => (
          <ProductCard key={product.id} product={product} index={i} />
        ))}
      </div>
      <div className="mt-10 text-center md:hidden">
        <Link to="/shop" className="inline-flex items-center gap-2 text-sm font-sans font-medium text-brand-dark hover:text-brand-primary transition-colors">
          View All Products <ArrowRight size={14} />
        </Link>
      </div>
    </section>
  );
}

function PromoSection() {
  return (
    <section className="bg-brand-dark">
      <div className="max-w-ultra mx-auto px-6 lg:px-12 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-brand-primary font-sans text-xs tracking-[0.3em] uppercase mb-4">The Artisan's Promise</p>
            <h2 className="font-serif text-3xl lg:text-5xl text-white mb-6 leading-tight">
              Every Detail,<br />Intentionally Crafted
            </h2>
            <p className="text-white/60 font-sans text-base leading-relaxed mb-8 max-w-md">
              We partner with artisans across the globe who share our commitment to exceptional quality. Each piece undergoes rigorous quality assessment before earning the Aurélia mark.
            </p>
            <Link
              to="/about"
              className="inline-flex items-center gap-3 border border-brand-primary text-brand-primary font-sans text-sm font-medium tracking-wider uppercase px-8 py-3 rounded-sm hover:bg-brand-primary hover:text-white transition-all duration-300"
            >
              Our Story <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="glass-rose rounded-sm p-8 text-center">
              <p className="font-serif text-3xl text-white mb-2">150+</p>
              <p className="font-sans text-xs text-white/60 tracking-wider uppercase">Artisan Partners</p>
            </div>
            <div className="glass-rose rounded-sm p-8 text-center mt-8">
              <p className="font-serif text-3xl text-white mb-2">12</p>
              <p className="font-sans text-xs text-white/60 tracking-wider uppercase">Countries</p>
            </div>
            <div className="glass-rose rounded-sm p-8 text-center">
              <p className="font-serif text-3xl text-white mb-2">98%</p>
              <p className="font-sans text-xs text-white/60 tracking-wider uppercase">Satisfaction</p>
            </div>
            <div className="glass-rose rounded-sm p-8 text-center mt-8">
              <p className="font-serif text-3xl text-white mb-2">5yr</p>
              <p className="font-sans text-xs text-white/60 tracking-wider uppercase">Warranty</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) { setSubmitted(true); setEmail(''); }
  };

  return (
    <section className="max-w-ultra mx-auto px-6 lg:px-12 py-20 lg:py-28">
      <div className="max-w-2xl mx-auto text-center">
        <p className="text-brand-primary font-sans text-xs tracking-[0.3em] uppercase mb-3">Stay Connected</p>
        <h2 className="font-serif text-3xl lg:text-4xl text-brand-dark mb-4">Join the Inner Circle</h2>
        <p className="text-brand-muted font-sans text-sm mb-8 leading-relaxed">
          Be the first to discover new arrivals, exclusive offers, and stories from our artisan partners.
        </p>
        {submitted ? (
          <p className="text-brand-primary font-sans text-sm font-medium">Welcome to the circle. We'll be in touch.</p>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="flex-1 px-5 py-3 bg-transparent ghost-stroke rounded-sm font-sans text-sm text-brand-dark placeholder:text-brand-muted/50 focus:outline-none focus:border-brand-primary transition-colors"
              required
            />
            <button
              type="submit"
              className="px-8 py-3 bg-brand-dark text-white font-sans text-xs tracking-wider uppercase rounded-sm hover:bg-brand-primary transition-colors duration-300"
            >
              Subscribe
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div>
      <HeroCarousel />
      <CategoryGrid />
      <FeaturedProducts />
      <PromoSection />
      <NewsletterSection />
    </div>
  );
}