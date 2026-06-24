import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Heart, ShoppingBag, Minus, Plus, ArrowLeft, Truck, Shield, RotateCcw, Star } from 'lucide-react';
import { useCurrency } from '@/lib/CurrencyContext';
import { useCart } from '@/lib/CartContext';
import CurrencyToggle from '@/components/shared/CurrencyToggle';
import StarRating from '@/components/shared/StarRating';
import ProductCard from '@/components/shared/ProductCard';
import { MOCK_PRODUCTS, MOCK_REVIEWS } from '@/lib/mockData';
import { getProductImage } from '@/lib/images';

export default function ProductDetail() {
  const { slug } = useParams();
  const { formatPrice } = useCurrency();
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [wishlisted, setWishlisted] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);

  const product = MOCK_PRODUCTS.find(p => p.slug === slug) || MOCK_PRODUCTS[0];
  const productIndex = MOCK_PRODUCTS.findIndex(p => p.id === product.id);
  const images = [getProductImage(productIndex), getProductImage(productIndex + 1), getProductImage(productIndex + 2)];
  const hasDiscount = product.sale_price_usd && product.sale_price_usd < product.base_price_usd;
  const related = MOCK_PRODUCTS.filter(p => p.id !== product.id && p.category_id === product.category_id).slice(0, 4);

  const tabs = [
    { id: 'description', label: 'Description' },
    { id: 'details', label: 'Details' },
    { id: 'reviews', label: `Reviews (${product.review_count})` },
  ];

  return (
    <div className="max-w-ultra mx-auto px-6 lg:px-12 py-8 lg:py-14">
      {/* Breadcrumb */}
      <Link to="/shop" className="inline-flex items-center gap-2 text-xs font-sans text-brand-muted hover:text-brand-primary transition-colors mb-8">
        <ArrowLeft size={14} /> Back to Collection
      </Link>

      <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
        {/* Image gallery */}
        <div className="space-y-4">
          <div className="aspect-[3/4] overflow-hidden rounded-sm bg-brand-accent/20">
            <img src={images[selectedImage]} alt={product.name} className="w-full h-full object-cover" />
          </div>
          <div className="grid grid-cols-3 gap-3">
            {images.map((img, i) => (
              <button
                key={i}
                onClick={() => setSelectedImage(i)}
                className={`aspect-square overflow-hidden rounded-sm transition-all ${
                  selectedImage === i ? 'ring-2 ring-brand-primary' : 'opacity-60 hover:opacity-100'
                }`}
              >
                <img src={img} alt={`${product.name} view ${i + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Product info */}
        <div className="lg:py-4">
          <p className="text-brand-primary font-sans text-xs tracking-[0.3em] uppercase mb-3">{product.material}</p>
          <h1 className="font-serif text-3xl lg:text-4xl text-brand-dark mb-3">{product.name}</h1>
          <p className="font-sans text-sm text-brand-muted mb-6 leading-relaxed">{product.short_description}</p>

          {/* Rating */}
          <div className="flex items-center gap-3 mb-6">
            <StarRating rating={product.avg_rating} />
            <span className="text-sm font-sans text-brand-muted">{product.avg_rating} ({product.review_count} reviews)</span>
          </div>

          {/* Price with currency toggle */}
          <div className="flex items-center gap-6 mb-8 pb-8 border-b border-brand-muted/10">
            <div>
              <span className="font-serif text-3xl text-brand-dark shimmer">
                {formatPrice(product.sale_price_usd || product.base_price_usd, product.sale_price_lkr || product.base_price_lkr)}
              </span>
              {hasDiscount && (
                <span className="ml-3 text-lg font-sans text-brand-muted line-through">
                  {formatPrice(product.base_price_usd, product.base_price_lkr)}
                </span>
              )}
            </div>
            <CurrencyToggle />
          </div>

          {/* Quantity & Actions */}
          <div className="space-y-4 mb-8">
            <div className="flex items-center gap-4">
              <p className="text-xs font-sans font-medium text-brand-muted uppercase tracking-wider">Quantity</p>
              <div className="flex items-center ghost-stroke rounded-sm">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-3 hover:bg-brand-accent/30 transition-colors" aria-label="Decrease">
                  <Minus size={14} />
                </button>
                <span className="w-12 text-center text-sm font-sans font-medium">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="p-3 hover:bg-brand-accent/30 transition-colors" aria-label="Increase">
                  <Plus size={14} />
                </button>
              </div>
              <p className="text-xs font-sans text-brand-muted">{product.stock} in stock</p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => addItem(product, quantity)}
                className="flex-1 flex items-center justify-center gap-3 bg-brand-dark text-white font-sans text-xs tracking-wider uppercase py-4 rounded-sm hover:bg-brand-primary transition-colors duration-300"
              >
                <ShoppingBag size={16} /> Add to Bag
              </button>
              <button
                onClick={() => setWishlisted(!wishlisted)}
                className={`px-5 py-4 ghost-stroke rounded-sm transition-all duration-300 ${
                  wishlisted ? 'bg-brand-accent border-brand-primary' : 'hover:bg-brand-accent/30'
                }`}
                aria-label="Add to wishlist"
              >
                <Heart size={18} className={wishlisted ? 'fill-brand-primary text-brand-primary' : 'text-brand-dark'} />
              </button>
            </div>
          </div>

          {/* Trust badges */}
          <div className="grid grid-cols-3 gap-4 py-6 border-t border-brand-muted/10">
            <div className="text-center">
              <Truck size={18} className="mx-auto mb-2 text-brand-primary" />
              <p className="text-[10px] font-sans text-brand-muted uppercase tracking-wider">Free Shipping</p>
            </div>
            <div className="text-center">
              <Shield size={18} className="mx-auto mb-2 text-brand-primary" />
              <p className="text-[10px] font-sans text-brand-muted uppercase tracking-wider">5yr Warranty</p>
            </div>
            <div className="text-center">
              <RotateCcw size={18} className="mx-auto mb-2 text-brand-primary" />
              <p className="text-[10px] font-sans text-brand-muted uppercase tracking-wider">30-Day Returns</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-16 lg:mt-24">
        <div className="flex border-b border-brand-muted/10 mb-8">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 font-sans text-sm font-medium transition-all border-b-2 ${
                activeTab === tab.id ? 'border-brand-primary text-brand-dark' : 'border-transparent text-brand-muted hover:text-brand-dark'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'description' && (
          <div className="max-w-2xl">
            <p className="font-sans text-sm text-brand-dark/80 leading-[1.8]">{product.description}</p>
          </div>
        )}

        {activeTab === 'details' && (
          <div className="max-w-md space-y-3">
            {[
              ['Material', product.material],
              ['SKU', product.sku],
              ['Weight', product.weight ? `${product.weight}kg` : 'N/A'],
              ['Dimensions', product.dimensions || 'Standard'],
            ].map(([label, value]) => (
              <div key={label} className="flex justify-between py-2 border-b border-brand-muted/10">
                <span className="text-xs font-sans text-brand-muted uppercase tracking-wider">{label}</span>
                <span className="text-sm font-sans text-brand-dark">{value}</span>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'reviews' && (
          <div className="max-w-2xl space-y-6">
            {MOCK_REVIEWS.map(review => (
              <div key={review.id} className="pb-6 border-b border-brand-muted/10">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <StarRating rating={review.rating} size={12} />
                    <span className="font-sans text-sm font-medium text-brand-dark">{review.user_name}</span>
                    {review.is_verified_purchase && (
                      <span className="text-[10px] font-sans text-brand-primary bg-brand-accent px-2 py-0.5 rounded-full">Verified</span>
                    )}
                  </div>
                  <span className="text-xs font-sans text-brand-muted">{review.created_date}</span>
                </div>
                <p className="font-sans text-sm font-medium text-brand-dark mb-1">{review.title}</p>
                <p className="font-sans text-sm text-brand-muted leading-relaxed">{review.comment}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <div className="mt-20 lg:mt-28">
          <h2 className="font-serif text-2xl text-brand-dark mb-10">You May Also Love</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {related.map((p, i) => (
              <ProductCard key={p.id} product={p} index={MOCK_PRODUCTS.indexOf(p)} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}