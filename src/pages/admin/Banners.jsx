import React from 'react';
import { Plus, Edit, Trash2, GripVertical, Eye } from 'lucide-react';
import { HERO_IMAGES } from '@/lib/images';

const MOCK_BANNERS = [
  { id: '1', title: 'New Season Collection', position: 'hero', image: HERO_IMAGES[0], active: true },
  { id: '2', title: 'Leather Goods', position: 'hero', image: HERO_IMAGES[1], active: true },
  { id: '3', title: 'Fine Jewelry', position: 'hero', image: HERO_IMAGES[2], active: true },
  { id: '4', title: 'Holiday Sale', position: 'promo', image: HERO_IMAGES[0], active: false },
];

export default function AdminBanners() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-2xl text-brand-dark">Banners</h1>
          <p className="font-sans text-sm text-brand-muted mt-1">Manage homepage and promotional banners</p>
        </div>
        <button className="flex items-center gap-2 bg-brand-primary text-white font-sans text-xs tracking-wider uppercase px-5 py-2.5 rounded-sm hover:bg-brand-dark transition-colors">
          <Plus size={14} /> Add Banner
        </button>
      </div>

      <div className="space-y-3">
        {MOCK_BANNERS.map(banner => (
          <div key={banner.id} className="ghost-stroke rounded-lg p-4 bg-white/50 flex items-center gap-4 hover-expand">
            <GripVertical size={16} className="text-brand-muted/30 cursor-grab" />
            <div className="w-24 h-14 rounded overflow-hidden bg-brand-accent/20 flex-shrink-0">
              <img src={banner.image} alt={banner.title} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1">
              <p className="font-sans text-sm font-medium text-brand-dark">{banner.title}</p>
              <p className="font-sans text-xs text-brand-muted capitalize">{banner.position}</p>
            </div>
            <span className={`text-[10px] font-sans font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full ${
              banner.active ? 'bg-green-50 text-green-600' : 'bg-gray-100 text-gray-500'
            }`}>
              {banner.active ? 'Live' : 'Draft'}
            </span>
            <div className="flex gap-1">
              <button className="p-1.5 text-brand-muted hover:text-brand-primary transition-colors"><Eye size={14} /></button>
              <button className="p-1.5 text-brand-muted hover:text-brand-primary transition-colors"><Edit size={14} /></button>
              <button className="p-1.5 text-brand-muted hover:text-red-500 transition-colors"><Trash2 size={14} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}