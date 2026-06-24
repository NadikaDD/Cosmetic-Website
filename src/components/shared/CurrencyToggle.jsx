import React from 'react';
import { useCurrency } from '@/lib/CurrencyContext';

export default function CurrencyToggle({ compact = false }) {
  const { currency, toggleCurrency } = useCurrency();

  return (
    <button
      onClick={toggleCurrency}
      className="relative flex items-center gap-1 rounded-full ghost-stroke px-3 py-1.5 text-xs font-sans font-medium tracking-wider transition-all duration-300 hover:bg-brand-accent/40"
      aria-label="Toggle currency"
    >
      <span className={`transition-all duration-300 ${currency === 'USD' ? 'text-brand-dark font-semibold' : 'text-brand-muted'}`}>
        USD
      </span>
      <div className="relative w-8 h-4 rounded-full bg-brand-accent mx-1">
        <div
          className={`absolute top-0.5 w-3 h-3 rounded-full bg-brand-primary transition-transform duration-300 ${
            currency === 'LKR' ? 'translate-x-4' : 'translate-x-0.5'
          }`}
        />
      </div>
      <span className={`transition-all duration-300 ${currency === 'LKR' ? 'text-brand-dark font-semibold' : 'text-brand-muted'}`}>
        LKR
      </span>
    </button>
  );
}