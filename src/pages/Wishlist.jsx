import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ArrowRight } from 'lucide-react';
import ProductCard from '@/components/shared/ProductCard';
import { MOCK_PRODUCTS } from '@/lib/mockData';

export default function Wishlist() {
  const wishlistItems = MOCK_PRODUCTS.slice(0, 3);

  return (
    <div className="max-w-ultra mx-auto px-6 lg:px-12 py-10 lg:py-16">
      <div className="text-center mb-12">
        <p className="text-brand-primary font-sans text-xs tracking-[0.3em] uppercase mb-3">Your Favorites</p>
        <h1 className="font-serif text-3xl lg:text-4xl text-brand-dark">Wishlist</h1>
      </div>

      {wishlistItems.length === 0 ? (
        <div className="text-center py-20">
          <Heart size={40} className="mx-auto text-brand-muted/30 mb-4" />
          <p className="font-serif text-xl text-brand-dark mb-2">Your wishlist is empty</p>
          <p className="text-sm font-sans text-brand-muted mb-6">Save your favorite pieces for later</p>
          <Link to="/shop" className="inline-flex items-center gap-2 bg-brand-dark text-white font-sans text-xs tracking-wider uppercase px-8 py-3 rounded-sm hover:bg-brand-primary transition-colors">
            Browse Collection <ArrowRight size={14} />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {wishlistItems.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}