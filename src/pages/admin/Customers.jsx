import React from 'react';
import { Search, Eye, Mail } from 'lucide-react';

const MOCK_CUSTOMERS = [
  { id: '1', name: 'Amelia Hartford', email: 'amelia@example.com', orders: 5, spent: 3420, joined: '2024-06-15', status: 'active' },
  { id: '2', name: 'James Chen', email: 'james@example.com', orders: 3, spent: 1275, joined: '2024-08-22', status: 'active' },
  { id: '3', name: 'Sophia Perera', email: 'sophia@example.com', orders: 7, spent: 5890, joined: '2024-03-10', status: 'active' },
  { id: '4', name: 'William Foster', email: 'william@example.com', orders: 2, spent: 760, joined: '2024-10-01', status: 'active' },
  { id: '5', name: 'Natasha de Silva', email: 'natasha@example.com', orders: 4, spent: 2180, joined: '2024-07-18', status: 'inactive' },
];

export default function AdminCustomers() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl text-brand-dark">Customers</h1>
        <p className="font-sans text-sm text-brand-muted mt-1">{MOCK_CUSTOMERS.length} registered customers</p>
      </div>

      <div className="relative max-w-sm">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted" />
        <input placeholder="Search customers..." className="w-full pl-10 pr-4 py-2.5 bg-transparent ghost-stroke rounded-sm font-sans text-sm focus:outline-none focus:border-brand-primary" />
      </div>

      <div className="ghost-stroke rounded-lg bg-white/50 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-brand-accent/20">
                <th className="text-left px-4 py-3 text-xs font-sans font-semibold text-brand-muted uppercase tracking-wider">Customer</th>
                <th className="text-right px-4 py-3 text-xs font-sans font-semibold text-brand-muted uppercase tracking-wider">Orders</th>
                <th className="text-right px-4 py-3 text-xs font-sans font-semibold text-brand-muted uppercase tracking-wider">Total Spent</th>
                <th className="text-left px-4 py-3 text-xs font-sans font-semibold text-brand-muted uppercase tracking-wider">Joined</th>
                <th className="text-center px-4 py-3 text-xs font-sans font-semibold text-brand-muted uppercase tracking-wider">Status</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {MOCK_CUSTOMERS.map(customer => (
                <tr key={customer.id} className="border-b border-brand-muted/5 hover:bg-brand-accent/10 hover-expand">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-brand-accent rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-xs font-sans font-semibold text-brand-primary">{customer.name.split(' ').map(n => n[0]).join('')}</span>
                      </div>
                      <div>
                        <p className="font-sans text-sm font-medium text-brand-dark">{customer.name}</p>
                        <p className="font-sans text-xs text-brand-muted">{customer.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 font-sans text-sm text-brand-dark text-right">{customer.orders}</td>
                  <td className="px-4 py-3 font-sans text-sm font-medium text-brand-dark text-right">${customer.spent.toLocaleString()}</td>
                  <td className="px-4 py-3 font-sans text-sm text-brand-muted">{customer.joined}</td>
                  <td className="px-4 py-3 text-center">
                    <span className={`text-[10px] font-sans font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                      customer.status === 'active' ? 'bg-green-50 text-green-600' : 'bg-gray-100 text-gray-500'
                    }`}>
                      {customer.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <button className="p-1.5 text-brand-muted hover:text-brand-primary transition-colors" aria-label="View"><Eye size={14} /></button>
                      <button className="p-1.5 text-brand-muted hover:text-brand-primary transition-colors" aria-label="Email"><Mail size={14} /></button>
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