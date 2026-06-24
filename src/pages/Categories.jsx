import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { MOCK_CATEGORIES } from '@/lib/mockData';
import { CATEGORY_IMAGES } from '@/lib/images';

export default function Categories() {
  return (
    <div className="max-w-ultra mx-auto px-6 lg:px-12 py-10 lg:py-16">
      <div className="text-center mb-14">
        <p className="text-brand-primary font-sans text-xs tracking-[0.3em] uppercase mb-3">Browse by</p>
        <h1 className="font-serif text-3xl lg:text-5xl text-brand-dark">Categories</h1>
      </div>

      <div className="space-y-6">
        {MOCK_CATEGORIES.map((cat, i) => (
          <Link
            key={cat.id}
            to={`/shop?category=${cat.slug}`}
            className="group flex flex-col lg:flex-row items-stretch ghost-stroke rounded-sm overflow-hidden hover-expand"
          >
            <div className={`lg:w-1/3 aspect-video lg:aspect-auto overflow-hidden ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
              <img
                src={CATEGORY_IMAGES[cat.slug]}
                alt={cat.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="flex-1 flex items-center p-8 lg:p-14">
              <div>
                <p className="text-brand-primary font-sans text-xs tracking-[0.3em] uppercase mb-3">Collection</p>
                <h2 className="font-serif text-2xl lg:text-3xl text-brand-dark mb-3">{cat.name}</h2>
                <p className="font-sans text-sm text-brand-muted leading-relaxed mb-6 max-w-md">{cat.description}</p>
                <span className="inline-flex items-center gap-2 text-xs font-sans font-medium text-brand-dark tracking-wider uppercase group-hover:text-brand-primary group-hover:gap-4 transition-all">
                  Explore <ArrowRight size={14} />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}