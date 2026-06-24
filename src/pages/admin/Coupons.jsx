import React, { useState } from 'react';
import { Plus, Edit, Trash2, Tag } from 'lucide-react';

const MOCK_COUPONS = [
  { id: '1', code: 'WELCOME20', type: 'percentage', value: 20, minOrder: 100, maxUses: 500, used: 342, start: '2024-01-01', end: '2025-01-01', active: true },
  { id: '2', code: 'LUXURY50', type: 'fixed_usd', value: 50, minOrder: 300, maxUses: 100, used: 67, start: '2024-06-01', end: '2024-12-31', active: true },
  { id: '3', code: 'HOLIDAY15', type: 'percentage', value: 15, minOrder: 50, maxUses: 1000, used: 890, start: '2024-12-01', end: '2024-12-31', active: false },
];

export default function AdminCoupons() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-2xl text-brand-dark">Coupons</h1>
          <p className="font-sans text-sm text-brand-muted mt-1">Manage discount codes</p>
        </div>
        <button onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 bg-brand-primary text-white font-sans text-xs tracking-wider uppercase px-5 py-2.5 rounded-sm hover:bg-brand-dark transition-colors">
          <Plus size={14} /> Create Coupon
        </button>
      </div>

      {showForm && (
        <div className="ghost-stroke rounded-lg p-6 bg-white/50">
          <h3 className="font-sans text-sm font-semibold text-brand-dark mb-4">New Coupon</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-sans text-brand-muted uppercase tracking-wider mb-2">Code</label>
              <input placeholder="e.g. SUMMER25" className="w-full px-4 py-2.5 bg-transparent ghost-stroke rounded-sm font-sans text-sm focus:outline-none focus:border-brand-primary" />
            </div>
            <div>
              <label className="block text-xs font-sans text-brand-muted uppercase tracking-wider mb-2">Discount Type</label>
              <select className="w-full px-4 py-2.5 bg-transparent ghost-stroke rounded-sm font-sans text-sm focus:outline-none focus:border-brand-primary">
                <option>Percentage</option>
                <option>Fixed (USD)</option>
                <option>Fixed (LKR)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-sans text-brand-muted uppercase tracking-wider mb-2">Value</label>
              <input type="number" placeholder="25" className="w-full px-4 py-2.5 bg-transparent ghost-stroke rounded-sm font-sans text-sm focus:outline-none focus:border-brand-primary" />
            </div>
            <div>
              <label className="block text-xs font-sans text-brand-muted uppercase tracking-wider mb-2">Min Order (USD)</label>
              <input type="number" placeholder="0" className="w-full px-4 py-2.5 bg-transparent ghost-stroke rounded-sm font-sans text-sm focus:outline-none focus:border-brand-primary" />
            </div>
            <div>
              <label className="block text-xs font-sans text-brand-muted uppercase tracking-wider mb-2">Max Uses</label>
              <input type="number" placeholder="0 = unlimited" className="w-full px-4 py-2.5 bg-transparent ghost-stroke rounded-sm font-sans text-sm focus:outline-none focus:border-brand-primary" />
            </div>
            <div>
              <label className="block text-xs font-sans text-brand-muted uppercase tracking-wider mb-2">Start Date</label>
              <input type="date" className="w-full px-4 py-2.5 bg-transparent ghost-stroke rounded-sm font-sans text-sm focus:outline-none focus:border-brand-primary" />
            </div>
            <div>
              <label className="block text-xs font-sans text-brand-muted uppercase tracking-wider mb-2">End Date</label>
              <input type="date" className="w-full px-4 py-2.5 bg-transparent ghost-stroke rounded-sm font-sans text-sm focus:outline-none focus:border-brand-primary" />
            </div>
          </div>
          <div className="mt-4 flex gap-3">
            <button className="px-6 py-2.5 bg-brand-dark text-white font-sans text-xs tracking-wider uppercase rounded-sm hover:bg-brand-primary transition-colors">Save</button>
            <button onClick={() => setShowForm(false)} className="px-6 py-2.5 ghost-stroke text-brand-dark font-sans text-xs tracking-wider uppercase rounded-sm hover:bg-brand-accent transition-colors">Cancel</button>
          </div>
        </div>
      )}

      {/* Coupons table */}
      <div className="ghost-stroke rounded-lg bg-white/50 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-brand-accent/20">
                <th className="text-left px-4 py-3 text-xs font-sans font-semibold text-brand-muted uppercase tracking-wider">Code</th>
                <th className="text-left px-4 py-3 text-xs font-sans font-semibold text-brand-muted uppercase tracking-wider">Discount</th>
                <th className="text-right px-4 py-3 text-xs font-sans font-semibold text-brand-muted uppercase tracking-wider">Min Order</th>
                <th className="text-center px-4 py-3 text-xs font-sans font-semibold text-brand-muted uppercase tracking-wider">Usage</th>
                <th className="text-left px-4 py-3 text-xs font-sans font-semibold text-brand-muted uppercase tracking-wider">Valid Until</th>
                <th className="text-center px-4 py-3 text-xs font-sans font-semibold text-brand-muted uppercase tracking-wider">Status</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {MOCK_COUPONS.map(coupon => (
                <tr key={coupon.id} className="border-b border-brand-muted/5 hover:bg-brand-accent/10 hover-expand">
                  <td className="px-4 py-3">
                    <span className="flex items-center gap-2 font-sans text-sm font-medium text-brand-dark">
                      <Tag size={14} className="text-brand-primary" /> {coupon.code}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-sans text-sm text-brand-dark">
                    {coupon.type === 'percentage' ? `${coupon.value}%` : `$${coupon.value}`}
                  </td>
                  <td className="px-4 py-3 font-sans text-sm text-brand-muted text-right">${coupon.minOrder}</td>
                  <td className="px-4 py-3 text-center font-sans text-sm text-brand-muted">{coupon.used}/{coupon.maxUses}</td>
                  <td className="px-4 py-3 font-sans text-sm text-brand-muted">{coupon.end}</td>
                  <td className="px-4 py-3 text-center">
                    <span className={`text-[10px] font-sans font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                      coupon.active ? 'bg-green-50 text-green-600' : 'bg-gray-100 text-gray-500'
                    }`}>
                      {coupon.active ? 'Active' : 'Expired'}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <button className="p-1.5 text-brand-muted hover:text-brand-primary transition-colors"><Edit size={14} /></button>
                      <button className="p-1.5 text-brand-muted hover:text-red-500 transition-colors"><Trash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}