import React, { useState } from 'react';
import { Button } from '../components/ui/Button';

export const TimelineEstimatorSection = () => {
  const [hours, setHours] = useState(10);

  const getTimeline = (h: number) => {
    if (h <= 5) return "12 months";
    if (h <= 10) return "7 months";
    if (h <= 20) return "4 months";
    return "2.5 months";
  };

  return (
    <section className="py-24 md:py-32 px-6 max-w-4xl mx-auto">
      <div className="glass-panel p-8 md:p-12 text-center glow-border">
        <h2 className="text-2xl md:text-4xl font-serif font-semibold tracking-tight leading-tight mb-8">
          How fast can you become a <span className="italic bg-linear-to-br from-[#e6c27a] to-[#cfa85c] bg-clip-text text-transparent">Backend Architect</span>?
        </h2>
        
        <div className="mb-12">
          <label className="block text-text-muted mb-6 uppercase tracking-widest text-[10px] md:text-xs">
            Hours per week dedicated to learning
          </label>
          <input 
            type="range" 
            min="2" 
            max="40" 
            value={hours} 
            onChange={(e) => setHours(parseInt(e.target.value))}
            className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-accent-gold"
          />
          <div className="flex justify-between mt-4 text-xs md:text-sm text-text-muted">
            <span>2 hrs</span>
            <span className="text-accent-gold font-bold text-lg md:text-xl">{hours} hrs/week</span>
            <span>40 hrs</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-center">
          <div className="p-6 md:p-8 bg-white/5 rounded-2xl">
            <div className="text-text-muted text-xs md:text-sm mb-2">Estimated Timeline</div>
            <div className="text-4xl md:text-5xl font-serif bg-linear-to-br from-[#e6c27a] to-[#cfa85c] bg-clip-text text-transparent">{getTimeline(hours)}</div>
          </div>
          <div className="text-center md:text-left space-y-4">
            <p className="text-text-muted text-sm md:text-base">
              Based on our data from 5,000+ students, this is the realistic time it takes to complete the course and land a senior-level role.
            </p>
            <Button className="w-full">Get Personalized Plan</Button>
          </div>
        </div>
      </div>
    </section>
  );
};
