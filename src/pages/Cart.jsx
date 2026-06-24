import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, X, ArrowLeft, ArrowRight, Tag } from 'lucide-react';
import { useCart } from '@/lib/CartContext';
import { useCurrency } from '@/lib/CurrencyContext';
import { getProductImage } from '@/lib/images';

export default function Cart() {
  const { items, removeItem, updateQuantity, subtotalUSD, subtotalLKR, coupon, setCoupon } = useCart();
  const { formatPrice, currency } = useCurrency();
  const [couponInput, setCouponInput] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);

  const shippingUSD = subtotalUSD > 200 ? 0 : 15;
  const shippingLKR = subtotalLKR > 65100 ? 0 : 4883;
  const totalUSD = subtotalUSD + shippingUSD;
  const totalLKR = subtotalLKR + shippingLKR;

  const handleApplyCoupon = () => {
    if (couponInput.trim()) {
      setCoupon(couponInput.trim().toUpperCase());
      setCouponApplied(true);
    }
  };

  if (items.length === 0) {
    return (
      <div className="max-w-ultra mx-auto px-6 lg:px-12 py-20 text-center">
        <h1 className="font-serif text-3xl text-brand-dark mb-4">Your Bag is Empty</h1>
        <p className="font-sans text-sm text-brand-muted mb-8">Discover our curated collection of luxury pieces.</p>
        <Link
          to="/shop"
          className="inline-flex items-center gap-3 bg-brand-dark text-white font-sans text-xs tracking-wider uppercase px-8 py-4 rounded-sm hover:bg-brand-primary transition-colors duration-300"
        >
          Continue Shopping <ArrowRight size={14} />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-ultra mx-auto px-6 lg:px-12 py-10 lg:py-16">
      <div className="text-center mb-12">
        <h1 className="font-serif text-3xl lg:text-4xl text-brand-dark">Your Bag</h1>
        <p className="text-sm font-sans text-brand-muted mt-2">{items.length} {items.length === 1 ? 'item' : 'items'}</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-12">
        {/* Items */}
        <div className="lg:col-span-2 space-y-6">
          {items.map((item, i) => (
            <div key={item.key} className="flex gap-5 pb-6 border-b border-brand-muted/10">
              <div className="w-24 h-32 flex-shrink-0 overflow-hidden rounded-sm bg-brand-accent/20">
                <img src={item.image || getProductImage(i)} alt={item.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-sans text-sm font-medium text-brand-dark">{item.name}</h3>
                      {item.variant && <p className="text-xs font-sans text-brand-muted mt-0.5">{item.variant}</p>}
                    </div>
                    <button onClick={() => removeItem(item.key)} className="p-1 text-brand-muted hover:text-brand-dark transition-colors" aria-label="Remove">
                      <X size={16} />
                    </button>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center ghost-stroke rounded-sm">
                    <button onClick={() => updateQuantity(item.key, item.quantity - 1)} className="p-2 hover:bg-brand-accent/30 transition-colors" aria-label="Decrease">
                      <Minus size={12} />
                    </button>
                    <span className="w-8 text-center text-xs font-sans font-medium">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.key, item.quantity + 1)} className="p-2 hover:bg-brand-accent/30 transition-colors" aria-label="Increase">
                      <Plus size={12} />
                    </button>
                  </div>
                  <p className="font-sans text-sm font-semibold text-brand-dark shimmer">
                    {formatPrice(item.price_usd * item.quantity, item.price_lkr * item.quantity)}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="lg:sticky lg:top-28 h-fit">
          <div className="bg-white/50 ghost-stroke rounded-sm p-8">
            <h3 className="font-serif text-lg text-brand-dark mb-6">Order Summary</h3>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm font-sans">
                <span className="text-brand-muted">Subtotal</span>
                <span className="text-brand-dark font-medium shimmer">{formatPrice(subtotalUSD, subtotalLKR)}</span>
              </div>
              <div className="flex justify-between text-sm font-sans">
                <span className="text-brand-muted">Shipping</span>
                <span className="text-brand-dark font-medium">
                  {(currency === 'USD' ? shippingUSD : shippingLKR) === 0 ? (
                    <span className="text-brand-primary">Complimentary</span>
                  ) : (
                    formatPrice(shippingUSD, shippingLKR)
                  )}
                </span>
              </div>
              {couponApplied && (
                <div className="flex justify-between text-sm font-sans">
                  <span className="text-brand-primary flex items-center gap-1"><Tag size={12} /> {coupon}</span>
                  <span className="text-brand-primary">Applied</span>
                </div>
              )}
            </div>

            {/* Coupon */}
            <div className="mb-6 pb-6 border-b border-brand-muted/10">
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Coupon code"
                  value={couponInput}
                  onChange={e => setCouponInput(e.target.value)}
                  className="flex-1 px-4 py-2.5 bg-transparent ghost-stroke rounded-sm font-sans text-xs text-brand-dark placeholder:text-brand-muted/50 focus:outline-none focus:border-brand-primary"
                />
                <button onClick={handleApplyCoupon} className="px-4 py-2.5 bg-brand-accent text-brand-dark font-sans text-xs font-medium rounded-sm hover:bg-brand-primary hover:text-white transition-colors">
                  Apply
                </button>
              </div>
            </div>

            <div className="flex justify-between text-base font-sans font-semibold mb-8">
              <span className="text-brand-dark">Total</span>
              <span className="text-brand-dark shimmer">{formatPrice(totalUSD, totalLKR)}</span>
            </div>

            <Link
              to="/checkout"
              className="block w-full text-center bg-brand-dark text-white font-sans text-xs tracking-wider uppercase py-4 rounded-sm hover:bg-brand-primary transition-colors duration-300"
            >
              Proceed to Checkout
            </Link>

            <Link to="/shop" className="block text-center mt-4 text-xs font-sans text-brand-muted hover:text-brand-primary transition-colors">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}