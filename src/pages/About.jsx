import React from 'react';
import { HERO_IMAGES } from '@/lib/images';

export default function About() {
  return (
    <div>
      {/* Hero */}
      <section className="relative h-[60vh] overflow-hidden">
        <img src={HERO_IMAGES[0]} alt="About Aurélia" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-brand-dark/50" />
        <div className="absolute inset-0 flex items-center justify-center text-center">
          <div>
            <p className="text-brand-primary font-sans text-xs tracking-[0.3em] uppercase mb-3">Our Story</p>
            <h1 className="font-serif text-4xl lg:text-6xl text-white">About Aurélia</h1>
          </div>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-6 py-16 lg:py-24">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl text-brand-dark mb-6">A Legacy of Craft</h2>
          <p className="font-sans text-sm text-brand-dark/70 leading-[1.8]">
            Founded in 2018, Aurélia began as a simple conviction: that luxury should be felt, not merely seen. We curate pieces from artisan workshops across twelve countries, each selected for their devotion to traditional techniques and sustainable practices. Our collections bridge the gap between heritage craftsmanship and contemporary design, offering pieces that age with grace and tell stories of the hands that made them.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10 mb-16">
          {[
            { title: 'Authenticity', text: 'Every piece traces back to its maker. We know the workshop, the artisan, and the story behind each creation.' },
            { title: 'Sustainability', text: 'We partner exclusively with workshops that prioritize ethical sourcing, fair wages, and minimal environmental impact.' },
            { title: 'Timelessness', text: 'We reject fast fashion. Each piece is designed to endure seasons, trends, and the passage of time.' },
          ].map(v => (
            <div key={v.title} className="text-center">
              <h3 className="font-serif text-xl text-brand-dark mb-3">{v.title}</h3>
              <p className="font-sans text-sm text-brand-muted leading-relaxed">{v.text}</p>
            </div>
          ))}
        </div>

        <div className="ghost-stroke rounded-sm p-10 text-center">
          <p className="font-serif text-xl text-brand-dark italic leading-relaxed">
            "True luxury is not about possession — it is about the reverence for craft, the appreciation of material, and the intention behind every stitch."
          </p>
          <p className="font-sans text-xs text-brand-primary tracking-wider uppercase mt-4">— Aurélia Founding Principle</p>
        </div>
      </section>
    </div>
  );
}