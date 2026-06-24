import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function AuthLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <div className="min-h-screen bg-brand-base flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <h1 className="font-serif text-3xl text-brand-dark tracking-wider mb-2">AURÉLIA</h1>
          <p className="font-sans text-sm text-brand-muted">Welcome back</p>
        </div>

        <div className="ghost-stroke rounded-sm p-8 bg-white/30">
          <form className="space-y-5">
            <div>
              <label className="block text-xs font-sans text-brand-muted uppercase tracking-wider mb-2">Email</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-transparent ghost-stroke rounded-sm font-sans text-sm focus:outline-none focus:border-brand-primary" />
            </div>
            <div>
              <label className="block text-xs font-sans text-brand-muted uppercase tracking-wider mb-2">Password</label>
              <input type="password" value={password} onChange={e => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-transparent ghost-stroke rounded-sm font-sans text-sm focus:outline-none focus:border-brand-primary" />
            </div>
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="accent-brand-primary" />
                <span className="text-xs font-sans text-brand-muted">Remember me</span>
              </label>
              <Link to="/forgot-password" className="text-xs font-sans text-brand-primary hover:underline">Forgot Password?</Link>
            </div>
            <button type="submit"
              className="w-full bg-brand-dark text-white font-sans text-xs tracking-wider uppercase py-4 rounded-sm hover:bg-brand-primary transition-colors duration-300">
              Sign In
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-xs font-sans text-brand-muted">
              Don't have an account?{' '}
              <Link to="/register" className="text-brand-primary hover:underline font-medium">Create Account</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}