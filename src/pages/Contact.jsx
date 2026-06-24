import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="max-w-ultra mx-auto px-6 lg:px-12 py-10 lg:py-16">
      <div className="text-center mb-14">
        <p className="text-brand-primary font-sans text-xs tracking-[0.3em] uppercase mb-3">Get in Touch</p>
        <h1 className="font-serif text-3xl lg:text-5xl text-brand-dark">Contact Us</h1>
      </div>

      <div className="grid lg:grid-cols-2 gap-16 max-w-5xl mx-auto">
        <div>
          <h2 className="font-serif text-xl text-brand-dark mb-6">We'd love to hear from you</h2>
          <p className="font-sans text-sm text-brand-muted leading-relaxed mb-10">
            Whether you have a question about our collections, need styling advice, or want to learn about our artisan partners, our team is here to help.
          </p>

          <div className="space-y-6">
            {[
              { icon: Mail, label: 'Email', value: 'hello@aurelia.com', href: 'mailto:hello@aurelia.com' },
              { icon: Phone, label: 'Phone', value: '+94 11 234 5678', href: 'tel:+94112345678' },
              { icon: MapPin, label: 'Atelier', value: '42 Temple Road, Colombo 03, Sri Lanka', href: null },
            ].map((item) => (
              <div key={item.label} className="flex items-start gap-4">
                <div className="w-10 h-10 bg-brand-accent rounded-full flex items-center justify-center flex-shrink-0">
                  <item.icon size={16} className="text-brand-primary" />
                </div>
                <div>
                  <p className="font-sans text-xs text-brand-muted uppercase tracking-wider mb-1">{item.label}</p>
                  {item.href ? (
                    <a href={item.href} className="font-sans text-sm text-brand-dark hover:text-brand-primary transition-colors">{item.value}</a>
                  ) : (
                    <p className="font-sans text-sm text-brand-dark">{item.value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          {sent ? (
            <div className="ghost-stroke rounded-sm p-10 text-center">
              <Send size={32} className="mx-auto text-brand-primary mb-4" />
              <h3 className="font-serif text-xl text-brand-dark mb-2">Message Sent</h3>
              <p className="font-sans text-sm text-brand-muted">We'll get back to you within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-xs font-sans text-brand-muted uppercase tracking-wider mb-2">Name</label>
                <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required
                  className="w-full px-4 py-3 bg-transparent ghost-stroke rounded-sm font-sans text-sm focus:outline-none focus:border-brand-primary" />
              </div>
              <div>
                <label className="block text-xs font-sans text-brand-muted uppercase tracking-wider mb-2">Email</label>
                <input type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} required
                  className="w-full px-4 py-3 bg-transparent ghost-stroke rounded-sm font-sans text-sm focus:outline-none focus:border-brand-primary" />
              </div>
              <div>
                <label className="block text-xs font-sans text-brand-muted uppercase tracking-wider mb-2">Subject</label>
                <input value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))} required
                  className="w-full px-4 py-3 bg-transparent ghost-stroke rounded-sm font-sans text-sm focus:outline-none focus:border-brand-primary" />
              </div>
              <div>
                <label className="block text-xs font-sans text-brand-muted uppercase tracking-wider mb-2">Message</label>
                <textarea rows={5} value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} required
                  className="w-full px-4 py-3 bg-transparent ghost-stroke rounded-sm font-sans text-sm focus:outline-none focus:border-brand-primary resize-none" />
              </div>
              <button type="submit"
                className="w-full bg-brand-dark text-white font-sans text-xs tracking-wider uppercase py-4 rounded-sm hover:bg-brand-primary transition-colors duration-300">
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}