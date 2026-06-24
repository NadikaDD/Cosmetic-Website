import React, { useState } from 'react';
import { Plus, Search, Filter, MoreHorizontal, Edit, Trash2, Eye, ArrowUpDown } from 'lucide-react';
import { MOCK_PRODUCTS, MOCK_CATEGORIES, MOCK_BRANDS } from '@/lib/mockData';
import { getProductImage } from '@/lib/images';

export default function AdminProducts() {
  const [search, setSearch] = useState('');
  const [sortField, setSortField] = useState('name');
  const [sortDir, setSortDir] = useState(1);

  const products = MOCK_PRODUCTS
    .filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      const av = a[sortField], bv = b[sortField];
      if (typeof av === 'number') return (av - bv) * sortDir;
      return String(av).localeCompare(String(bv)) * sortDir;
    });

  const toggleSort = (field) => {
    if (sortField === field) setSortDir(d => d * -1);
    else { setSortField(field); setSortDir(1); }
  };

  const getCat = (id) => MOCK_CATEGORIES.find(c => c.id === id)?.name || '';
  const getBrand = (id) => MOCK_BRANDS.find(b => b.id === id)?.name || '';

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-2xl text-brand-dark">Products</h1>
          <p className="font-sans text-sm text-brand-muted mt-1">{MOCK_PRODUCTS.length} products in catalog</p>
        </div>
        <button className="flex items-center gap-2 bg-brand-primary text-white font-sans text-xs tracking-wider uppercase px-5 py-2.5 rounded-sm hover:bg-brand-dark transition-colors">
          <Plus size={14} /> Add Product
        </button>
      </div>

      {/* Toolbar */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search products..."
            className="w-full pl-10 pr-4 py-2.5 bg-transparent ghost-stroke rounded-sm font-sans text-sm focus:outline-none focus:border-brand-primary"
          />
        </div>
        <button className="flex items-center gap-2 ghost-stroke px-4 py-2.5 rounded-sm text-xs font-sans text-brand-dark hover:bg-brand-accent transition-colors">
          <Filter size={14} /> Filter
        </button>
      </div>

      {/* Table */}
      <div className="ghost-stroke rounded-lg bg-white/50 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-brand-accent/20">
                <th className="text-left px-4 py-3"><input type="checkbox" className="accent-brand-primary" /></th>
                <th className="text-left px-4 py-3 text-xs font-sans font-semibold text-brand-muted uppercase tracking-wider">Product</th>
                <th className="text-left px-4 py-3 text-xs font-sans font-semibold text-brand-muted uppercase tracking-wider cursor-pointer" onClick={() => toggleSort('sku')}>
                  <span className="flex items-center gap-1">SKU <ArrowUpDown size={12} /></span>
                </th>
                <th className="text-left px-4 py-3 text-xs font-sans font-semibold text-brand-muted uppercase tracking-wider">Category</th>
                <th className="text-right px-4 py-3 text-xs font-sans font-semibold text-brand-muted uppercase tracking-wider cursor-pointer" onClick={() => toggleSort('base_price_usd')}>
                  <span className="flex items-center justify-end gap-1">Price (USD) <ArrowUpDown size={12} /></span>
                </th>
                <th className="text-right px-4 py-3 text-xs font-sans font-semibold text-brand-muted uppercase tracking-wider cursor-pointer" onClick={() => toggleSort('stock')}>
                  <span className="flex items-center justify-end gap-1">Stock <ArrowUpDown size={12} /></span>
                </th>
                <th className="text-center px-4 py-3 text-xs font-sans font-semibold text-brand-muted uppercase tracking-wider">Status</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {products.map((product, i) => (
                <tr key={product.id} className="border-b border-brand-muted/5 hover:bg-brand-accent/10 hover-expand transition-all">
                  <td className="px-4 py-3"><input type="checkbox" className="accent-brand-primary" /></td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded overflow-hidden bg-brand-accent/20 flex-shrink-0">
                        <img src={getProductImage(i)} alt={product.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="font-sans text-sm font-medium text-brand-dark">{product.name}</p>
                        <p className="font-sans text-xs text-brand-muted">{getBrand(product.brand_id)}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 font-sans text-sm text-brand-muted font-mono">{product.sku}</td>
                  <td className="px-4 py-3 font-sans text-sm text-brand-muted">{getCat(product.category_id)}</td>
                  <td className="px-4 py-3 font-sans text-sm text-brand-dark text-right font-medium">${product.base_price_usd}</td>
                  <td className="px-4 py-3 text-right">
                    <span className={`text-xs font-sans font-semibold px-2 py-1 rounded-full ${
                      product.stock <= 5 ? 'bg-red-50 text-red-600' : product.stock <= 15 ? 'bg-amber-50 text-amber-600' : 'bg-green-50 text-green-600'
                    }`}>
                      {product.stock}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className={`text-[10px] font-sans font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                      product.is_active ? 'bg-green-50 text-green-600' : 'bg-gray-100 text-gray-500'
                    }`}>
                      {product.is_active ? 'Active' : 'Draft'}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <button className="p-1.5 text-brand-muted hover:text-brand-primary transition-colors" aria-label="View"><Eye size={14} /></button>
                      <button className="p-1.5 text-brand-muted hover:text-brand-primary transition-colors" aria-label="Edit"><Edit size={14} /></button>
                      <button className="p-1.5 text-brand-muted hover:text-red-500 transition-colors" aria-label="Delete"><Trash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between px-4 py-3 border-t border-brand-muted/10">
          <p className="text-xs font-sans text-brand-muted">Showing {products.length} of {MOCK_PRODUCTS.length}</p>
          <div className="flex items-center gap-1">
            <button className="px-3 py-1.5 ghost-stroke rounded text-xs font-sans text-brand-dark hover:bg-brand-accent">Previous</button>
            <button className="px-3 py-1.5 bg-brand-primary text-white rounded text-xs font-sans">1</button>
            <button className="px-3 py-1.5 ghost-stroke rounded text-xs font-sans text-brand-dark hover:bg-brand-accent">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}