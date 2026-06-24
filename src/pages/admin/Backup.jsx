import React from 'react';
import { Database, Download, Clock, CheckCircle, AlertTriangle } from 'lucide-react';

const BACKUPS = [
  { date: 'Dec 22, 2024 — 03:00 AM', size: '24.5 MB', status: 'success', type: 'Automatic' },
  { date: 'Dec 21, 2024 — 03:00 AM', size: '24.3 MB', status: 'success', type: 'Automatic' },
  { date: 'Dec 20, 2024 — 11:30 AM', size: '24.1 MB', status: 'success', type: 'Manual' },
  { date: 'Dec 19, 2024 — 03:00 AM', size: '23.9 MB', status: 'failed', type: 'Automatic' },
  { date: 'Dec 18, 2024 — 03:00 AM', size: '23.8 MB', status: 'success', type: 'Automatic' },
];

export default function AdminBackup() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl text-brand-dark">Database Backup</h1>
        <p className="font-sans text-sm text-brand-muted mt-1">System health and data protection</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <div className="ghost-stroke rounded-lg p-5 bg-white/50">
          <Database size={20} className="text-brand-primary mb-3" />
          <p className="font-sans text-xs text-brand-muted uppercase tracking-wider mb-1">Database Size</p>
          <p className="font-serif text-2xl text-brand-dark">24.5 MB</p>
        </div>
        <div className="ghost-stroke rounded-lg p-5 bg-white/50">
          <Clock size={20} className="text-brand-primary mb-3" />
          <p className="font-sans text-xs text-brand-muted uppercase tracking-wider mb-1">Last Backup</p>
          <p className="font-serif text-lg text-brand-dark">Dec 22, 2024</p>
        </div>
        <div className="ghost-stroke rounded-lg p-5 bg-white/50 flex items-center justify-center">
          <button className="flex items-center gap-2 bg-brand-primary text-white font-sans text-xs tracking-wider uppercase px-6 py-3 rounded-sm hover:bg-brand-dark transition-colors">
            <Database size={14} /> Create Backup Now
          </button>
        </div>
      </div>

      {/* Auto schedule */}
      <div className="ghost-stroke rounded-lg p-6 bg-white/50">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-sans text-sm font-semibold text-brand-dark">Automatic Daily Backup</h3>
            <p className="font-sans text-xs text-brand-muted mt-1">Runs every day at 3:00 AM UTC</p>
          </div>
          <button className="relative w-10 h-5 rounded-full bg-brand-primary">
            <div className="absolute top-0.5 w-4 h-4 rounded-full bg-white translate-x-5" />
          </button>
        </div>
      </div>

      {/* History */}
      <div className="ghost-stroke rounded-lg bg-white/50 overflow-hidden">
        <div className="p-4 border-b border-brand-muted/10">
          <h3 className="font-sans text-sm font-semibold text-brand-dark">Backup History</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-brand-accent/20">
                <th className="text-left px-4 py-3 text-xs font-sans font-semibold text-brand-muted uppercase tracking-wider">Date</th>
                <th className="text-left px-4 py-3 text-xs font-sans font-semibold text-brand-muted uppercase tracking-wider">Type</th>
                <th className="text-right px-4 py-3 text-xs font-sans font-semibold text-brand-muted uppercase tracking-wider">Size</th>
                <th className="text-center px-4 py-3 text-xs font-sans font-semibold text-brand-muted uppercase tracking-wider">Status</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {BACKUPS.map((backup, i) => (
                <tr key={i} className="border-b border-brand-muted/5 hover:bg-brand-accent/10">
                  <td className="px-4 py-3 font-sans text-sm text-brand-dark">{backup.date}</td>
                  <td className="px-4 py-3 font-sans text-sm text-brand-muted">{backup.type}</td>
                  <td className="px-4 py-3 font-sans text-sm text-brand-muted text-right">{backup.size}</td>
                  <td className="px-4 py-3 text-center">
                    {backup.status === 'success' ? (
                      <span className="inline-flex items-center gap-1 text-[10px] font-sans font-semibold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
                        <CheckCircle size={10} /> Success
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[10px] font-sans font-semibold text-red-600 bg-red-50 px-2 py-0.5 rounded-full">
                        <AlertTriangle size={10} /> Failed
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    {backup.status === 'success' && (
                      <button className="p-1.5 text-brand-muted hover:text-brand-primary transition-colors" aria-label="Download"><Download size={14} /></button>
                    )}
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