import React, { useState } from 'react';
import { Search, Filter, Eye, Printer, Truck } from 'lucide-react';
import { MOCK_ORDERS } from '@/lib/mockData';

const STATUSES = ['all', 'pending', 'processing', 'shipped', 'delivered', 'cancelled'];

export default function AdminOrders() {
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');

  const orders = MOCK_ORDERS
    .filter(o => statusFilter === 'all' || o.status === statusFilter)
    .filter(o => o.order_number.toLowerCase().includes(search.toLowerCase()) || o.customer_name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl text-brand-dark">Orders</h1>
        <p className="font-sans text-sm text-brand-muted mt-1">{MOCK_ORDERS.length} total orders</p>
      </div>

      {/* Status tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {STATUSES.map(s => (
          <button
            key={s}
            onClick={() => setStatusFilter(s)}
            className={`px-4 py-2 rounded-full text-xs font-sans font-medium capitalize transition-all whitespace-nowrap ${
              statusFilter === s ? 'bg-brand-dark text-white' : 'ghost-stroke text-brand-dark hover:bg-brand-accent'
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted" />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by order # or customer..."
          className="w-full pl-10 pr-4 py-2.5 bg-transparent ghost-stroke rounded-sm font-sans text-sm focus:outline-none focus:border-brand-primary" />
      </div>

      {/* Table */}
      <div className="ghost-stroke rounded-lg bg-white/50 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-brand-accent/20">
                <th className="text-left px-4 py-3 text-xs font-sans font-semibold text-brand-muted uppercase tracking-wider">Order</th>
                <th className="text-left px-4 py-3 text-xs font-sans font-semibold text-brand-muted uppercase tracking-wider">Customer</th>
                <th className="text-left px-4 py-3 text-xs font-sans font-semibold text-brand-muted uppercase tracking-wider">Date</th>
                <th className="text-left px-4 py-3 text-xs font-sans font-semibold text-brand-muted uppercase tracking-wider">Currency</th>
                <th className="text-right px-4 py-3 text-xs font-sans font-semibold text-brand-muted uppercase tracking-wider">Total</th>
                <th className="text-center px-4 py-3 text-xs font-sans font-semibold text-brand-muted uppercase tracking-wider">Status</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {orders.map(order => (
                <tr key={order.id} className="border-b border-brand-muted/5 hover:bg-brand-accent/10 hover-expand">
                  <td className="px-4 py-3 font-sans text-sm font-medium text-brand-dark">{order.order_number}</td>
                  <td className="px-4 py-3">
                    <p className="font-sans text-sm text-brand-dark">{order.customer_name}</p>
                    <p className="font-sans text-xs text-brand-muted">{order.customer_email}</p>
                  </td>
                  <td className="px-4 py-3 font-sans text-sm text-brand-muted">{order.created_date}</td>
                  <td className="px-4 py-3 font-sans text-xs font-medium text-brand-dark">{order.currency_used}</td>
                  <td className="px-4 py-3 font-sans text-sm font-medium text-brand-dark text-right">
                    {order.currency_used === 'USD' ? `$${order.total_usd.toLocaleString()}` : `Rs.${order.total_lkr.toLocaleString()}`}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className={`text-[10px] font-sans font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                      order.status === 'delivered' ? 'bg-green-50 text-green-600' :
                      order.status === 'shipped' ? 'bg-blue-50 text-blue-600' :
                      order.status === 'processing' ? 'bg-amber-50 text-amber-600' :
                      order.status === 'cancelled' ? 'bg-red-50 text-red-600' :
                      'bg-brand-accent text-brand-primary'
                    }`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <button className="p-1.5 text-brand-muted hover:text-brand-primary transition-colors" aria-label="View"><Eye size={14} /></button>
                      <button className="p-1.5 text-brand-muted hover:text-brand-primary transition-colors" aria-label="Print"><Printer size={14} /></button>
                      <button className="p-1.5 text-brand-muted hover:text-blue-500 transition-colors" aria-label="Track"><Truck size={14} /></button>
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