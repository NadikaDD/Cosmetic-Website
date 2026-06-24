import React from 'react';

const SECTIONS = [
  { title: 'Information We Collect', content: 'We collect information you provide directly, such as your name, email, shipping address, and payment details when you make a purchase. We also automatically collect browsing data, device information, and cookies to improve your shopping experience.' },
  { title: 'How We Use Your Information', content: 'Your information is used to process orders, personalize your shopping experience, send order confirmations and shipping updates, and, with your consent, share new arrivals and exclusive offers. We never sell your personal data to third parties.' },
  { title: 'Data Security', content: 'All transactions are encrypted using 256-bit SSL technology. Payment information is processed through PCI-compliant payment processors and is never stored on our servers. We implement industry-standard security measures to protect your data.' },
  { title: 'Cookies', content: 'We use essential cookies for site functionality and optional analytics cookies to understand how visitors interact with our site. You can manage cookie preferences through your browser settings.' },
  { title: 'Your Rights', content: 'You have the right to access, correct, or delete your personal data at any time. You may also opt out of marketing communications. Contact us at privacy@aurelia.com to exercise these rights.' },
  { title: 'Contact', content: 'For privacy-related inquiries, please contact our Data Protection Officer at privacy@aurelia.com or write to us at 42 Temple Road, Colombo 03, Sri Lanka.' },
];

export default function Privacy() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-10 lg:py-16">
      <div className="text-center mb-14">
        <h1 className="font-serif text-3xl lg:text-4xl text-brand-dark">Privacy Policy</h1>
        <p className="font-sans text-sm text-brand-muted mt-3">Last updated: December 2024</p>
      </div>
      <div className="space-y-10">
        {SECTIONS.map((s, i) => (
          <div key={i}>
            <h2 className="font-serif text-xl text-brand-dark mb-3">{s.title}</h2>
            <p className="font-sans text-sm text-brand-dark/70 leading-[1.8]">{s.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}