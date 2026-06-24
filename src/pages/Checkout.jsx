import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, ChevronUp, CreditCard, Lock } from 'lucide-react';
import { useCart } from '@/lib/CartContext';
import { useCurrency } from '@/lib/CurrencyContext';
import CurrencyToggle from '@/components/shared/CurrencyToggle';

const STEPS = ['Shipping', 'Payment', 'Review'];

export default function Checkout() {
  const navigate = useNavigate();
  const { items, subtotalUSD, subtotalLKR, clearCart } = useCart();
  const { formatPrice, currency } = useCurrency();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    address1: '', address2: '', city: '', state: '', zip: '', country: 'Sri Lanka',
    cardNumber: '', expiry: '', cvv: '', cardName: '',
  });

  const update = (field, value) => setForm(f => ({ ...f, [field]: value }));
  const shippingUSD = subtotalUSD > 200 ? 0 : 15;
  const shippingLKR = subtotalLKR > 65100 ? 0 : 4883;
  const totalUSD = subtotalUSD + shippingUSD;
  const totalLKR = subtotalLKR + shippingLKR;

  const handlePlaceOrder = () => {
    clearCart();
    navigate('/order-success');
  };

  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-10 lg:py-16">
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="font-serif text-3xl text-brand-dark">Checkout</h1>
        <div className="flex items-center justify-center gap-8 mt-6">
          {STEPS.map((s, i) => (
            <div key={s} className="flex items-center gap-3">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-sans font-semibold transition-all duration-300 ${
                i <= step ? 'bg-brand-primary text-white' : 'ghost-stroke text-brand-muted'
              }`}>
                {i + 1}
              </div>
              <span className={`text-xs font-sans font-medium tracking-wider uppercase hidden sm:inline ${
                i <= step ? 'text-brand-dark' : 'text-brand-muted'
              }`}>{s}</span>
              {i < STEPS.length - 1 && <div className={`w-12 h-px ${i < step ? 'bg-brand-primary' : 'bg-brand-muted/20'}`} />}
            </div>
          ))}
        </div>
      </div>

      {/* Accordion steps */}
      <div className="space-y-4">
        {/* Shipping */}
        <div className="ghost-stroke rounded-sm overflow-hidden">
          <button
            onClick={() => setStep(0)}
            className={`w-full flex items-center justify-between p-5 ${step === 0 ? 'bg-brand-accent/30' : ''}`}
          >
            <span className="font-sans text-sm font-medium text-brand-dark">Shipping Address</span>
            {step === 0 ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
          {step === 0 && (
            <div className="p-5 pt-0 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <input placeholder="First Name" value={form.firstName} onChange={e => update('firstName', e.target.value)}
                  className="px-4 py-3 bg-transparent ghost-stroke rounded-sm font-sans text-sm focus:outline-none focus:border-brand-primary" />
                <input placeholder="Last Name" value={form.lastName} onChange={e => update('lastName', e.target.value)}
                  className="px-4 py-3 bg-transparent ghost-stroke rounded-sm font-sans text-sm focus:outline-none focus:border-brand-primary" />
              </div>
              <input placeholder="Email Address" type="email" value={form.email} onChange={e => update('email', e.target.value)}
                className="w-full px-4 py-3 bg-transparent ghost-stroke rounded-sm font-sans text-sm focus:outline-none focus:border-brand-primary" />
              <input placeholder="Phone Number" value={form.phone} onChange={e => update('phone', e.target.value)}
                className="w-full px-4 py-3 bg-transparent ghost-stroke rounded-sm font-sans text-sm focus:outline-none focus:border-brand-primary" />
              <input placeholder="Address Line 1" value={form.address1} onChange={e => update('address1', e.target.value)}
                className="w-full px-4 py-3 bg-transparent ghost-stroke rounded-sm font-sans text-sm focus:outline-none focus:border-brand-primary" />
              <input placeholder="Address Line 2 (optional)" value={form.address2} onChange={e => update('address2', e.target.value)}
                className="w-full px-4 py-3 bg-transparent ghost-stroke rounded-sm font-sans text-sm focus:outline-none focus:border-brand-primary" />
              <div className="grid grid-cols-3 gap-4">
                <input placeholder="City" value={form.city} onChange={e => update('city', e.target.value)}
                  className="px-4 py-3 bg-transparent ghost-stroke rounded-sm font-sans text-sm focus:outline-none focus:border-brand-primary" />
                <input placeholder="State" value={form.state} onChange={e => update('state', e.target.value)}
                  className="px-4 py-3 bg-transparent ghost-stroke rounded-sm font-sans text-sm focus:outline-none focus:border-brand-primary" />
                <input placeholder="Postal Code" value={form.zip} onChange={e => update('zip', e.target.value)}
                  className="px-4 py-3 bg-transparent ghost-stroke rounded-sm font-sans text-sm focus:outline-none focus:border-brand-primary" />
              </div>
              <button onClick={() => setStep(1)}
                className="w-full bg-brand-dark text-white font-sans text-xs tracking-wider uppercase py-4 rounded-sm hover:bg-brand-primary transition-colors">
                Continue to Payment
              </button>
            </div>
          )}
        </div>

        {/* Payment */}
        <div className="ghost-stroke rounded-sm overflow-hidden">
          <button onClick={() => setStep(1)}
            className={`w-full flex items-center justify-between p-5 ${step === 1 ? 'bg-brand-accent/30' : ''}`}>
            <span className="font-sans text-sm font-medium text-brand-dark flex items-center gap-2">
              <CreditCard size={16} /> Payment Method
            </span>
            {step === 1 ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
          {step === 1 && (
            <div className="p-5 pt-0 space-y-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-sans text-brand-muted">Pay in your preferred currency</p>
                <CurrencyToggle />
              </div>
              <input placeholder="Card Number" value={form.cardNumber} onChange={e => update('cardNumber', e.target.value)}
                className="w-full px-4 py-3 bg-transparent ghost-stroke rounded-sm font-sans text-sm focus:outline-none focus:border-brand-primary" />
              <input placeholder="Cardholder Name" value={form.cardName} onChange={e => update('cardName', e.target.value)}
                className="w-full px-4 py-3 bg-transparent ghost-stroke rounded-sm font-sans text-sm focus:outline-none focus:border-brand-primary" />
              <div className="grid grid-cols-2 gap-4">
                <input placeholder="MM/YY" value={form.expiry} onChange={e => update('expiry', e.target.value)}
                  className="px-4 py-3 bg-transparent ghost-stroke rounded-sm font-sans text-sm focus:outline-none focus:border-brand-primary" />
                <input placeholder="CVV" value={form.cvv} onChange={e => update('cvv', e.target.value)}
                  className="px-4 py-3 bg-transparent ghost-stroke rounded-sm font-sans text-sm focus:outline-none focus:border-brand-primary" />
              </div>
              <div className="flex items-center gap-2 text-xs font-sans text-brand-muted">
                <Lock size={12} className="text-brand-primary" /> Your payment is secured with 256-bit encryption
              </div>
              <button onClick={() => setStep(2)}
                className="w-full bg-brand-dark text-white font-sans text-xs tracking-wider uppercase py-4 rounded-sm hover:bg-brand-primary transition-colors">
                Review Order
              </button>
            </div>
          )}
        </div>

        {/* Review */}
        <div className="ghost-stroke rounded-sm overflow-hidden">
          <button onClick={() => setStep(2)}
            className={`w-full flex items-center justify-between p-5 ${step === 2 ? 'bg-brand-accent/30' : ''}`}>
            <span className="font-sans text-sm font-medium text-brand-dark">Order Review</span>
            {step === 2 ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
          {step === 2 && (
            <div className="p-5 pt-0 space-y-4">
              {items.map(item => (
                <div key={item.key} className="flex justify-between text-sm font-sans">
                  <span className="text-brand-dark">{item.name} × {item.quantity}</span>
                  <span className="text-brand-dark font-medium shimmer">{formatPrice(item.price_usd * item.quantity, item.price_lkr * item.quantity)}</span>
                </div>
              ))}
              <div className="border-t border-brand-muted/10 pt-3 space-y-2">
                <div className="flex justify-between text-sm font-sans">
                  <span className="text-brand-muted">Subtotal</span>
                  <span className="shimmer">{formatPrice(subtotalUSD, subtotalLKR)}</span>
                </div>
                <div className="flex justify-between text-sm font-sans">
                  <span className="text-brand-muted">Shipping</span>
                  <span>{(currency === 'USD' ? shippingUSD : shippingLKR) === 0 ? 'Free' : formatPrice(shippingUSD, shippingLKR)}</span>
                </div>
                <div className="flex justify-between text-base font-sans font-semibold pt-2 border-t border-brand-muted/10">
                  <span>Total ({currency})</span>
                  <span className="shimmer">{formatPrice(totalUSD, totalLKR)}</span>
                </div>
              </div>
              <button onClick={handlePlaceOrder}
                className="w-full bg-brand-primary text-white font-sans text-xs tracking-wider uppercase py-4 rounded-sm hover:bg-brand-dark transition-colors duration-300">
                Place Order
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}