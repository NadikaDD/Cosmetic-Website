import React, { useState, useMemo } from 'react';
import { SlidersHorizontal, Grid3X3, List, X, ChevronDown } from 'lucide-react';
import ProductCard from '@/components/shared/ProductCard';
import StarRating from '@/components/shared/StarRating';
import { useCurrency } from '@/lib/CurrencyContext';
import { MOCK_PRODUCTS, MOCK_CATEGORIES, MOCK_BRANDS } from '@/lib/mockData';

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'popular', label: 'Most Popular' },
  { value: 'rating', label: 'Top Rated' },
];

export default function Shop() {
  const { currency } = useCurrency();
  const [view, setView] = useState('grid');
  const [sortBy, setSortBy] = useState('newest');
  const [filterOpen, setFilterOpen] = useState(false);
  const [filters, setFilters] = useState({
    category: '', brand: '', minPrice: '', maxPrice: '', minRating: 0,
  });

  const filtered = useMemo(() => {
    let products = [...MOCK_PRODUCTS];
    if (filters.category) products = products.filter(p => p.category_id === filters.category);
    if (filters.brand) products = products.filter(p => p.brand_id === filters.brand);
    if (filters.minPrice) {
      const min = parseFloat(filters.minPrice);
      products = products.filter(p => (currency === 'USD' ? (p.sale_price_usd || p.base_price_usd) : (p.sale_price_lkr || p.base_price_lkr)) >= min);
    }
    if (filters.maxPrice) {
      const max = parseFloat(filters.maxPrice);
      products = products.filter(p => (currency === 'USD' ? (p.sale_price_usd || p.base_price_usd) : (p.sale_price_lkr || p.base_price_lkr)) <= max);
    }
    if (filters.minRating) products = products.filter(p => p.avg_rating >= filters.minRating);

    switch (sortBy) {
      case 'price-asc': products.sort((a, b) => (a.sale_price_usd || a.base_price_usd) - (b.sale_price_usd || b.base_price_usd)); break;
      case 'price-desc': products.sort((a, b) => (b.sale_price_usd || b.base_price_usd) - (a.sale_price_usd || a.base_price_usd)); break;
      case 'popular': products.sort((a, b) => b.review_count - a.review_count); break;
      case 'rating': products.sort((a, b) => b.avg_rating - a.avg_rating); break;
      default: break;
    }
    return products;
  }, [filters, sortBy, currency]);

  const clearFilters = () => setFilters({ category: '', brand: '', minPrice: '', maxPrice: '', minRating: 0 });
  const hasFilters = Object.values(filters).some(v => v && v !== 0);

  return (
    <div className="max-w-ultra mx-auto px-6 lg:px-12 py-10 lg:py-16">
      {/* Header */}
      <div className="text-center mb-12">
        <p className="text-brand-primary font-sans text-xs tracking-[0.3em] uppercase mb-3">Discover</p>
        <h1 className="font-serif text-3xl lg:text-5xl text-brand-dark">The Collection</h1>
      </div>

      <div className="flex gap-8">
        {/* Sidebar filters - desktop */}
        <aside className="hidden lg:block w-64 flex-shrink-0">
          <div className="sticky top-28 space-y-8">
            <div className="flex items-center justify-between">
              <h3 className="font-sans text-xs font-semibold tracking-[0.15em] uppercase text-brand-dark">Filters</h3>
              {hasFilters && (
                <button onClick={clearFilters} className="text-xs font-sans text-brand-primary hover:underline">Clear All</button>
              )}
            </div>

            {/* Category */}
            <div>
              <p className="font-sans text-xs font-medium text-brand-muted uppercase tracking-wider mb-3">Category</p>
              <div className="space-y-2">
                {MOCK_CATEGORIES.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setFilters(f => ({ ...f, category: f.category === cat.id ? '' : cat.id }))}
                    className={`block w-full text-left text-sm font-sans py-1.5 transition-colors ${
                      filters.category === cat.id ? 'text-brand-primary font-medium' : 'text-brand-dark/70 hover:text-brand-dark'
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Brand */}
            <div>
              <p className="font-sans text-xs font-medium text-brand-muted uppercase tracking-wider mb-3">Brand</p>
              <div className="space-y-2">
                {MOCK_BRANDS.map(brand => (
                  <button
                    key={brand.id}
                    onClick={() => setFilters(f => ({ ...f, brand: f.brand === brand.id ? '' : brand.id }))}
                    className={`block w-full text-left text-sm font-sans py-1.5 transition-colors ${
                      filters.brand === brand.id ? 'text-brand-primary font-medium' : 'text-brand-dark/70 hover:text-brand-dark'
                    }`}
                  >
                    {brand.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Price */}
            <div>
              <p className="font-sans text-xs font-medium text-brand-muted uppercase tracking-wider mb-3">Price Range ({currency})</p>
              <div className="flex gap-2">
                <input
                  type="number"
                  placeholder="Min"
                  value={filters.minPrice}
                  onChange={e => setFilters(f => ({ ...f, minPrice: e.target.value }))}
                  className="w-full px-3 py-2 bg-transparent ghost-stroke rounded-sm text-xs font-sans focus:outline-none focus:border-brand-primary"
                />
                <input
                  type="number"
                  placeholder="Max"
                  value={filters.maxPrice}
                  onChange={e => setFilters(f => ({ ...f, maxPrice: e.target.value }))}
                  className="w-full px-3 py-2 bg-transparent ghost-stroke rounded-sm text-xs font-sans focus:outline-none focus:border-brand-primary"
                />
              </div>
            </div>

            {/* Rating */}
            <div>
              <p className="font-sans text-xs font-medium text-brand-muted uppercase tracking-wider mb-3">Minimum Rating</p>
              <StarRating rating={filters.minRating} interactive onChange={r => setFilters(f => ({ ...f, minRating: f.minRating === r ? 0 : r }))} />
            </div>
          </div>
        </aside>

        {/* Main content */}
        <div className="flex-1">
          {/* Toolbar */}
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-brand-muted/10">
            <p className="text-sm font-sans text-brand-muted">
              {filtered.length} {filtered.length === 1 ? 'piece' : 'pieces'}
            </p>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setFilterOpen(true)}
                className="lg:hidden flex items-center gap-2 text-xs font-sans font-medium text-brand-dark ghost-stroke px-3 py-2 rounded-sm"
              >
                <SlidersHorizontal size={14} /> Filters
              </button>
              <select
                value={sortBy}
                onChange={e => setSortBy(e.target.value)}
                className="bg-transparent ghost-stroke px-3 py-2 rounded-sm text-xs font-sans text-brand-dark focus:outline-none focus:border-brand-primary cursor-pointer"
              >
                {SORT_OPTIONS.map(opt => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
              <div className="hidden sm:flex items-center gap-1 ghost-stroke rounded-sm p-0.5">
                <button
                  onClick={() => setView('grid')}
                  className={`p-1.5 rounded-sm transition-colors ${view === 'grid' ? 'bg-brand-accent' : ''}`}
                  aria-label="Grid view"
                >
                  <Grid3X3 size={14} className="text-brand-dark" />
                </button>
                <button
                  onClick={() => setView('list')}
                  className={`p-1.5 rounded-sm transition-colors ${view === 'list' ? 'bg-brand-accent' : ''}`}
                  aria-label="List view"
                >
                  <List size={14} className="text-brand-dark" />
                </button>
              </div>
            </div>
          </div>

          {/* Product grid */}
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="font-serif text-xl text-brand-dark mb-2">No pieces found</p>
              <p className="text-sm font-sans text-brand-muted mb-4">Try adjusting your filters</p>
              <button onClick={clearFilters} className="text-sm font-sans text-brand-primary hover:underline">Clear Filters</button>
            </div>
          ) : (
            <div className={view === 'grid' ? 'grid grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8' : 'space-y-6'}>
              {filtered.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile filter drawer */}
      {filterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-brand-dark/40" onClick={() => setFilterOpen(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-80 bg-brand-base p-6 overflow-y-auto">
            <div className="flex items-center justify-between mb-8">
              <h3 className="font-sans text-sm font-semibold tracking-wider uppercase text-brand-dark">Filters</h3>
              <button onClick={() => setFilterOpen(false)} aria-label="Close"><X size={20} className="text-brand-dark" /></button>
            </div>
            {/* Same filter content */}
            <div className="space-y-8">
              <div>
                <p className="font-sans text-xs font-medium text-brand-muted uppercase tracking-wider mb-3">Category</p>
                {MOCK_CATEGORIES.map(cat => (
                  <button key={cat.id} onClick={() => setFilters(f => ({ ...f, category: f.category === cat.id ? '' : cat.id }))}
                    className={`block w-full text-left text-sm font-sans py-1.5 ${filters.category === cat.id ? 'text-brand-primary font-medium' : 'text-brand-dark/70'}`}>
                    {cat.name}
                  </button>
                ))}
              </div>
              <div>
                <p className="font-sans text-xs font-medium text-brand-muted uppercase tracking-wider mb-3">Brand</p>
                {MOCK_BRANDS.map(brand => (
                  <button key={brand.id} onClick={() => setFilters(f => ({ ...f, brand: f.brand === brand.id ? '' : brand.id }))}
                    className={`block w-full text-left text-sm font-sans py-1.5 ${filters.brand === brand.id ? 'text-brand-primary font-medium' : 'text-brand-dark/70'}`}>
                    {brand.name}
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-8 pt-4 border-t border-brand-muted/10 flex gap-3">
              <button onClick={clearFilters} className="flex-1 py-2.5 ghost-stroke rounded-sm text-xs font-sans font-medium text-brand-dark">Clear</button>
              <button onClick={() => setFilterOpen(false)} className="flex-1 py-2.5 bg-brand-dark text-white rounded-sm text-xs font-sans font-medium">Apply</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}