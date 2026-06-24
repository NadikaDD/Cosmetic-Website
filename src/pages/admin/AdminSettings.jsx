import React, { useState } from 'react';
import { Save, Globe, Bell, Database, Search, Shield } from 'lucide-react';

export default function AdminSettings() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl text-brand-dark">Settings</h1>
        <p className="font-sans text-sm text-brand-muted mt-1">General store configuration</p>
      </div>

      <div className="space-y-6">
        {/* General */}
        <div className="ghost-stroke rounded-lg p-6 bg-white/50">
          <h3 className="font-sans text-sm font-semibold text-brand-dark mb-4 flex items-center gap-2"><Globe size={16} className="text-brand-primary" /> General</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-sans text-brand-muted uppercase tracking-wider mb-2">Store Name</label>
              <input defaultValue="Aurélia" className="w-full px-4 py-2.5 bg-transparent ghost-stroke rounded-sm font-sans text-sm focus:outline-none focus:border-brand-primary" />
            </div>
            <div>
              <label className="block text-xs font-sans text-brand-muted uppercase tracking-wider mb-2">Store Email</label>
              <input defaultValue="hello@aurelia.com" className="w-full px-4 py-2.5 bg-transparent ghost-stroke rounded-sm font-sans text-sm focus:outline-none focus:border-brand-primary" />
            </div>
            <div>
              <label className="block text-xs font-sans text-brand-muted uppercase tracking-wider mb-2">Phone</label>
              <input defaultValue="+94 11 234 5678" className="w-full px-4 py-2.5 bg-transparent ghost-stroke rounded-sm font-sans text-sm focus:outline-none focus:border-brand-primary" />
            </div>
            <div>
              <label className="block text-xs font-sans text-brand-muted uppercase tracking-wider mb-2">Default Currency</label>
              <select className="w-full px-4 py-2.5 bg-transparent ghost-stroke rounded-sm font-sans text-sm focus:outline-none focus:border-brand-primary">
                <option>USD</option>
                <option>LKR</option>
              </select>
            </div>
          </div>
        </div>

        {/* Maintenance */}
        <div className="ghost-stroke rounded-lg p-6 bg-white/50">
          <h3 className="font-sans text-sm font-semibold text-brand-dark mb-4 flex items-center gap-2"><Shield size={16} className="text-brand-primary" /> System</h3>
          <div className="space-y-4">
            {[
              { label: 'Maintenance Mode', desc: 'Disable storefront access for maintenance', checked: false },
              { label: 'Allow Guest Checkout', desc: 'Let customers purchase without an account', checked: true },
              { label: 'Enable Reviews', desc: 'Allow customers to leave product reviews', checked: true },
              { label: 'Show Stock Count', desc: 'Display remaining stock on product pages', checked: true },
            ].map((toggle, i) => (
              <div key={i} className="flex items-center justify-between py-2">
                <div>
                  <p className="font-sans text-sm text-brand-dark">{toggle.label}</p>
                  <p className="font-sans text-xs text-brand-muted">{toggle.desc}</p>
                </div>
                <button className={`relative w-10 h-5 rounded-full transition-colors ${toggle.checked ? 'bg-brand-primary' : 'bg-brand-muted/30'}`}>
                  <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform ${toggle.checked ? 'translate-x-5' : 'translate-x-0.5'}`} />
                </button>
              </div>
            ))}
          </div>
        </div>

        <button className="flex items-center gap-2 bg-brand-dark text-white font-sans text-xs tracking-wider uppercase px-6 py-3 rounded-sm hover:bg-brand-primary transition-colors">
          <Save size={14} /> Save Settings
        </button>
      </div>
    </div>
  );
}