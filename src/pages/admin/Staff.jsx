import React from 'react';
import { Plus, Edit, Trash2, Shield, ShieldCheck, ShieldAlert } from 'lucide-react';

const MOCK_STAFF = [
  { id: '1', name: 'Admin User', email: 'admin@aurelia.com', role: 'Admin', permissions: ['all'], status: 'active' },
  { id: '2', name: 'Sarah M.', email: 'sarah@aurelia.com', role: 'Staff', permissions: ['orders', 'products', 'reviews'], status: 'active' },
  { id: '3', name: 'David K.', email: 'david@aurelia.com', role: 'Staff', permissions: ['orders', 'customers'], status: 'active' },
  { id: '4', name: 'Priya S.', email: 'priya@aurelia.com', role: 'Staff', permissions: ['products', 'categories', 'banners'], status: 'inactive' },
];

const ALL_PERMISSIONS = ['orders', 'products', 'categories', 'brands', 'customers', 'reviews', 'coupons', 'banners', 'settings', 'analytics'];

export default function AdminStaff() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-2xl text-brand-dark">Staff & Roles</h1>
          <p className="font-sans text-sm text-brand-muted mt-1">Manage team access and permissions</p>
        </div>
        <button className="flex items-center gap-2 bg-brand-primary text-white font-sans text-xs tracking-wider uppercase px-5 py-2.5 rounded-sm hover:bg-brand-dark transition-colors">
          <Plus size={14} /> Invite Staff
        </button>
      </div>

      {/* Staff list */}
      <div className="space-y-3">
        {MOCK_STAFF.map(staff => (
          <div key={staff.id} className="ghost-stroke rounded-lg p-5 bg-white/50 hover-expand">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-brand-accent rounded-full flex items-center justify-center">
                  <span className="text-xs font-sans font-semibold text-brand-primary">{staff.name.split(' ').map(n => n[0]).join('')}</span>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-sans text-sm font-medium text-brand-dark">{staff.name}</p>
                    {staff.role === 'Admin' ? <ShieldCheck size={14} className="text-brand-primary" /> : <Shield size={14} className="text-brand-muted" />}
                  </div>
                  <p className="font-sans text-xs text-brand-muted">{staff.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`text-[10px] font-sans font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                  staff.status === 'active' ? 'bg-green-50 text-green-600' : 'bg-gray-100 text-gray-500'
                }`}>
                  {staff.status}
                </span>
                <button className="p-1.5 text-brand-muted hover:text-brand-primary transition-colors"><Edit size={14} /></button>
                <button className="p-1.5 text-brand-muted hover:text-red-500 transition-colors"><Trash2 size={14} /></button>
              </div>
            </div>
            {/* Permissions */}
            <div className="mt-3 flex flex-wrap gap-2">
              {staff.permissions[0] === 'all' ? (
                <span className="text-[10px] font-sans font-medium bg-brand-primary/10 text-brand-primary px-2.5 py-1 rounded-full">Full Access</span>
              ) : (
                staff.permissions.map(perm => (
                  <span key={perm} className="text-[10px] font-sans font-medium bg-brand-accent/50 text-brand-dark px-2.5 py-1 rounded-full capitalize">{perm}</span>
                ))
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Permission matrix */}
      <div className="ghost-stroke rounded-lg p-6 bg-white/50">
        <h3 className="font-sans text-sm font-semibold text-brand-dark mb-4">Permission Matrix</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-brand-muted/10">
                <th className="text-left py-3 text-xs font-sans font-semibold text-brand-muted uppercase tracking-wider">Module</th>
                <th className="text-center py-3 text-xs font-sans font-semibold text-brand-muted uppercase tracking-wider">View</th>
                <th className="text-center py-3 text-xs font-sans font-semibold text-brand-muted uppercase tracking-wider">Create</th>
                <th className="text-center py-3 text-xs font-sans font-semibold text-brand-muted uppercase tracking-wider">Edit</th>
                <th className="text-center py-3 text-xs font-sans font-semibold text-brand-muted uppercase tracking-wider">Delete</th>
              </tr>
            </thead>
            <tbody>
              {ALL_PERMISSIONS.map(perm => (
                <tr key={perm} className="border-b border-brand-muted/5">
                  <td className="py-3 font-sans text-sm text-brand-dark capitalize">{perm}</td>
                  {['view', 'create', 'edit', 'delete'].map(action => (
                    <td key={action} className="py-3 text-center">
                      <input type="checkbox" defaultChecked className="accent-brand-primary" />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}