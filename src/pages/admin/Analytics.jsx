import React, { useState } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { ADMIN_STATS } from '@/lib/mockData';

const RANGES = ['7 Days', '30 Days', '90 Days', '12 Months'];

export default function AdminAnalytics() {
  const [range, setRange] = useState('12 Months');
  const [currencyView, setCurrencyView] = useState('USD');

  const dailyData = [
    { date: 'Mon', orders: 12, visitors: 245, conversion: 4.9 },
    { date: 'Tue', orders: 18, visitors: 312, conversion: 5.8 },
    { date: 'Wed', orders: 15, visitors: 287, conversion: 5.2 },
    { date: 'Thu', orders: 22, visitors: 356, conversion: 6.2 },
    { date: 'Fri', orders: 28, visitors: 420, conversion: 6.7 },
    { date: 'Sat', orders: 35, visitors: 510, conversion: 6.9 },
    { date: 'Sun', orders: 20, visitors: 340, conversion: 5.9 },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-2xl text-brand-dark">Analytics & Reports</h1>
          <p className="font-sans text-sm text-brand-muted mt-1">Revenue and customer insights</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex ghost-stroke rounded-sm overflow-hidden">
            {['USD', 'LKR'].map(c => (
              <button
                key={c}
                onClick={() => setCurrencyView(c)}
                className={`px-4 py-2 text-xs font-sans font-medium transition-colors ${
                  currencyView === c ? 'bg-brand-primary text-white' : 'text-brand-dark hover:bg-brand-accent'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="flex ghost-stroke rounded-sm overflow-hidden">
            {RANGES.map(r => (
              <button
                key={r}
                onClick={() => setRange(r)}
                className={`px-3 py-2 text-xs font-sans font-medium transition-colors ${
                  range === r ? 'bg-brand-dark text-white' : 'text-brand-dark hover:bg-brand-accent'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Revenue trend */}
      <div className="ghost-stroke rounded-lg p-6 bg-white/50">
        <h3 className="font-sans text-sm font-semibold text-brand-dark mb-6">Revenue Trend ({currencyView})</h3>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={ADMIN_STATS.monthlyRevenue}>
            <defs>
              <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#C89B7B" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#C89B7B" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#8B8B8B' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#8B8B8B' }} axisLine={false} tickLine={false}
              tickFormatter={v => currencyView === 'USD' ? `$${(v/1000)}k` : `Rs.${(v/1000)}k`} />
            <Tooltip contentStyle={{ background: '#2B2B2B', border: 'none', borderRadius: 8, color: '#fff', fontSize: 12 }} />
            <Area type="monotone" dataKey={currencyView === 'USD' ? 'usd' : 'lkr'} stroke="#C89B7B" fill="url(#revenueGradient)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Orders chart */}
        <div className="ghost-stroke rounded-lg p-6 bg-white/50">
          <h3 className="font-sans text-sm font-semibold text-brand-dark mb-6">Daily Orders</h3>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={dailyData}>
              <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#8B8B8B' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#8B8B8B' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: '#2B2B2B', border: 'none', borderRadius: 8, color: '#fff', fontSize: 12 }} />
              <Bar dataKey="orders" fill="#C89B7B" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Conversion */}
        <div className="ghost-stroke rounded-lg p-6 bg-white/50">
          <h3 className="font-sans text-sm font-semibold text-brand-dark mb-6">Conversion Rate (%)</h3>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={dailyData}>
              <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#8B8B8B' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#8B8B8B' }} axisLine={false} tickLine={false} domain={[0, 10]} />
              <Tooltip contentStyle={{ background: '#2B2B2B', border: 'none', borderRadius: 8, color: '#fff', fontSize: 12 }} />
              <Line type="monotone" dataKey="conversion" stroke="#C89B7B" strokeWidth={2} dot={{ fill: '#C89B7B', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Customer acquisition */}
      <div className="ghost-stroke rounded-lg p-6 bg-white/50">
        <h3 className="font-sans text-sm font-semibold text-brand-dark mb-6">Customer Acquisition Sources</h3>
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          {[
            { source: 'Organic Search', value: 42, color: 'bg-brand-primary' },
            { source: 'Social Media', value: 28, color: 'bg-brand-accent' },
            { source: 'Direct', value: 15, color: 'bg-brand-dark' },
            { source: 'Referral', value: 10, color: 'bg-brand-muted' },
            { source: 'Email', value: 5, color: 'bg-brand-primary/50' },
          ].map(s => (
            <div key={s.source} className="text-center">
              <div className="relative w-16 h-16 mx-auto mb-3">
                <svg className="w-16 h-16 -rotate-90" viewBox="0 0 36 36">
                  <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none" stroke="#F6D8D5" strokeWidth="3" />
                  <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none" stroke="#C89B7B" strokeWidth="3" strokeDasharray={`${s.value}, 100`} />
                </svg>
                <span className="absolute inset-0 flex items-center justify-center text-sm font-sans font-semibold text-brand-dark">{s.value}%</span>
              </div>
              <p className="text-xs font-sans text-brand-muted">{s.source}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}