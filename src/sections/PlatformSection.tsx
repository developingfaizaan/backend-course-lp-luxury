import React from 'react';
import { Globe, Cloud, Eye } from 'lucide-react';

const features = [
  {
    icon: <Globe className="w-6 h-6" />,
    title: "Distributed Systems",
    description: "Learn to build systems that scale horizontally across multiple regions and availability zones."
  },
  {
    icon: <Cloud className="w-6 h-6" />,
    title: "Cloud Infrastructure",
    description: "Master the cloud primitives: compute, storage, and networking using industry-standard tools."
  },
  {
    icon: <Eye className="w-6 h-6" />,
    title: "Production Observability",
    description: "Implement deep tracing, logging, and metrics to understand exactly what happens in production."
  }
];

export const PlatformSection = () => {
  return (
    <section className="py-24 md:py-32 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16 md:mb-20">
        <h2 className="text-3xl md:text-5xl font-serif font-semibold tracking-tight leading-tight mb-6">
          The complete <span className="italic bg-linear-to-br from-[#e6c27a] to-[#cfa85c] bg-clip-text text-transparent">backend</span> engineering platform
        </h2>
        <p className="text-text-muted max-w-2xl mx-auto text-sm md:text-base">
          Everything you need to go from a junior developer to a senior backend architect.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
        {features.map((feature, index) => (
          <div key={index} className="flex flex-col items-center text-center">
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-accent-gold/5 flex items-center justify-center text-accent-gold mb-6 md:mb-8 glow-border">
              {feature.icon}
            </div>
            <h3 className="text-xl md:text-2xl font-serif mb-4">{feature.title}</h3>
            <p className="text-text-muted text-sm md:text-base leading-relaxed">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
