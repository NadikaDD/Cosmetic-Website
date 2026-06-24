import React, { useState } from 'react';
import { User, MapPin, Package, Star, LogOut, ChevronRight } from 'lucide-react';
import StarRating from '@/components/shared/StarRating';
import { useCurrency } from '@/lib/CurrencyContext';
import { MOCK_ORDERS, MOCK_REVIEWS } from '@/lib/mockData';

const TABS = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'addresses', label: 'Addresses', icon: MapPin },
  { id: 'orders', label: 'Orders', icon: Package },
  { id: 'reviews', label: 'Reviews', icon: Star },
];

export default function Account() {
  const [tab, setTab] = useState('profile');
  const { formatPrice } = useCurrency();

  return (
    <div className="max-w-ultra mx-auto px-6 lg:px-12 py-10 lg:py-16">
      <div className="mb-10">
        <h1 className="font-serif text-3xl text-brand-dark">My Account</h1>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        <aside className="lg:w-64 flex-shrink-0">
          <div className="ghost-stroke rounded-sm p-6 mb-4">
            <div className="w-14 h-14 bg-brand-accent rounded-full flex items-center justify-center mb-4">
              <User size={24} className="text-brand-primary" />
            </div>
            <p className="font-sans text-sm font-medium text-brand-dark">Amelia Hartford</p>
            <p className="font-sans text-xs text-brand-muted">amelia@example.com</p>
          </div>
          <nav className="space-y-1">
            {TABS.map(t => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-sm text-sm font-sans transition-all ${
                  tab === t.id ? 'bg-brand-accent text-brand-dark font-medium' : 'text-brand-muted hover:text-brand-dark hover:bg-brand-accent/30'
                }`}
              >
                <t.icon size={16} /> {t.label}
              </button>
            ))}
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-sm text-sm font-sans text-brand-muted hover:text-red-500 transition-colors">
              <LogOut size={16} /> Sign Out
            </button>
          </nav>
        </aside>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {tab === 'profile' && (
            <div className="ghost-stroke rounded-sm p-8">
              <h2 className="font-serif text-xl text-brand-dark mb-6">Profile Information</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-sans text-brand-muted uppercase tracking-wider mb-2">First Name</label>
                  <input defaultValue="Amelia" className="w-full px-4 py-3 bg-transparent ghost-stroke rounded-sm font-sans text-sm focus:outline-none focus:border-brand-primary" />
                </div>
                <div>
                  <label className="block text-xs font-sans text-brand-muted uppercase tracking-wider mb-2">Last Name</label>
                  <input defaultValue="Hartford" className="w-full px-4 py-3 bg-transparent ghost-stroke rounded-sm font-sans text-sm focus:outline-none focus:border-brand-primary" />
                </div>
                <div>
                  <label className="block text-xs font-sans text-brand-muted uppercase tracking-wider mb-2">Email</label>
                  <input defaultValue="amelia@example.com" className="w-full px-4 py-3 bg-transparent ghost-stroke rounded-sm font-sans text-sm focus:outline-none focus:border-brand-primary" />
                </div>
                <div>
                  <label className="block text-xs font-sans text-brand-muted uppercase tracking-wider mb-2">Phone</label>
                  <input defaultValue="+94 77 123 4567" className="w-full px-4 py-3 bg-transparent ghost-stroke rounded-sm font-sans text-sm focus:outline-none focus:border-brand-primary" />
                </div>
              </div>
              <button className="mt-6 px-8 py-3 bg-brand-dark text-white font-sans text-xs tracking-wider uppercase rounded-sm hover:bg-brand-primary transition-colors">
                Save Changes
              </button>
            </div>
          )}

          {tab === 'addresses' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-serif text-xl text-brand-dark">Saved Addresses</h2>
                <button className="px-4 py-2 ghost-stroke rounded-sm text-xs font-sans font-medium text-brand-dark hover:bg-brand-accent transition-colors">
                  Add New
                </button>
              </div>
              {[
                { label: 'Home', name: 'Amelia Hartford', address: '42 Temple Road, Colombo 03, Sri Lanka', phone: '+94 77 123 4567', default: true },
                { label: 'Work', name: 'Amelia Hartford', address: '15 Galle Face Center, Colombo 02, Sri Lanka', phone: '+94 77 123 4567', default: false },
              ].map((addr, i) => (
                <div key={i} className={`ghost-stroke rounded-sm p-6 ${addr.default ? 'border-brand-primary' : ''}`}>
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-sans text-sm font-medium text-brand-dark">{addr.label}</span>
                        {addr.default && <span className="text-[10px] font-sans bg-brand-accent text-brand-primary px-2 py-0.5 rounded-full">Default</span>}
                      </div>
                      <p className="font-sans text-sm text-brand-dark">{addr.name}</p>
                      <p className="font-sans text-sm text-brand-muted">{addr.address}</p>
                      <p className="font-sans text-xs text-brand-muted mt-1">{addr.phone}</p>
                    </div>
                    <button className="text-xs font-sans text-brand-primary hover:underline">Edit</button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === 'orders' && (
            <div>
              <h2 className="font-serif text-xl text-brand-dark mb-6">Order History</h2>
              <div className="space-y-4">
                {MOCK_ORDERS.map(order => (
                  <div key={order.id} className="ghost-stroke rounded-sm p-6 hover-expand">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <p className="font-sans text-sm font-medium text-brand-dark">{order.order_number}</p>
                        <p className="font-sans text-xs text-brand-muted">{order.created_date}</p>
                      </div>
                      <span className={`text-[10px] font-sans font-semibold uppercase tracking-wider px-3 py-1 rounded-full ${
                        order.status === 'delivered' ? 'bg-green-50 text-green-600' :
                        order.status === 'shipped' ? 'bg-blue-50 text-blue-600' :
                        order.status === 'processing' ? 'bg-amber-50 text-amber-600' :
                        'bg-brand-accent text-brand-primary'
                      }`}>
                        {order.status}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="font-sans text-sm text-brand-muted">
                        {JSON.parse(order.items).map(i => i.name).join(', ')}
                      </p>
                      <p className="font-sans text-sm font-semibold text-brand-dark">
                        {formatPrice(order.total_usd, order.total_lkr)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'reviews' && (
            <div>
              <h2 className="font-serif text-xl text-brand-dark mb-6">My Reviews</h2>
              <div className="space-y-4">
                {MOCK_REVIEWS.filter(r => r.is_verified_purchase).map(review => (
                  <div key={review.id} className="ghost-stroke rounded-sm p-6">
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-sans text-sm font-medium text-brand-dark">{review.product_name}</p>
                      <StarRating rating={review.rating} size={12} />
                    </div>
                    <p className="font-sans text-sm font-medium text-brand-dark mb-1">{review.title}</p>
                    <p className="font-sans text-sm text-brand-muted">{review.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}