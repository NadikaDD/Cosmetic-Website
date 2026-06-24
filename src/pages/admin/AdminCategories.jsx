import React from 'react';
import { Plus, Edit, Trash2, GripVertical } from 'lucide-react';
import { MOCK_CATEGORIES } from '@/lib/mockData';
import { CATEGORY_IMAGES } from '@/lib/images';

export default function AdminCategories() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-2xl text-brand-dark">Categories</h1>
          <p className="font-sans text-sm text-brand-muted mt-1">Manage product categories</p>
        </div>
        <button className="flex items-center gap-2 bg-brand-primary text-white font-sans text-xs tracking-wider uppercase px-5 py-2.5 rounded-sm hover:bg-brand-dark transition-colors">
          <Plus size={14} /> Add Category
        </button>
      </div>

      <div className="space-y-3">
        {MOCK_CATEGORIES.map(cat => (
          <div key={cat.id} className="ghost-stroke rounded-lg p-4 bg-white/50 flex items-center gap-4 hover-expand">
            <GripVertical size={16} className="text-brand-muted/30 cursor-grab" />
            <div className="w-16 h-12 rounded overflow-hidden bg-brand-accent/20 flex-shrink-0">
              <img src={CATEGORY_IMAGES[cat.slug]} alt={cat.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1">
              <p className="font-sans text-sm font-medium text-brand-dark">{cat.name}</p>
              <p className="font-sans text-xs text-brand-muted">{cat.description}</p>
            </div>
            <span className={`text-[10px] font-sans font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full ${
              cat.is_active ? 'bg-green-50 text-green-600' : 'bg-gray-100 text-gray-500'
            }`}>
              {cat.is_active ? 'Active' : 'Inactive'}
            </span>
            <div className="flex gap-1">
              <button className="p-1.5 text-brand-muted hover:text-brand-primary transition-colors"><Edit size={14} /></button>
              <button className="p-1.5 text-brand-muted hover:text-red-500 transition-colors"><Trash2 size={14} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}