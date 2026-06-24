import React from 'react';
import { Link } from 'react-router-dom';

const FOOTER_LINKS = {
  Shop: [
    { label: 'All Products', path: '/shop' },
    { label: 'New Arrivals', path: '/shop?sort=newest' },
    { label: 'Best Sellers', path: '/shop?sort=popular' },
    { label: 'Sale', path: '/shop?sale=true' },
  ],
  Company: [
    { label: 'About Us', path: '/about' },
    { label: 'Blog', path: '/blog' },
    { label: 'Contact', path: '/contact' },
    { label: 'FAQ', path: '/faq' },
  ],
  Legal: [
    { label: 'Privacy Policy', path: '/privacy' },
    { label: 'Terms & Conditions', path: '/terms' },
    { label: 'Shipping Policy', path: '/faq' },
    { label: 'Returns', path: '/faq' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-white/80">
      <div className="max-w-ultra mx-auto px-6 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <h2 className="font-serif text-2xl font-semibold text-white tracking-wider mb-4">AURÉLIA</h2>
            <p className="text-sm font-sans leading-relaxed text-white/60 mb-6">
              Curating timeless luxury for the modern connoisseur. Each piece tells a story of craftsmanship and intention.
            </p>
            <div className="flex gap-4">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-brand-primary transition-colors text-sm font-sans">Instagram</a>
              <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-brand-primary transition-colors text-sm font-sans">Pinterest</a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-brand-primary transition-colors text-sm font-sans">Facebook</a>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h3 className="font-sans text-xs font-semibold tracking-[0.2em] uppercase text-white/40 mb-5">{title}</h3>
              <ul className="space-y-3">
                {links.map(link => (
                  <li key={link.path + link.label}>
                    <Link to={link.path} className="text-sm font-sans text-white/70 hover:text-brand-primary transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs font-sans text-white/30">
            © {new Date().getFullYear()} Aurélia. All rights reserved.
          </p>
          <p className="text-xs font-sans text-white/30">
            Crafted with intention
          </p>
        </div>
      </div>
    </footer>
  );
}