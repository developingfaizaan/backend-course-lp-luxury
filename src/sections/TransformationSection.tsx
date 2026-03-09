import React from 'react';
import { ArrowRight, X, Check } from 'lucide-react';

const transformations = [
  {
    before: "Copy-pasting tutorials without understanding the 'why'",
    after: "Designing custom architectures from first principles"
  },
  {
    before: "Confused about how to handle database scaling",
    after: "Implementing sharding and replication with confidence"
  },
  {
    before: "Fear of deploying to production on Fridays",
    after: "Automated CI/CD pipelines with 99.9% reliability"
  },
  {
    before: "Struggling to debug distributed system errors",
    after: "Using advanced observability to trace requests in ms"
  }
];

export const TransformationSection = () => {
  return (
    <section className="py-24 md:py-32 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16 md:mb-20">
        <h2 className="text-3xl md:text-5xl font-serif font-semibold tracking-tight leading-tight mb-6">
          The <span className="italic bg-linear-to-br from-[#e6c27a] to-[#cfa85c] bg-clip-text text-transparent">Transformation</span>
        </h2>
        <p className="text-text-muted text-sm md:text-base">From tutorial hell to senior engineering mastery.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        {transformations.map((item, index) => (
          <div key={index} className="grid grid-cols-1 sm:grid-cols-[1fr,auto,1fr] items-center gap-6 p-6 md:p-8 glass-panel">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-red-400/70 text-[10px] md:text-xs uppercase tracking-widest">
                <X size={12} /> Before
              </div>
              <p className="text-text-muted italic text-sm md:text-base">"{item.before}"</p>
            </div>
            
            <div className="hidden sm:block text-accent-gold">
              <ArrowRight size={24} />
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-green-400 text-[10px] md:text-xs uppercase tracking-widest">
                <Check size={12} /> After
              </div>
              <p className="text-white font-medium text-sm md:text-base">{item.after}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
