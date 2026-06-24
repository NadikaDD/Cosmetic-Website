import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar } from 'lucide-react';
import { HERO_IMAGES, CATEGORY_IMAGES } from '@/lib/images';

const POSTS = [
  { id: '1', title: 'The Renaissance of Artisan Leatherwork', excerpt: 'How a new generation of craftsmen are reviving centuries-old tanning techniques in the hills of Tuscany.', image: CATEGORY_IMAGES['bags-leather'], date: 'December 18, 2024', tag: 'Craft' },
  { id: '2', title: 'Living with Intention: A Guide to Mindful Luxury', excerpt: 'Less but better — exploring the philosophy behind curated collections and conscious consumption.', image: HERO_IMAGES[0], date: 'December 12, 2024', tag: 'Philosophy' },
  { id: '3', title: 'The Ceramic Revolution in Horology', excerpt: 'Why the world\'s finest watchmakers are turning to high-tech ceramic for their most ambitious timepieces.', image: CATEGORY_IMAGES['timepieces'], date: 'December 5, 2024', tag: 'Timepieces' },
  { id: '4', title: 'Silk Routes: From Mulberry to Masterpiece', excerpt: 'Tracing the journey of silk from ancient trade routes to modern luxury fashion houses.', image: CATEGORY_IMAGES['accessories'], date: 'November 28, 2024', tag: 'Textiles' },
];

export default function Blog() {
  return (
    <div className="max-w-ultra mx-auto px-6 lg:px-12 py-10 lg:py-16">
      <div className="text-center mb-14">
        <p className="text-brand-primary font-sans text-xs tracking-[0.3em] uppercase mb-3">Journal</p>
        <h1 className="font-serif text-3xl lg:text-5xl text-brand-dark">The Aurélia Journal</h1>
        <p className="font-sans text-sm text-brand-muted mt-4 max-w-lg mx-auto">Stories of craft, heritage, and the pursuit of beauty.</p>
      </div>

      {/* Featured post */}
      <Link to="/blog" className="group block mb-14">
        <div className="grid lg:grid-cols-2 gap-8 ghost-stroke rounded-sm overflow-hidden hover-expand">
          <div className="aspect-video lg:aspect-auto overflow-hidden">
            <img src={POSTS[0].image} alt={POSTS[0].title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
          </div>
          <div className="flex items-center p-8 lg:p-12">
            <div>
              <span className="text-[10px] font-sans font-semibold text-brand-primary uppercase tracking-wider">{POSTS[0].tag}</span>
              <h2 className="font-serif text-2xl lg:text-3xl text-brand-dark mt-3 mb-4">{POSTS[0].title}</h2>
              <p className="font-sans text-sm text-brand-muted leading-relaxed mb-6">{POSTS[0].excerpt}</p>
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1 text-xs font-sans text-brand-muted"><Calendar size={12} /> {POSTS[0].date}</span>
                <span className="text-xs font-sans font-medium text-brand-dark group-hover:text-brand-primary transition-colors flex items-center gap-1">
                  Read More <ArrowRight size={12} />
                </span>
              </div>
            </div>
          </div>
        </div>
      </Link>

      {/* Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {POSTS.slice(1).map(post => (
          <Link key={post.id} to="/blog" className="group">
            <div className="aspect-[4/3] overflow-hidden rounded-sm mb-5">
              <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <span className="text-[10px] font-sans font-semibold text-brand-primary uppercase tracking-wider">{post.tag}</span>
            <h3 className="font-serif text-lg text-brand-dark mt-2 mb-2 group-hover:text-brand-primary transition-colors">{post.title}</h3>
            <p className="font-sans text-sm text-brand-muted leading-relaxed line-clamp-2">{post.excerpt}</p>
            <p className="flex items-center gap-1 text-xs font-sans text-brand-muted mt-3"><Calendar size={12} /> {post.date}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}