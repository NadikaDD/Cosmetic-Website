import React, { createContext, useContext, useState } from 'react';

const CurrencyContext = createContext();

const EXCHANGE_RATE = 325.50;

export function CurrencyProvider({ children }) {
  const [currency, setCurrency] = useState('USD');

  const toggleCurrency = () => {
    setCurrency(prev => prev === 'USD' ? 'LKR' : 'USD');
  };

  const formatPrice = (usdPrice, lkrPrice) => {
    if (currency === 'LKR') {
      const price = lkrPrice || (usdPrice * EXCHANGE_RATE);
      return `Rs. ${price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    }
    return `$${Number(usdPrice).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  const getPrice = (usdPrice, lkrPrice) => {
    if (currency === 'LKR') return lkrPrice || (usdPrice * EXCHANGE_RATE);
    return Number(usdPrice);
  };

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, toggleCurrency, formatPrice, getPrice, exchangeRate: EXCHANGE_RATE }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const context = useContext(CurrencyContext);
  if (!context) throw new Error('useCurrency must be used within CurrencyProvider');
  return context;
}