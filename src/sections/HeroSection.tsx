import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../utils/cn';
import { ArrowRight } from 'lucide-react';

const phases = [
  {
    duration: 2800,
    step: 0,
    amount: '-$3,498.25',
    amountColor: 'text-red',
    amountGlow: 'radial-gradient(ellipse at 20% 70%, rgba(224,92,92,0.08) 0%, transparent 55%)',
    sub: 'Total balance: 49,068.09',
    role: 'Junior Dev',
    badgeTxt: 'Contractor',
    badgeBg: 'bg-green/10', badgeBorder: 'border-green/20', badgeColor: 'text-green',
    salary: null,
    bubbles: [],
  },
  {
    duration: 2600,
    step: 1,
    amount: '-$499.00',
    amountColor: 'text-red',
    amountGlow: 'radial-gradient(ellipse at 20% 70%, rgba(224,92,92,0.07) 0%, transparent 55%)',
    sub: 'Course enrolled ✓',
    role: 'Junior Dev',
    badgeTxt: 'Studying',
    badgeBg: 'bg-blue/10', badgeBorder: 'border-blue/20', badgeColor: 'text-blue',
    salary: null,
    bubbles: [],
  },
  {
    duration: 2600,
    step: 2,
    amount: '$0.00',
    amountColor: 'text-muted-2',
    amountGlow: 'none',
    sub: 'Projects shipped: 6 ✓',
    role: 'Backend Dev',
    badgeTxt: 'Building',
    badgeBg: 'bg-blue/10', badgeBorder: 'border-blue/20', badgeColor: 'text-blue',
    salary: null,
    bubbles: [],
  },
  {
    duration: 2800,
    step: 3,
    amount: '+$8,750.00',
    amountColor: 'text-green',
    amountGlow: 'radial-gradient(ellipse at 20% 70%, rgba(62,207,110,0.08) 0%, transparent 55%)',
    sub: 'Monthly salary',
    role: 'Backend Engineer',
    badgeTxt: 'Full-time ✓',
    badgeBg: 'bg-gold/10', badgeBorder: 'border-gold/20', badgeColor: 'text-gold',
    salary: '$105k / yr',
    bubbles: ['bOffer'],
  },
  {
    duration: 3200,
    step: 4,
    amount: '+$14,200.00',
    amountColor: 'text-green',
    amountGlow: 'radial-gradient(ellipse at 20% 70%, rgba(62,207,110,0.1) 0%, transparent 55%)',
    sub: 'Monthly salary',
    role: 'Senior Engineer',
    badgeTxt: 'Promoted 🚀',
    badgeBg: 'bg-gold/12', badgeBorder: 'border-gold/30', badgeColor: 'text-gold',
    salary: '$170k / yr',
    bubbles: ['bOffer', 'bRaise'],
  }
];

const allBubbles = [
  { id: 'bOffer', icon: '🎉', label: 'Offer received', value: 'Senior Backend Eng.', valueColor: 'text-green', position: 'top-[-10px] left-1/2 -translate-x-1/2' },
  { id: 'bRaise', label: 'Salary jump', value: '+$62,000 / yr ↑', valueColor: 'text-gold', position: 'bottom-[-12px] left-1/2 -translate-x-1/2' },
];

const steps = [
  { label: 'Before' },
  { label: 'Learning' },
  { label: 'Building' },
  { label: 'Hired' },
  { label: 'Promoted' },
];

export const HeroSection = () => {
  const [phaseIdx, setPhaseIdx] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setPhaseIdx((prev) => (prev + 1) % phases.length);
    }, phases[phaseIdx].duration);
    return () => clearTimeout(timer);
  }, [phaseIdx]);

  const current = phases[phaseIdx];

  return (
    <section className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden px-6 pt-32">
      <div className="absolute bottom-[-60px] left-1/2 -translate-x-1/2 w-[1100px] h-[500px] pointer-events-none"
           style={{ background: 'radial-gradient(ellipse at 50% 100%, rgba(230,194,122,0.055) 0%, transparent 65%)' }} />

      {/* COPY */}
      <div className="relative z-10 text-center max-w-[680px] mb-16">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="inline-flex items-center gap-2 border border-gold/20 rounded-full px-4 py-1.5 text-[10px] font-medium uppercase tracking-widest text-gold bg-gold/5 mb-7"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
          Backend Engineering Course
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.2 }}
          className="text-white text-4xl md:text-6xl font-serif font-semibold leading-none tracking-tighter mb-8"
        >
          Master <span className="italic bg-linear-to-br from-[#e6c27a] to-[#cfa85c] bg-clip-text text-transparent">Backend Architect</span><br />
          <span className="text-white/40">Not Just Coding</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.35 }}
          className="text-muted-2 text-sm md:text-base leading-relaxed max-w-3xl mx-auto mb-8 font-light md:whitespace-nowrap"
        >
          Stop following tutorials. Learn to architect real systems, and land the salary that comes with it.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.5 }}
          className="flex flex-col sm:flex-row justify-center gap-3"
        >
          <button className="w-full sm:w-auto px-7 py-3 bg-linear-to-br from-gold to-gold-dark text-bg-deep rounded-full text-sm font-medium shadow-[0_0_24px_rgba(230,194,122,0.28)] hover:shadow-[0_0_40px_rgba(230,194,122,0.5)] transition-all hover:-translate-y-0.5">
            Start Learning →
          </button>
          <button className="w-full sm:w-auto px-7 py-3 bg-white/5 border border-white/5 text-muted-2 rounded-full text-sm font-medium hover:border-white/15 hover:text-white transition-all">
            View Curriculum
          </button>
        </motion.div>
      </div>

      {/* SCENE */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.68 }}
        className="relative z-5 w-full max-w-[1020px] pb-24"
      >
        <div className="flex flex-col lg:flex-row items-center justify-center lg:justify-between gap-12 lg:gap-0 relative z-10">
          {/* Animated Connector Lines (Desktop only) */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-px -translate-y-1/2 pointer-events-none z-0 overflow-hidden">
            <div className="flex w-full h-full">
              <div className="flex-1 relative">
                <div className="absolute inset-0 bg-white/5" />
                <motion.div 
                  initial={{ width: "0%" }}
                  animate={{ width: phaseIdx >= 1 ? "100%" : "0%" }}
                  transition={{ duration: 1, ease: "easeInOut" }}
                  className="absolute inset-0 bg-linear-to-r from-transparent via-gold/20 to-transparent"
                />
              </div>
              <div className="w-[150px]" /> {/* Space for wallet */}
              <div className="flex-1 relative">
                <div className="absolute inset-0 bg-white/5" />
                <motion.div 
                  initial={{ width: "0%" }}
                  animate={{ width: phaseIdx >= 3 ? "100%" : "0%" }}
                  transition={{ duration: 1, ease: "easeInOut", delay: 0.5 }}
                  className="absolute inset-0 bg-linear-to-r from-transparent via-gold/20 to-transparent"
                />
              </div>
            </div>
          </div>
          {/* LEFT: salary */}
          <div className="w-full max-w-[280px] lg:w-[230px] flex-shrink-0 bg-bg-card border border-white/5 rounded-[18px] p-6 shadow-2xl relative overflow-hidden">
            <motion.div 
              className="absolute inset-0 pointer-events-none"
              animate={{ background: current.amountGlow }}
              transition={{ duration: 1.2 }}
            />
            <div className="flex items-center gap-2.5 mb-4 relative z-10">
              <div className="w-7 h-7 rounded-lg bg-linear-to-br from-[#d4a843] to-[#8b6810] flex items-center justify-center font-serif font-bold text-bg-deep text-xs">
                B
              </div>
              <span className="text-[11.5px] text-muted-2">Account balance</span>
            </div>
            <AnimatePresence mode="wait">
              <motion.div 
                key={current.amount}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className={cn("text-2xl lg:text-[28px] font-medium tracking-tight mb-1.5 tabular-nums", current.amountColor)}
              >
                {current.amount}
              </motion.div>
            </AnimatePresence>
            <AnimatePresence mode="wait">
              <motion.div 
                key={current.sub}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="text-[11px] text-muted-3"
              >
                {current.sub}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* CENTER: wallet + bubbles */}
          <div className="flex-1 h-auto lg:h-[220px] flex items-center justify-center relative py-12 lg:py-0">
            {/* Wallet Block */}
            <motion.div 
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="w-[120px] h-[120px] lg:w-[150px] lg:h-[150px] bg-linear-to-br from-[#1c1a15] to-[#0e0c08] rounded-[22px] border border-gold/20 shadow-[0_28px_70px_rgba(0,0,0,0.8),inset_0_0_0_1px_rgba(255,255,255,0.025),0_0_50px_rgba(230,194,122,0.06)] flex items-center justify-center relative z-20"
            >
              <div className="absolute top-0 left-4 right-4 h-px bg-linear-to-r from-transparent via-gold/40 to-transparent" />
              <motion.div 
                animate={{ filter: ["drop-shadow(0 0 14px rgba(255,255,255,0.2))", "drop-shadow(0 0 36px rgba(255,255,255,0.5)) drop-shadow(0 0 60px rgba(230,194,122,0.15))", "drop-shadow(0 0 14px rgba(255,255,255,0.2))"] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                className="font-sans text-[22px] lg:text-[28px] font-medium tracking-widest text-white"
              >
                <svg width="80" height="80" viewBox="0 0 892 600" fill="none" xmlns="http://www.w3.org/2000/svg" className="lg:w-[100px] lg:h-[100px]">
<path fillRule="evenodd" clipRule="evenodd" d="M149.218 596.993H170.748V482.205H146.213L110.162 531.83L74.1101 482.205H49.0742V596.993H71.1058V513.784L107.658 563.91H111.664L149.218 513.784V596.993ZM756.587 481.704H730.55V482.707L775.114 549.374V596.993H796.645V549.374L842.21 482.707V481.704H816.173L785.629 529.323L756.587 481.704ZM728.547 595.489L693.497 556.391C715.528 551.88 722.538 535.84 722.538 520.301C722.538 500.251 708.518 482.205 681.48 481.704C662.953 482.205 644.927 481.704 626.401 481.704V596.993H648.432V558.897H668.962L702.51 596.993H728.547V595.489ZM681.48 502.256C694.999 502.256 701.008 511.278 701.008 520.802C701.008 529.825 694.999 539.349 681.48 539.349H648.432V502.256H681.48ZM609.877 575.94H545.285V549.875H607.374V529.825H545.285V502.757H609.877V481.704H523.754C523.754 520.301 523.754 558.897 523.754 596.993H609.877V575.94ZM452.652 596.993H474.183V501.754H510.735V481.704C477.688 481.704 449.147 481.704 416.1 481.704V501.754H452.652V596.993ZM402.58 501.253C394.068 483.208 375.542 478.195 357.516 478.195C335.985 478.195 312.952 488.22 312.952 511.779C312.952 537.343 334.483 543.86 358.017 546.366C373.539 548.371 384.555 552.882 384.555 563.409C384.555 575.94 372.037 580.953 358.017 580.953C344.497 580.953 330.978 574.938 325.971 562.406L307.945 571.93C316.457 592.983 334.483 600 358.017 600C383.553 600 406.085 588.973 406.085 563.409C406.085 535.84 384.054 529.825 360.019 526.817C345.999 525.313 333.982 522.306 333.982 512.281C333.982 503.759 341.994 497.243 358.017 497.243C370.534 497.243 381.55 503.258 385.556 509.774L402.58 501.253ZM282.408 596.993H306.443L254.869 481.704H230.834L179.261 596.993H202.794L212.809 575.439H272.895L282.408 596.993ZM264.382 555.389H221.321L242.852 506.266L264.382 555.389Z" fill="white"/>
<path fillRule="evenodd" clipRule="evenodd" d="M718.535 117.294C689.994 59.1482 629.407 42.6067 570.823 42.6067C543.284 42.6067 514.743 48.1206 490.208 58.6469V0C420.608 0 367.532 0 298.934 0V74.1859H410.093V243.109C410.093 307.27 395.072 357.395 322.969 357.395C259.378 357.395 224.828 328.824 217.317 272.182H138.204C148.218 376.443 222.325 432.584 322.969 432.584C375.544 432.584 399.578 416.042 431.123 387.972C463.169 427.07 512.24 441.606 572.326 441.606C655.945 441.606 730.051 405.516 730.051 321.806C730.051 232.081 656.947 211.53 578.835 202.006C533.77 196.492 494.715 187.47 494.715 154.387C494.715 126.316 520.251 104.261 572.826 104.261C613.384 104.261 648.935 124.813 661.954 146.367L718.535 117.294ZM490.208 247.62C514.242 257.645 542.783 262.658 572.826 266.167C622.898 271.681 659.951 286.217 659.951 321.806C659.951 362.408 617.891 378.448 573.327 378.448C531.768 378.448 492.712 363.41 473.184 329.826C483.699 305.265 489.207 277.696 490.208 247.62Z" fill="white"/>
<path fillRule="evenodd" clipRule="evenodd" d="M749.571 437.598C822.676 451.132 856.725 418.55 856.725 355.893V286.219C856.725 267.171 860.23 244.614 891.775 244.614V199.501C860.23 199.501 856.725 176.444 856.725 157.897V88.2226C856.725 25.0644 822.676 -7.01598 749.571 6.51793V53.636C781.617 45.1146 793.634 56.6435 793.634 91.2302V157.897C793.634 187.471 791.131 211.532 828.184 222.058C791.131 232.584 793.634 257.146 793.634 286.219V352.886C793.634 387.472 786.124 394.49 749.571 390.48V437.598Z" fill="white"/>
<path fillRule="evenodd" clipRule="evenodd" d="M142.204 437.598C69.0989 451.132 34.5495 418.55 34.5495 355.893V286.219C34.5495 267.171 31.0444 244.614 0 244.614V199.501C31.0444 199.501 34.5495 176.444 34.5495 157.897V88.2226C34.5495 25.0644 69.0989 -7.01598 142.204 6.51793V53.636C110.158 45.1146 98.1405 56.6435 98.1405 91.2302V157.897C98.1405 187.471 100.644 211.532 63.591 222.058C100.644 232.584 98.1405 257.146 98.1405 286.219V352.886C98.1405 387.472 105.651 394.49 142.204 390.48V437.598Z" fill="white"/>
</svg>
              </motion.div>
            </motion.div>

            {/* Bubbles */}
            <AnimatePresence>
              {allBubbles.map((b) => current.bubbles.includes(b.id) && (
                <motion.div 
                  key={b.id}
                  initial={{ opacity: 0, scale: 0.85, y: 6 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.85, y: 6 }}
                  transition={{ type: "spring", damping: 15, stiffness: 200 }}
                  className={cn(
                    "absolute bg-bg-panel border border-white/5 rounded-2xl p-3 shadow-2xl z-30 pointer-events-none whitespace-nowrap",
                    b.id === 'bOffer' ? "top-[-40px] lg:top-[-10px] left-1/2 -translate-x-1/2" : "bottom-[-40px] lg:bottom-[-12px] left-1/2 -translate-x-1/2"
                  )}
                >
                  <motion.div
                    animate={{ y: [0, -4, 0] }}
                    transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                  >
                    {b.icon && <div className="text-lg mb-1">{b.icon}</div>}
                    <div className="text-[10px] text-muted-3 uppercase tracking-widest mb-0.5">{b.label}</div>
                    <div className={cn("text-[13px] font-medium", b.valueColor)}>{b.value}</div>
                  </motion.div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* RIGHT: profile */}
          <div className="w-full max-w-[280px] lg:w-[175px] flex-shrink-0 bg-bg-card border border-white/5 rounded-[18px] p-6 shadow-2xl flex flex-col items-center text-center gap-2.5 relative z-10">
            <div className="relative w-[52px] h-[52px]">
              <div className="w-[52px] h-[52px] rounded-full bg-linear-to-br from-[#3a2e1c] to-[#6b4e26] flex items-center justify-center text-[22px] border-2 border-gold/20">
                👨‍💻
              </div>
              <div className="absolute bottom-[-2px] right-[-2px] w-[19px] h-[19px] rounded-full bg-[#1e9e3c] border-2 border-bg-card flex items-center justify-center text-[9px]">
                🇧🇷
              </div>
            </div>
            <AnimatePresence mode="wait">
              <motion.div 
                key={current.role}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="text-[13.5px] font-medium text-white leading-tight"
              >
                {current.role}
              </motion.div>
            </AnimatePresence>
            <AnimatePresence mode="wait">
              <motion.div 
                key={current.badgeTxt}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className={cn("px-2.5 py-1 rounded-lg text-[10.5px] font-medium tracking-wider border transition-all duration-700", current.badgeBg, current.badgeBorder, current.badgeColor)}
              >
                {current.badgeTxt}
              </motion.div>
            </AnimatePresence>
            <AnimatePresence>
              {current.salary && (
                <motion.div 
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  className="font-serif text-xl font-medium text-white"
                >
                  {current.salary}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* PROGRESS WRAP */}
        <div className="mt-16 lg:mt-12 flex items-center justify-center overflow-hidden pb-4 lg:pb-0">
          <div className="flex items-center px-6">
            {steps.map((step, i) => (
              <React.Fragment key={step.label}>
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: i <= phaseIdx ? 1 : 0.35, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.8 + (i * 0.1) }}
                  className="flex flex-col items-center"
                >
                  <div className={cn("w-2 h-2 rounded-full border border-white/5 mb-2 transition-all duration-500", i <= phaseIdx ? "bg-gold shadow-[0_0_10px_rgba(230,194,122,0.5)]" : "bg-muted-3")} />
                  <span className={cn("text-[10px] uppercase tracking-widest whitespace-nowrap", i <= phaseIdx ? "text-white" : "text-muted-2")}>
                    {step.label}
                  </span>
                </motion.div>
                {i < steps.length - 1 && (
                  <div className="w-8 sm:w-12 md:w-20 h-px bg-white/5 mx-1 sm:mx-2 self-start mt-1 relative overflow-hidden">
                    <motion.div 
                      className="absolute inset-0 bg-gold"
                      initial={{ width: "0%" }}
                      animate={{ width: i < phaseIdx ? "100%" : "0%" }}
                      transition={{ duration: 0.8 }}
                    />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};
