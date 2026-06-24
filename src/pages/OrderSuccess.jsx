import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Package, ArrowRight } from 'lucide-react';

export default function OrderSuccess() {
  const orderNumber = `AUR-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 9999)).padStart(4, '0')}`;

  return (
    <div className="max-w-2xl mx-auto px-6 py-20 text-center">
      <div className="w-20 h-20 bg-brand-accent rounded-full flex items-center justify-center mx-auto mb-8">
        <CheckCircle size={40} className="text-brand-primary" />
      </div>
      <h1 className="font-serif text-3xl lg:text-4xl text-brand-dark mb-3">Thank You</h1>
      <p className="font-sans text-base text-brand-muted mb-2">Your order has been placed successfully.</p>
      <p className="font-sans text-sm text-brand-dark font-medium mb-10">Order #{orderNumber}</p>

      {/* Order progress */}
      <div className="max-w-md mx-auto mb-12">
        <div className="flex items-center justify-between relative">
          <div className="absolute top-4 left-0 right-0 h-0.5 bg-brand-muted/20" />
          <div className="absolute top-4 left-0 w-1/4 h-0.5 bg-brand-primary" />
          {['Confirmed', 'Processing', 'Shipped', 'Delivered'].map((status, i) => (
            <div key={status} className="relative flex flex-col items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center z-10 ${
                i === 0 ? 'bg-brand-primary text-white' : i === 1 ? 'bg-brand-accent pulse-blush' : 'bg-white ghost-stroke'
              }`}>
                {i === 0 ? <CheckCircle size={14} /> : <span className="text-xs font-sans">{i + 1}</span>}
              </div>
              <span className={`text-[10px] font-sans mt-2 tracking-wider uppercase ${i === 0 ? 'text-brand-primary font-medium' : 'text-brand-muted'}`}>
                {status}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-brand-accent/30 rounded-sm p-6 mb-10">
        <Package size={24} className="text-brand-primary mx-auto mb-3" />
        <p className="font-sans text-sm text-brand-dark">We'll send you shipping confirmation with tracking details to your email.</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link to="/order-tracking" className="inline-flex items-center justify-center gap-2 ghost-stroke px-8 py-3 rounded-sm font-sans text-xs tracking-wider uppercase text-brand-dark hover:bg-brand-accent transition-colors">
          Track Order
        </Link>
        <Link to="/shop" className="inline-flex items-center justify-center gap-2 bg-brand-dark text-white px-8 py-3 rounded-sm font-sans text-xs tracking-wider uppercase hover:bg-brand-primary transition-colors">
          Continue Shopping <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}