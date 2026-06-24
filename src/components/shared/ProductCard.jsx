import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import { useCurrency } from '@/lib/CurrencyContext';
import { useCart } from '@/lib/CartContext';
import { getProductImage } from '@/lib/images';

export default function ProductCard({ product, index = 0 }) {
  const { formatPrice } = useCurrency();
  const { addItem } = useCart();
  const [wishlisted, setWishlisted] = useState(false);

  const image = product.images?.[0] || getProductImage(index);
  const hasDiscount = product.sale_price_usd && product.sale_price_usd < product.base_price_usd;

  return (
    <div className="group relative">
      {/* Image container */}
      <div className="relative aspect-[3/4] overflow-hidden rounded-sm bg-brand-accent/20 mb-4">
        <Link to={`/product/${product.slug}`}>
          <img
            src={image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </Link>

        {/* Hover overlay actions */}
        <div className="absolute inset-0 bg-brand-dark/0 group-hover:bg-brand-dark/10 transition-all duration-500">
          <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
            <button
              onClick={() => addItem(product)}
              className="w-full bg-brand-dark/90 text-white text-xs font-sans font-medium tracking-wider uppercase py-3 rounded-sm hover:bg-brand-primary transition-colors duration-300 flex items-center justify-center gap-2"
            >
              <ShoppingBag size={14} />
              Add to Bag
            </button>
          </div>
        </div>

        {/* Wishlist */}
        <button
          onClick={() => setWishlisted(!wishlisted)}
          className="absolute top-3 right-3 p-2 rounded-full bg-white/80 hover:bg-white transition-all duration-300 opacity-0 group-hover:opacity-100"
          aria-label="Add to wishlist"
        >
          <Heart size={14} className={wishlisted ? 'fill-brand-primary text-brand-primary' : 'text-brand-dark'} />
        </button>

        {/* Sale badge */}
        {hasDiscount && (
          <span className="absolute top-3 left-3 bg-brand-primary text-white text-[10px] font-sans font-semibold tracking-wider uppercase px-2.5 py-1 rounded-sm">
            Sale
          </span>
        )}
      </div>

      {/* Product info */}
      <div className="space-y-1.5">
        <Link to={`/product/${product.slug}`}>
          <h3 className="font-sans text-sm font-medium text-brand-dark group-hover:text-brand-primary transition-colors tracking-wide">
            {product.name}
          </h3>
        </Link>
        <p className="text-xs font-sans text-brand-muted">{product.short_description || product.material}</p>
        <div className="flex items-center gap-2">
          <span className={`text-sm font-sans font-semibold shimmer ${hasDiscount ? 'text-brand-primary' : 'text-brand-dark'}`}>
            {formatPrice(product.sale_price_usd || product.base_price_usd, product.sale_price_lkr || product.base_price_lkr)}
          </span>
          {hasDiscount && (
            <span className="text-xs font-sans text-brand-muted line-through">
              {formatPrice(product.base_price_usd, product.base_price_lkr)}
            </span>
          )}
        </div>
        {product.avg_rating > 0 && (
          <div className="flex items-center gap-1">
            <Star size={11} className="fill-brand-primary text-brand-primary" />
            <span className="text-[11px] font-sans text-brand-muted">{product.avg_rating} ({product.review_count})</span>
          </div>
        )}
      </div>
    </div>
  );
}