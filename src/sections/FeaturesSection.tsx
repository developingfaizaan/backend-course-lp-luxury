import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Layers, Zap, ShieldCheck } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: <Layers className="w-6 h-6" />,
    title: "API Architecture",
    description: "Design robust, versioned, and high-performance REST and GraphQL APIs that developers love to use."
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Database Scaling",
    description: "Master indexing, sharding, and replication to handle millions of requests without breaking a sweat."
  },
  {
    icon: <ShieldCheck className="w-6 h-6" />,
    title: "Infrastructure Design",
    description: "Build secure, scalable, and observable cloud infrastructure using Docker, Kubernetes, and Terraform."
  }
];

export const FeaturesSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.feature-card', {
        scrollTrigger: {
          trigger: cardsRef.current,
          start: 'top 80%',
        },
        y: 60,
        opacity: 0,
        stagger: 0.2,
        duration: 0.8,
        ease: 'power3.out'
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 md:py-32 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16 md:mb-20">
        <h2 className="text-3xl md:text-5xl font-serif font-semibold tracking-tight leading-tight mb-6">
          Design systems <span className="italic bg-linear-to-br from-[#e6c27a] to-[#cfa85c] bg-clip-text text-transparent">before</span> problems appear
        </h2>
        <p className="text-text-muted max-w-2xl mx-auto text-sm md:text-base">
          We don't just teach you how to write code. We teach you how to think like a senior architect.
        </p>
      </div>

      <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        {features.map((feature, index) => (
          <div key={index} className="feature-card glass-panel p-8 md:p-10 glow-border group hover:bg-white/5 transition-colors duration-300">
            <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-white/5 flex items-center justify-center text-accent-gold mb-6 md:mb-8 group-hover:scale-110 transition-transform duration-300">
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
