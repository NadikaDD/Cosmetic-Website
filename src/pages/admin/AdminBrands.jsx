import React from 'react';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { MOCK_BRANDS, MOCK_PRODUCTS } from '@/lib/mockData';

export default function AdminBrands() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-2xl text-brand-dark">Brands</h1>
          <p className="font-sans text-sm text-brand-muted mt-1">Manage brand partners</p>
        </div>
        <button className="flex items-center gap-2 bg-brand-primary text-white font-sans text-xs tracking-wider uppercase px-5 py-2.5 rounded-sm hover:bg-brand-dark transition-colors">
          <Plus size={14} /> Add Brand
        </button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {MOCK_BRANDS.map(brand => {
          const count = MOCK_PRODUCTS.filter(p => p.brand_id === brand.id).length;
          return (
            <div key={brand.id} className="ghost-stroke rounded-lg p-6 bg-white/50 hover-expand">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-brand-accent rounded-full flex items-center justify-center">
                  <span className="font-serif text-lg text-brand-primary">{brand.name[0]}</span>
                </div>
                <div className="flex gap-1">
                  <button className="p-1.5 text-brand-muted hover:text-brand-primary transition-colors"><Edit size={14} /></button>
                  <button className="p-1.5 text-brand-muted hover:text-red-500 transition-colors"><Trash2 size={14} /></button>
                </div>
              </div>
              <p className="font-sans text-sm font-medium text-brand-dark">{brand.name}</p>
              <p className="font-sans text-xs text-brand-muted mt-1">{count} products</p>
              <span className={`inline-block mt-3 text-[10px] font-sans font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                brand.is_active ? 'bg-green-50 text-green-600' : 'bg-gray-100 text-gray-500'
              }`}>
                {brand.is_active ? 'Active' : 'Inactive'}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}