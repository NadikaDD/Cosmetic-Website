import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, ShoppingBag, Heart, User, Menu, X } from 'lucide-react';
import CurrencyToggle from './CurrencyToggle';
import { useCart } from '@/lib/CartContext';

const NAV_LINKS = [
  { label: 'Shop', path: '/shop' },
  { label: 'Categories', path: '/categories' },
  { label: 'Brands', path: '/brands' },
  { label: 'Blog', path: '/blog' },
  { label: 'About', path: '/about' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { itemCount } = useCart();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => setMobileOpen(false), [location]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'glass-ivory shadow-sm' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-ultra mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-brand-dark"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          {/* Nav links - desktop */}
          <div className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map(link => (
              <Link
                key={link.path}
                to={link.path}
                className={`line-expand text-sm font-sans font-medium tracking-wide transition-colors duration-300 ${
                  location.pathname === link.path ? 'text-brand-primary' : 'text-brand-dark hover:text-brand-primary'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Logo */}
          <Link to="/" className="absolute left-1/2 -translate-x-1/2 lg:static lg:translate-x-0">
            <h1 className="font-serif text-xl lg:text-2xl font-semibold tracking-wider text-brand-dark">
              AURÉLIA
            </h1>
          </Link>

          {/* Right actions */}
          <div className="flex items-center gap-3 lg:gap-5">
            <div className="hidden md:block">
              <CurrencyToggle />
            </div>
            <Link to="/search" className="p-2 text-brand-dark hover:text-brand-primary transition-colors" aria-label="Search">
              <Search size={18} />
            </Link>
            <Link to="/wishlist" className="p-2 text-brand-dark hover:text-brand-primary transition-colors hidden sm:block" aria-label="Wishlist">
              <Heart size={18} />
            </Link>
            <Link to="/cart" className="relative p-2 text-brand-dark hover:text-brand-primary transition-colors" aria-label="Cart">
              <ShoppingBag size={18} />
              {itemCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-brand-primary text-white text-[10px] font-sans font-bold rounded-full flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Link>
            <Link to="/account" className="p-2 text-brand-dark hover:text-brand-primary transition-colors hidden sm:block" aria-label="Account">
              <User size={18} />
            </Link>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden glass-ivory border-t border-brand-muted/10">
          <div className="px-6 py-6 space-y-4">
            {NAV_LINKS.map(link => (
              <Link
                key={link.path}
                to={link.path}
                className="block text-base font-sans font-medium text-brand-dark hover:text-brand-primary transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-4 border-t border-brand-muted/10 flex items-center gap-4">
              <CurrencyToggle />
              <Link to="/wishlist" className="text-brand-dark hover:text-brand-primary">
                <Heart size={18} />
              </Link>
              <Link to="/account" className="text-brand-dark hover:text-brand-primary">
                <User size={18} />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}