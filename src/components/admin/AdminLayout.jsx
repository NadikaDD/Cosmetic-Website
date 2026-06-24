import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, Package, ShoppingCart, Users, Star, Tag, Image, Settings,
  BarChart3, DollarSign, Shield, Bell, Database, Search, ChevronLeft, Menu, LogOut
} from 'lucide-react';

const NAV_ITEMS = [
  { section: 'Overview', items: [
    { label: 'Dashboard', path: '/admin', icon: LayoutDashboard },
    { label: 'Analytics', path: '/admin/analytics', icon: BarChart3 },
  ]},
  { section: 'Catalog', items: [
    { label: 'Products', path: '/admin/products', icon: Package },
    { label: 'Categories', path: '/admin/categories', icon: Tag },
    { label: 'Brands', path: '/admin/brands', icon: Star },
    { label: 'Banners', path: '/admin/banners', icon: Image },
  ]},
  { section: 'Operations', items: [
    { label: 'Orders', path: '/admin/orders', icon: ShoppingCart },
    { label: 'Customers', path: '/admin/customers', icon: Users },
    { label: 'Reviews', path: '/admin/reviews', icon: Star },
    { label: 'Coupons', path: '/admin/coupons', icon: Tag },
  ]},
  { section: 'Settings', items: [
    { label: 'Currency', path: '/admin/currency', icon: DollarSign },
    { label: 'Staff & Roles', path: '/admin/staff', icon: Shield },
    { label: 'SEO', path: '/admin/seo', icon: Search },
    { label: 'Notifications', path: '/admin/notifications', icon: Bell },
    { label: 'Backup', path: '/admin/backup', icon: Database },
    { label: 'Settings', path: '/admin/settings', icon: Settings },
  ]},
];

export default function AdminLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const Sidebar = ({ mobile = false }) => (
    <div className={`h-full flex flex-col bg-brand-dark text-white ${mobile ? '' : collapsed ? 'w-16' : 'w-60'} transition-all duration-300`}>
      {/* Header */}
      <div className="flex items-center justify-between px-4 h-16 border-b border-white/10">
        {!collapsed && <span className="font-serif text-lg tracking-wider">AURÉLIA</span>}
        <button onClick={() => mobile ? setMobileOpen(false) : setCollapsed(!collapsed)} className="p-1.5 hover:bg-white/10 rounded transition-colors">
          {collapsed ? <Menu size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-6">
        {NAV_ITEMS.map(section => (
          <div key={section.section}>
            {!collapsed && (
              <p className="px-3 mb-2 text-[10px] font-sans font-semibold text-white/30 uppercase tracking-[0.2em]">
                {section.section}
              </p>
            )}
            <div className="space-y-0.5">
              {section.items.map(item => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => mobile && setMobileOpen(false)}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-sans transition-all ${
                      isActive
                        ? 'bg-brand-primary/20 text-brand-primary'
                        : 'text-white/60 hover:text-white hover:bg-white/5'
                    }`}
                    title={collapsed ? item.label : undefined}
                  >
                    <item.icon size={18} />
                    {!collapsed && <span>{item.label}</span>}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="border-t border-white/10 p-4">
        <Link to="/" className="flex items-center gap-3 text-sm font-sans text-white/40 hover:text-white transition-colors">
          <LogOut size={16} />
          {!collapsed && <span>Back to Store</span>}
        </Link>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-brand-base overflow-hidden">
      {/* Desktop sidebar */}
      <div className="hidden lg:block flex-shrink-0">
        <Sidebar />
      </div>

      {/* Mobile sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 w-60 z-10">
            <Sidebar mobile />
          </div>
        </div>
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="h-16 flex items-center justify-between px-6 border-b border-brand-muted/10 bg-white/50 flex-shrink-0">
          <button onClick={() => setMobileOpen(true)} className="lg:hidden p-2 text-brand-dark">
            <Menu size={20} />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-brand-accent rounded-full flex items-center justify-center">
              <span className="text-xs font-sans font-semibold text-brand-primary">A</span>
            </div>
            <span className="text-sm font-sans font-medium text-brand-dark hidden sm:block">Admin</span>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}