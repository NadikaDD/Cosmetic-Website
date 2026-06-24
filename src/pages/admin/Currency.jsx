import React, { useState } from 'react';
import { DollarSign, RefreshCw, Save } from 'lucide-react';

export default function AdminCurrency() {
  const [rate, setRate] = useState('325.50');
  const [autoUpdate, setAutoUpdate] = useState(false);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl text-brand-dark">Currency Settings</h1>
        <p className="font-sans text-sm text-brand-muted mt-1">Manage exchange rates between USD and LKR</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="ghost-stroke rounded-lg p-6 bg-white/50">
          <h3 className="font-sans text-sm font-semibold text-brand-dark mb-6">Exchange Rate</h3>
          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1">
              <label className="block text-xs font-sans text-brand-muted uppercase tracking-wider mb-2">1 USD equals</label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  value={rate}
                  onChange={e => setRate(e.target.value)}
                  className="flex-1 px-4 py-3 bg-transparent ghost-stroke rounded-sm font-sans text-lg font-medium focus:outline-none focus:border-brand-primary"
                  step="0.01"
                />
                <span className="font-sans text-sm font-medium text-brand-muted">LKR</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 mb-6 p-4 bg-brand-accent/20 rounded-sm">
            <DollarSign size={18} className="text-brand-primary" />
            <div>
              <p className="font-sans text-sm text-brand-dark">Preview: $100.00 = Rs. {(100 * parseFloat(rate || 0)).toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
              <p className="font-sans text-xs text-brand-muted">This rate applies to all prices displayed on the store</p>
            </div>
          </div>

          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="font-sans text-sm text-brand-dark">Auto-update rate</p>
              <p className="font-sans text-xs text-brand-muted">Fetch live exchange rates daily</p>
            </div>
            <button onClick={() => setAutoUpdate(!autoUpdate)}
              className={`relative w-10 h-5 rounded-full transition-colors ${autoUpdate ? 'bg-brand-primary' : 'bg-brand-muted/30'}`}>
              <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform ${autoUpdate ? 'translate-x-5' : 'translate-x-0.5'}`} />
            </button>
          </div>

          <button className="flex items-center gap-2 bg-brand-dark text-white font-sans text-xs tracking-wider uppercase px-6 py-3 rounded-sm hover:bg-brand-primary transition-colors">
            <Save size={14} /> Save Rate
          </button>
        </div>

        <div className="ghost-stroke rounded-lg p-6 bg-white/50">
          <h3 className="font-sans text-sm font-semibold text-brand-dark mb-4">Rate History</h3>
          <div className="space-y-3">
            {[
              { date: 'Dec 22, 2024', rate: '325.50' },
              { date: 'Dec 15, 2024', rate: '324.80' },
              { date: 'Dec 8, 2024', rate: '326.20' },
              { date: 'Dec 1, 2024', rate: '323.90' },
              { date: 'Nov 24, 2024', rate: '322.10' },
            ].map((entry, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-brand-muted/10 last:border-0">
                <span className="font-sans text-sm text-brand-muted">{entry.date}</span>
                <span className="font-sans text-sm font-medium text-brand-dark">1 USD = {entry.rate} LKR</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}