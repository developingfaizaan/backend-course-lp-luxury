import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { cn } from '../utils/cn';

const faqs = [
  {
    question: "Do I need to know a specific programming language?",
    answer: "The concepts taught are language-agnostic. However, we use Node.js and Go for our implementation examples. As long as you know the basics of any backend language, you'll be fine."
  },
  {
    question: "How long do I have access to the course?",
    answer: "You get lifetime access to all course materials, including any future updates and new modules we add."
  },
  {
    question: "Is there a certificate of completion?",
    answer: "Yes, upon completing all modules and the capstone project, you'll receive a verified certificate that you can share on LinkedIn."
  },
  {
    question: "What if I'm not satisfied with the course?",
    answer: "We offer a 30-day money-back guarantee. If you don't feel like you're becoming a better engineer, just let us know and we'll refund you."
  }
];

export const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-24 md:py-32 px-6 max-w-3xl mx-auto">
      <h2 className="text-3xl md:text-5xl font-serif font-semibold tracking-tight leading-tight mb-12 md:mb-16 text-center">Frequently Asked <span className="italic bg-linear-to-br from-[#e6c27a] to-[#cfa85c] bg-clip-text text-transparent">Questions</span></h2>
      
      <div className="space-y-2 md:space-y-4">
        {faqs.map((faq, index) => (
          <div key={index} className="border-b border-white/5">
            <button
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              className="w-full py-5 md:py-6 flex items-center justify-between text-left hover:text-accent-gold transition-colors"
            >
              <span className="text-base md:text-lg font-medium pr-4">{faq.question}</span>
              {openIndex === index ? <Minus size={18} /> : <Plus size={18} />}
            </button>
            <div className={cn(
              "overflow-hidden transition-all duration-300 ease-in-out",
              openIndex === index ? "max-h-60 opacity-100 mb-6" : "max-h-0 opacity-0"
            )}>
              <p className="text-text-muted text-sm md:text-base leading-relaxed">
                {faq.answer}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
