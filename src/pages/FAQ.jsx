import React from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const FAQ_DATA = [
  { q: 'What is your shipping policy?', a: 'We offer complimentary shipping on all orders above $200 (or Rs. 65,100). Standard delivery takes 5-7 business days domestically and 10-14 business days internationally. Express shipping is available at checkout for an additional fee.' },
  { q: 'Do you ship internationally?', a: 'Yes, we ship to over 45 countries worldwide. International orders may be subject to local customs duties and taxes, which are the responsibility of the recipient.' },
  { q: 'What is your return policy?', a: 'We offer a 30-day return policy on all unworn items in their original packaging. Custom and engraved pieces are final sale. Please contact our team to initiate a return.' },
  { q: 'How do I care for leather goods?', a: 'We recommend storing leather items in the provided dust bag when not in use. Apply a quality leather conditioner every 3-6 months. Avoid exposure to direct sunlight and water for extended periods.' },
  { q: 'Can I pay in Sri Lankan Rupees?', a: 'Absolutely. You can toggle between USD and LKR at any time using the currency switch in the navigation bar. The exchange rate is updated regularly to reflect current market rates.' },
  { q: 'Are your diamonds conflict-free?', a: 'Yes, all diamonds used in our jewelry are certified conflict-free and comply with the Kimberley Process. We also offer lab-grown diamond alternatives upon request.' },
  { q: 'Do you offer gift wrapping?', a: 'Every Aurélia order arrives in our signature gift packaging at no additional cost — a handmade box with tissue paper and a wax-sealed envelope.' },
  { q: 'How can I track my order?', a: 'Once your order ships, you\'ll receive an email with a tracking number. You can also track your order status anytime from your Account Dashboard or our Order Tracking page.' },
];

export default function FAQ() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-10 lg:py-16">
      <div className="text-center mb-14">
        <p className="text-brand-primary font-sans text-xs tracking-[0.3em] uppercase mb-3">Support</p>
        <h1 className="font-serif text-3xl lg:text-5xl text-brand-dark">Frequently Asked Questions</h1>
      </div>

      <Accordion type="single" collapsible className="space-y-3">
        {FAQ_DATA.map((item, i) => (
          <AccordionItem key={i} value={`item-${i}`} className="ghost-stroke rounded-sm px-6 border-none">
            <AccordionTrigger className="font-sans text-sm font-medium text-brand-dark hover:text-brand-primary py-5 hover:no-underline">
              {item.q}
            </AccordionTrigger>
            <AccordionContent className="font-sans text-sm text-brand-muted leading-relaxed pb-5">
              {item.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}