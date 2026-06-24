import React from 'react';

const SECTIONS = [
  { title: 'Acceptance of Terms', content: 'By accessing and using the Aurélia website and services, you agree to be bound by these Terms and Conditions. If you do not agree, please discontinue use of our services immediately.' },
  { title: 'Products & Pricing', content: 'All product descriptions and prices are subject to change without notice. Prices are displayed in both USD and LKR. The exchange rate applied at checkout reflects the rate at the time of purchase. We reserve the right to correct pricing errors.' },
  { title: 'Orders & Payment', content: 'Orders are subject to availability. We accept major credit cards and bank transfers. Full payment is required at the time of order. We reserve the right to refuse or cancel any order due to suspected fraud or product unavailability.' },
  { title: 'Shipping & Delivery', content: 'Estimated delivery times are provided as guidelines and are not guaranteed. Aurélia is not responsible for delays caused by customs, weather, or carrier issues. Risk of loss transfers to the buyer upon delivery to the carrier.' },
  { title: 'Returns & Refunds', content: 'Unworn items in original packaging may be returned within 30 days. Custom, engraved, and sale items are final sale. Refunds are processed within 5-10 business days after receiving the returned item. Original shipping costs are non-refundable.' },
  { title: 'Intellectual Property', content: 'All content on this site — including images, text, logos, and designs — is the property of Aurélia and is protected by intellectual property laws. Unauthorized reproduction or distribution is prohibited.' },
  { title: 'Limitation of Liability', content: 'Aurélia shall not be liable for any indirect, incidental, or consequential damages arising from the use of our services or products. Our total liability shall not exceed the amount paid for the relevant product or service.' },
  { title: 'Governing Law', content: 'These terms are governed by the laws of Sri Lanka. Any disputes shall be resolved in the courts of Colombo, Sri Lanka.' },
];

export default function Terms() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-10 lg:py-16">
      <div className="text-center mb-14">
        <h1 className="font-serif text-3xl lg:text-4xl text-brand-dark">Terms & Conditions</h1>
        <p className="font-sans text-sm text-brand-muted mt-3">Last updated: December 2024</p>
      </div>
      <div className="space-y-10">
        {SECTIONS.map((s, i) => (
          <div key={i}>
            <h2 className="font-serif text-xl text-brand-dark mb-3">{i + 1}. {s.title}</h2>
            <p className="font-sans text-sm text-brand-dark/70 leading-[1.8]">{s.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}