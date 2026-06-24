import React, { useState, useMemo } from 'react';
import { Search as SearchIcon, X } from 'lucide-react';
import ProductCard from '@/components/shared/ProductCard';
import { MOCK_PRODUCTS } from '@/lib/mockData';

export default function Search() {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return MOCK_PRODUCTS.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.material?.toLowerCase().includes(q) ||
      p.tags?.some(t => t.toLowerCase().includes(q))
    );
  }, [query]);

  const highlightMatch = (text) => {
    if (!query.trim()) return text;
    const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    const parts = text.split(regex);
    return parts.map((part, i) =>
      regex.test(part) ? <mark key={i} className="bg-brand-accent text-brand-dark px-0.5 rounded">{part}</mark> : part
    );
  };

  return (
    <div className="max-w-ultra mx-auto px-6 lg:px-12 py-10 lg:py-16">
      <div className="max-w-2xl mx-auto mb-12">
        <div className="relative">
          <SearchIcon size={20} className="absolute left-5 top-1/2 -translate-y-1/2 text-brand-muted" />
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search for silk, leather, gold..."
            className="w-full pl-14 pr-12 py-4 bg-transparent ghost-stroke rounded-sm font-sans text-base text-brand-dark placeholder:text-brand-muted/50 focus:outline-none focus:border-brand-primary transition-colors"
            autoFocus
          />
          {query && (
            <button onClick={() => setQuery('')} className="absolute right-5 top-1/2 -translate-y-1/2 text-brand-muted hover:text-brand-dark" aria-label="Clear">
              <X size={16} />
            </button>
          )}
        </div>
      </div>

      {query.trim() && (
        <div>
          <p className="text-sm font-sans text-brand-muted mb-8">
            {results.length} {results.length === 1 ? 'result' : 'results'} for "{query}"
          </p>

          {results.length === 0 ? (
            <div className="text-center py-20">
              <p className="font-serif text-xl text-brand-dark mb-2">No results found</p>
              <p className="text-sm font-sans text-brand-muted">Try searching for something else</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {results.map((product, i) => (
                <div key={product.id}>
                  <ProductCard product={{ ...product, name: product.name }} index={MOCK_PRODUCTS.indexOf(product)} />
                  {query.trim() && (
                    <p className="mt-2 text-xs font-sans text-brand-muted line-clamp-2">
                      {highlightMatch(product.short_description || product.description.slice(0, 100))}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {!query.trim() && (
        <div className="text-center py-16">
          <p className="font-serif text-2xl text-brand-dark mb-3">What are you looking for?</p>
          <p className="text-sm font-sans text-brand-muted mb-8">Try searching by product name, material, or style</p>
          <div className="flex flex-wrap justify-center gap-3">
            {['Silk', 'Leather', 'Gold', 'Cashmere', 'Ceramic', 'Linen'].map(tag => (
              <button
                key={tag}
                onClick={() => setQuery(tag)}
                className="px-4 py-2 ghost-stroke rounded-full text-xs font-sans text-brand-dark hover:bg-brand-accent hover:border-brand-primary transition-all"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}