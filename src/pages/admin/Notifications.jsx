import React from 'react';
import { Bell, Mail, Save } from 'lucide-react';

export default function AdminNotifications() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl text-brand-dark">Notifications</h1>
        <p className="font-sans text-sm text-brand-muted mt-1">Manage email and system notifications</p>
      </div>

      <div className="ghost-stroke rounded-lg p-6 bg-white/50">
        <h3 className="font-sans text-sm font-semibold text-brand-dark mb-4 flex items-center gap-2"><Mail size={16} className="text-brand-primary" /> Email Notifications</h3>
        <div className="space-y-4">
          {[
            { label: 'Order Confirmation', desc: 'Send to customer after checkout', checked: true },
            { label: 'Shipping Update', desc: 'Notify customer when order ships', checked: true },
            { label: 'New Order Alert', desc: 'Send to admin on new orders', checked: true },
            { label: 'Low Stock Alert', desc: 'Alert admin when stock falls below threshold', checked: true },
            { label: 'Review Submitted', desc: 'Notify admin of new product reviews', checked: false },
            { label: 'Abandoned Cart', desc: 'Remind customer about items in cart', checked: false },
          ].map((item, i) => (
            <div key={i} className="flex items-center justify-between py-2 border-b border-brand-muted/5 last:border-0">
              <div>
                <p className="font-sans text-sm text-brand-dark">{item.label}</p>
                <p className="font-sans text-xs text-brand-muted">{item.desc}</p>
              </div>
              <button className={`relative w-10 h-5 rounded-full transition-colors ${item.checked ? 'bg-brand-primary' : 'bg-brand-muted/30'}`}>
                <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform ${item.checked ? 'translate-x-5' : 'translate-x-0.5'}`} />
              </button>
            </div>
          ))}
        </div>
      </div>

      <button className="flex items-center gap-2 bg-brand-dark text-white font-sans text-xs tracking-wider uppercase px-6 py-3 rounded-sm hover:bg-brand-primary transition-colors">
        <Save size={14} /> Save Preferences
      </button>
    </div>
  );
}