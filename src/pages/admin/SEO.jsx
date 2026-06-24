import React from 'react';
import { Save, Search } from 'lucide-react';

export default function AdminSEO() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl text-brand-dark">SEO Settings</h1>
        <p className="font-sans text-sm text-brand-muted mt-1">Optimize your store for search engines</p>
      </div>

      <div className="ghost-stroke rounded-lg p-6 bg-white/50 space-y-5">
        <div>
          <label className="block text-xs font-sans text-brand-muted uppercase tracking-wider mb-2">Site Title</label>
          <input defaultValue="Aurélia — Premium Luxury E-Commerce" className="w-full px-4 py-2.5 bg-transparent ghost-stroke rounded-sm font-sans text-sm focus:outline-none focus:border-brand-primary" />
        </div>
        <div>
          <label className="block text-xs font-sans text-brand-muted uppercase tracking-wider mb-2">Meta Description</label>
          <textarea rows={3} defaultValue="Discover curated luxury collections at Aurélia. Premium quality leather goods, fine jewelry, timepieces, and more. Crafted by artisans across the globe."
            className="w-full px-4 py-2.5 bg-transparent ghost-stroke rounded-sm font-sans text-sm focus:outline-none focus:border-brand-primary resize-none" />
        </div>
        <div>
          <label className="block text-xs font-sans text-brand-muted uppercase tracking-wider mb-2">Meta Keywords</label>
          <input defaultValue="luxury, premium, leather, jewelry, artisan, cashmere, timepieces" className="w-full px-4 py-2.5 bg-transparent ghost-stroke rounded-sm font-sans text-sm focus:outline-none focus:border-brand-primary" />
        </div>
        <div>
          <label className="block text-xs font-sans text-brand-muted uppercase tracking-wider mb-2">Robots.txt</label>
          <textarea rows={4} defaultValue={'User-agent: *\nAllow: /\nSitemap: https://aurelia.com/sitemap.xml'}
            className="w-full px-4 py-2.5 bg-transparent ghost-stroke rounded-sm font-mono text-xs focus:outline-none focus:border-brand-primary resize-none" />
        </div>
        <button className="flex items-center gap-2 bg-brand-dark text-white font-sans text-xs tracking-wider uppercase px-6 py-3 rounded-sm hover:bg-brand-primary transition-colors">
          <Save size={14} /> Save SEO
        </button>
      </div>
    </div>
  );
}