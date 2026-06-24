import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function AuthRegister() {
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', password: '', confirmPassword: '' });
  const update = (field, value) => setForm(f => ({ ...f, [field]: value }));

  return (
    <div className="min-h-screen bg-brand-base flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <h1 className="font-serif text-3xl text-brand-dark tracking-wider mb-2">AURÉLIA</h1>
          <p className="font-sans text-sm text-brand-muted">Create your account</p>
        </div>

        <div className="ghost-stroke rounded-sm p-8 bg-white/30">
          <form className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-sans text-brand-muted uppercase tracking-wider mb-2">First Name</label>
                <input value={form.firstName} onChange={e => update('firstName', e.target.value)}
                  className="w-full px-4 py-3 bg-transparent ghost-stroke rounded-sm font-sans text-sm focus:outline-none focus:border-brand-primary" />
              </div>
              <div>
                <label className="block text-xs font-sans text-brand-muted uppercase tracking-wider mb-2">Last Name</label>
                <input value={form.lastName} onChange={e => update('lastName', e.target.value)}
                  className="w-full px-4 py-3 bg-transparent ghost-stroke rounded-sm font-sans text-sm focus:outline-none focus:border-brand-primary" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-sans text-brand-muted uppercase tracking-wider mb-2">Email</label>
              <input type="email" value={form.email} onChange={e => update('email', e.target.value)}
                className="w-full px-4 py-3 bg-transparent ghost-stroke rounded-sm font-sans text-sm focus:outline-none focus:border-brand-primary" />
            </div>
            <div>
              <label className="block text-xs font-sans text-brand-muted uppercase tracking-wider mb-2">Password</label>
              <input type="password" value={form.password} onChange={e => update('password', e.target.value)}
                className="w-full px-4 py-3 bg-transparent ghost-stroke rounded-sm font-sans text-sm focus:outline-none focus:border-brand-primary" />
            </div>
            <div>
              <label className="block text-xs font-sans text-brand-muted uppercase tracking-wider mb-2">Confirm Password</label>
              <input type="password" value={form.confirmPassword} onChange={e => update('confirmPassword', e.target.value)}
                className="w-full px-4 py-3 bg-transparent ghost-stroke rounded-sm font-sans text-sm focus:outline-none focus:border-brand-primary" />
            </div>
            <button type="submit"
              className="w-full bg-brand-dark text-white font-sans text-xs tracking-wider uppercase py-4 rounded-sm hover:bg-brand-primary transition-colors duration-300">
              Create Account
            </button>
          </form>
          <p className="mt-6 text-center text-xs font-sans text-brand-muted">
            Already have an account?{' '}
            <Link to="/auth-login" className="text-brand-primary hover:underline font-medium">Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  );
}