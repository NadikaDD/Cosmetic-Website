import React, { useState } from 'react';
import { CheckCircle, Circle, Package, Truck, MapPin, Home } from 'lucide-react';

const TRACKING_STEPS = [
  { icon: Package, label: 'Order Confirmed', date: 'Dec 22, 2024 — 10:30 AM', detail: 'Your order has been confirmed and is being prepared.', done: true },
  { icon: Package, label: 'Processing', date: 'Dec 22, 2024 — 2:15 PM', detail: 'Your items are being carefully packaged.', done: true },
  { icon: Truck, label: 'Shipped', date: 'Dec 23, 2024 — 9:00 AM', detail: 'Your order is on its way. Tracking: AUR-TRK-78429', done: true },
  { icon: MapPin, label: 'In Transit', date: 'Expected Dec 25, 2024', detail: 'Your package is currently in transit.', current: true },
  { icon: Home, label: 'Delivered', date: 'Expected Dec 26, 2024', detail: 'Package will be delivered to your address.', done: false },
];

export default function OrderTracking() {
  const [orderInput, setOrderInput] = useState('AUR-2024-0848');
  const [tracked, setTracked] = useState(true);

  return (
    <div className="max-w-2xl mx-auto px-6 py-10 lg:py-16">
      <div className="text-center mb-12">
        <p className="text-brand-primary font-sans text-xs tracking-[0.3em] uppercase mb-3">Track Your Order</p>
        <h1 className="font-serif text-3xl lg:text-4xl text-brand-dark">Order Status</h1>
      </div>

      {/* Search */}
      <div className="flex gap-3 mb-12">
        <input
          type="text"
          value={orderInput}
          onChange={e => setOrderInput(e.target.value)}
          placeholder="Enter order number"
          className="flex-1 px-5 py-3 bg-transparent ghost-stroke rounded-sm font-sans text-sm focus:outline-none focus:border-brand-primary"
        />
        <button onClick={() => setTracked(true)} className="px-6 py-3 bg-brand-dark text-white font-sans text-xs tracking-wider uppercase rounded-sm hover:bg-brand-primary transition-colors">
          Track
        </button>
      </div>

      {tracked && (
        <div>
          <div className="ghost-stroke rounded-sm p-6 mb-10">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="font-sans text-xs text-brand-muted uppercase tracking-wider">Order Number</p>
                <p className="font-sans text-sm font-medium text-brand-dark">{orderInput}</p>
              </div>
              <div className="text-right">
                <p className="font-sans text-xs text-brand-muted uppercase tracking-wider">Estimated Delivery</p>
                <p className="font-sans text-sm font-medium text-brand-primary">Dec 26, 2024</p>
              </div>
            </div>
          </div>

          {/* Progress stepper */}
          <div className="relative pl-8">
            {/* Vertical line */}
            <div className="absolute left-3 top-3 bottom-3 w-px bg-brand-muted/20" />
            <div className="absolute left-3 top-3 w-px bg-brand-primary" style={{ height: '60%' }} />

            <div className="space-y-10">
              {TRACKING_STEPS.map((step, i) => {
                const Icon = step.icon;
                return (
                  <div key={i} className="relative flex gap-5">
                    <div className={`absolute -left-5 w-6 h-6 rounded-full flex items-center justify-center z-10 ${
                      step.done ? 'bg-brand-primary text-white' :
                      step.current ? 'bg-brand-accent pulse-blush border-2 border-brand-primary' :
                      'bg-white ghost-stroke'
                    }`}>
                      {step.done ? <CheckCircle size={12} /> : <Circle size={8} className={step.current ? 'text-brand-primary' : 'text-brand-muted'} />}
                    </div>
                    <div>
                      <h3 className={`font-sans text-sm font-medium ${step.done || step.current ? 'text-brand-dark' : 'text-brand-muted'}`}>
                        {step.label}
                      </h3>
                      <p className="font-sans text-xs text-brand-muted mt-0.5">{step.date}</p>
                      <p className="font-sans text-xs text-brand-dark/60 mt-1">{step.detail}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}