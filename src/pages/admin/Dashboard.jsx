import React from 'react';
import { TrendingUp, TrendingDown, ShoppingCart, Users, DollarSign, Package, AlertTriangle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { ADMIN_STATS, MOCK_ORDERS, MOCK_PRODUCTS } from '@/lib/mockData';

const KPI_CARDS = [
  { label: 'Total Revenue', value: `$${ADMIN_STATS.totalRevenue.toLocaleString()}`, change: ADMIN_STATS.revenueGrowth, icon: DollarSign },
  { label: 'Total Orders', value: ADMIN_STATS.totalOrders, change: ADMIN_STATS.orderGrowth, icon: ShoppingCart },
  { label: 'Active Customers', value: ADMIN_STATS.activeCustomers.toLocaleString(), change: ADMIN_STATS.customerGrowth, icon: Users },
  { label: 'Avg Order Value', value: `$${ADMIN_STATS.avgOrderValue.toFixed(2)}`, change: 5.1, icon: Package },
];

const PIE_COLORS = ['#C89B7B', '#F6D8D5', '#2B2B2B', '#8B8B8B', '#FAF7F2', '#E8C5A8'];

export default function AdminDashboard() {
  const lowStock = MOCK_PRODUCTS.filter(p => p.stock <= 10);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-serif text-2xl text-brand-dark">Dashboard</h1>
        <p className="font-sans text-sm text-brand-muted mt-1">Welcome back. Here's your business overview.</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {KPI_CARDS.map(kpi => (
          <div key={kpi.label} className="bg-brand-dark rounded-lg p-5 text-white">
            <div className="flex items-center justify-between mb-4">
              <kpi.icon size={18} className="text-brand-primary" />
              <div className={`flex items-center gap-1 text-xs font-sans ${kpi.change > 0 ? 'text-green-400' : 'text-red-400'}`}>
                {kpi.change > 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                {Math.abs(kpi.change)}%
              </div>
            </div>
            <p className="font-serif text-2xl text-white mb-1">{kpi.value}</p>
            <p className="font-sans text-xs text-white/50">{kpi.label}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Revenue chart */}
        <div className="lg:col-span-2 ghost-stroke rounded-lg p-6 bg-white/50">
          <h3 className="font-sans text-sm font-semibold text-brand-dark mb-6">Monthly Revenue (USD)</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={ADMIN_STATS.monthlyRevenue}>
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#8B8B8B' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#8B8B8B' }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v/1000)}k`} />
              <Tooltip
                contentStyle={{ background: '#2B2B2B', border: 'none', borderRadius: 8, color: '#fff', fontSize: 12 }}
                formatter={(value) => [`$${value.toLocaleString()}`, 'Revenue']}
              />
              <Bar dataKey="usd" fill="#C89B7B" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Category breakdown */}
        <div className="ghost-stroke rounded-lg p-6 bg-white/50">
          <h3 className="font-sans text-sm font-semibold text-brand-dark mb-6">Sales by Category</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={ADMIN_STATS.categoryBreakdown} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" paddingAngle={3}>
                {ADMIN_STATS.categoryBreakdown.map((_, i) => (
                  <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: '#2B2B2B', border: 'none', borderRadius: 8, color: '#fff', fontSize: 12 }} formatter={(v) => [`${v}%`]} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-4">
            {ADMIN_STATS.categoryBreakdown.map((cat, i) => (
              <div key={cat.name} className="flex items-center justify-between text-xs font-sans">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: PIE_COLORS[i] }} />
                  <span className="text-brand-dark">{cat.name}</span>
                </div>
                <span className="text-brand-muted">{cat.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent orders */}
        <div className="ghost-stroke rounded-lg p-6 bg-white/50">
          <h3 className="font-sans text-sm font-semibold text-brand-dark mb-4">Recent Orders</h3>
          <div className="space-y-3">
            {MOCK_ORDERS.map(order => (
              <div key={order.id} className="flex items-center justify-between py-2.5 border-b border-brand-muted/10 last:border-0">
                <div>
                  <p className="font-sans text-sm font-medium text-brand-dark">{order.order_number}</p>
                  <p className="font-sans text-xs text-brand-muted">{order.customer_name}</p>
                </div>
                <div className="text-right">
                  <p className="font-sans text-sm font-medium text-brand-dark">${order.total_usd.toLocaleString()}</p>
                  <span className={`text-[10px] font-sans font-semibold uppercase tracking-wider ${
                    order.status === 'delivered' ? 'text-green-500' :
                    order.status === 'shipped' ? 'text-blue-500' :
                    order.status === 'processing' ? 'text-amber-500' :
                    'text-brand-primary'
                  }`}>
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Low stock */}
        <div className="ghost-stroke rounded-lg p-6 bg-white/50">
          <h3 className="font-sans text-sm font-semibold text-brand-dark mb-4 flex items-center gap-2">
            <AlertTriangle size={14} className="text-amber-500" /> Low Stock Alerts
          </h3>
          <div className="space-y-3">
            {lowStock.map(product => (
              <div key={product.id} className="flex items-center justify-between py-2.5 border-b border-brand-muted/10 last:border-0">
                <div>
                  <p className="font-sans text-sm font-medium text-brand-dark">{product.name}</p>
                  <p className="font-sans text-xs text-brand-muted">SKU: {product.sku}</p>
                </div>
                <span className={`text-xs font-sans font-semibold px-2.5 py-1 rounded-full ${
                  product.stock <= 5 ? 'bg-red-50 text-red-600' : 'bg-amber-50 text-amber-600'
                }`}>
                  {product.stock} left
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top products */}
      <div className="ghost-stroke rounded-lg p-6 bg-white/50">
        <h3 className="font-sans text-sm font-semibold text-brand-dark mb-4">Top Selling Products</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-brand-muted/10">
                <th className="text-left py-3 text-xs font-sans font-semibold text-brand-muted uppercase tracking-wider">Product</th>
                <th className="text-right py-3 text-xs font-sans font-semibold text-brand-muted uppercase tracking-wider">Units Sold</th>
                <th className="text-right py-3 text-xs font-sans font-semibold text-brand-muted uppercase tracking-wider">Revenue</th>
              </tr>
            </thead>
            <tbody>
              {ADMIN_STATS.topProducts.map((product, i) => (
                <tr key={i} className="border-b border-brand-muted/5 hover:bg-brand-accent/20 hover-expand">
                  <td className="py-3 font-sans text-sm text-brand-dark">{product.name}</td>
                  <td className="py-3 font-sans text-sm text-brand-dark text-right">{product.sales}</td>
                  <td className="py-3 font-sans text-sm font-medium text-brand-dark text-right">${product.revenue.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}