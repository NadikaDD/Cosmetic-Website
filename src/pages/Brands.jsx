import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { MOCK_BRANDS, MOCK_PRODUCTS } from '@/lib/mockData';

export default function Brands() {
  return (
    <div className="max-w-ultra mx-auto px-6 lg:px-12 py-10 lg:py-16">
      <div className="text-center mb-14">
        <p className="text-brand-primary font-sans text-xs tracking-[0.3em] uppercase mb-3">Our Partners</p>
        <h1 className="font-serif text-3xl lg:text-5xl text-brand-dark">The Houses</h1>
        <p className="font-sans text-sm text-brand-muted mt-4 max-w-lg mx-auto leading-relaxed">
          We collaborate with the world's finest artisan houses, each selected for their uncompromising commitment to craft.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_BRANDS.map(brand => {
          const productCount = MOCK_PRODUCTS.filter(p => p.brand_id === brand.id).length;
          return (
            <Link
              key={brand.id}
              to={`/shop?brand=${brand.slug}`}
              className="group ghost-stroke rounded-sm p-10 text-center hover-expand transition-all"
            >
              <div className="w-16 h-16 bg-brand-accent rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="font-serif text-xl text-brand-primary">{brand.name[0]}</span>
              </div>
              <h3 className="font-serif text-xl text-brand-dark mb-2">{brand.name}</h3>
              <p className="text-xs font-sans text-brand-muted mb-4">{productCount} {productCount === 1 ? 'piece' : 'pieces'}</p>
              <span className="inline-flex items-center gap-2 text-xs font-sans font-medium text-brand-primary tracking-wider uppercase opacity-0 group-hover:opacity-100 transition-all">
                View Collection <ArrowRight size={12} />
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}