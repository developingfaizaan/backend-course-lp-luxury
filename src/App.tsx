import React from 'react';
import { HeroSection } from './sections/HeroSection';
import { ProjectSection } from './sections/ProjectSection';
import { ObservabilitySection } from './sections/ObservabilitySection';
import { FeaturesSection } from './sections/FeaturesSection';
import { PlatformSection } from './sections/PlatformSection';
import { CurriculumSection } from './sections/CurriculumSection';
import { TimelineEstimatorSection } from './sections/TimelineEstimatorSection';
import { SalaryEstimatorSection } from './sections/SalaryEstimatorSection';
import { TransformationSection } from './sections/TransformationSection';
import { FAQSection } from './sections/FAQSection';
import { Button } from './components/ui/Button';
import { ScrollReveal } from './components/ScrollReveal';
import { Check, ArrowRight, Star, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Keep some internal sections for simplicity or move them if they get too large
const TestimonialsSection = () => (
  <section className="py-24 md:py-32 bg-bg-card relative overflow-hidden">
    <div className="absolute inset-0 opacity-20">
      <img src="https://picsum.photos/seed/backend/1920/1080?blur=10" alt="bg" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
      <div className="absolute inset-0 bg-gradient-to-b from-bg-deep via-transparent to-bg-deep" />
    </div>
    <ScrollReveal className="max-w-4xl mx-auto px-6 relative z-10 text-center">
      <div className="flex justify-center gap-1 mb-6 md:mb-8">
        {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 md:w-5 md:h-5 fill-accent-gold text-accent-gold" />)}
      </div>
      <blockquote className="text-2xl md:text-4xl font-serif italic mb-8 md:mb-12 leading-tight">
        "I stopped watching endless tutorials and started building real backend systems. This course changed how I view software engineering entirely."
      </blockquote>
      <div className="flex items-center justify-center gap-4">
        <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/10 overflow-hidden">
          <img src="https://picsum.photos/seed/avatar1/100/100" alt="avatar" referrerPolicy="no-referrer" />
        </div>
        <div className="text-left">
          <div className="font-semibold text-sm md:text-base">Sarah Jenkins</div>
          <div className="text-xs md:text-sm text-text-muted">Senior Backend Engineer @ Vercel</div>
        </div>
      </div>
    </ScrollReveal>
  </section>
);

const ComparisonSection = () => (
  <section className="py-24 md:py-32 px-6 max-w-7xl mx-auto">
    <ScrollReveal className="text-center mb-16 md:mb-20">
      <h2 className="text-3xl md:text-5xl font-serif font-semibold tracking-tight leading-tight mb-6">
        Other courses teach you to code.<br className="hidden md:block"/>
        This course teaches you to <span className="italic bg-linear-to-br from-[#e6c27a] to-[#cfa85c] bg-clip-text text-transparent">engineer</span>.
      </h2>
    </ScrollReveal>
    <ScrollReveal className="glass-panel overflow-hidden">
      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[600px]">
          <thead>
            <tr className="border-bottom border-white/5">
              <th className="p-6 md:p-8 text-text-muted uppercase tracking-widest text-[10px] md:text-xs">Focus Area</th>
              <th className="p-6 md:p-8 text-text-muted uppercase tracking-widest text-[10px] md:text-xs">Traditional Courses</th>
              <th className="p-6 md:p-8 text-accent-gold uppercase tracking-widest text-[10px] md:text-xs bg-accent-gold/5">Architect Pro</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {[
              ["Project Scope", "Simple CRUD tutorials", "Production-grade systems"],
              ["Architecture", "Basic MVC patterns", "Distributed microservices"],
              ["Data", "Simple SQL queries", "Scaling & optimization"],
              ["Deployment", "Manual hosting", "Automated CI/CD pipelines"],
              ["Observability", "Console logs", "Full-stack monitoring"]
            ].map(([label, trad, pro], i) => (
              <tr key={i}>
                <td className="p-6 md:p-8 font-medium text-sm md:text-base">{label}</td>
                <td className="p-6 md:p-8 text-text-muted text-sm md:text-base">{trad}</td>
                <td className="p-6 md:p-8 text-white bg-accent-gold/5 text-sm md:text-base">{pro}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Column View */}
      <div className="md:hidden divide-y divide-white/5">
        {[
          ["Project Scope", "Simple CRUD tutorials", "Production-grade systems"],
          ["Architecture", "Basic MVC patterns", "Distributed microservices"],
          ["Data", "Simple SQL queries", "Scaling & optimization"],
          ["Deployment", "Manual hosting", "Automated CI/CD pipelines"],
          ["Observability", "Console logs", "Full-stack monitoring"]
        ].map(([label, trad, pro], i) => (
          <div key={i} className="p-6 space-y-4">
            <div className="text-xs uppercase tracking-widest text-text-muted font-bold">{label}</div>
            <div className="grid grid-cols-1 gap-3">
              <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                <div className="text-[10px] uppercase tracking-widest text-text-muted mb-1">Traditional</div>
                <div className="text-sm text-white/70">{trad}</div>
              </div>
              <div className="p-4 rounded-xl bg-accent-gold/10 border border-accent-gold/20">
                <div className="text-[10px] uppercase tracking-widest text-accent-gold mb-1">Architect Pro</div>
                <div className="text-sm text-white font-medium">{pro}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </ScrollReveal>
  </section>
);

const PricingSection = () => (
  <section id="pricing" className="py-24 md:py-32 px-6 max-w-7xl mx-auto">
    <ScrollReveal className="text-center mb-16 md:mb-20">
      <h2 className="text-3xl md:text-5xl font-serif font-semibold tracking-tight leading-tight mb-6">Invest in your <span className="italic bg-linear-to-br from-[#e6c27a] to-[#cfa85c] bg-clip-text text-transparent">career</span></h2>
    </ScrollReveal>
    <ScrollReveal className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto">
      <div className="glass-panel p-8 md:p-12 flex flex-col">
        <div className="text-[10px] md:text-xs uppercase tracking-widest text-text-muted mb-4">Starter</div>
        <div className="text-4xl md:text-5xl font-serif mb-6 md:mb-8">$0</div>
        <ul className="space-y-3 md:space-y-4 mb-8 md:mb-12 flex-grow">
          <li className="flex items-center gap-3 text-text-muted text-sm md:text-base"><Check size={16} /> First 3 modules</li>
          <li className="flex items-center gap-3 text-text-muted text-sm md:text-base"><Check size={16} /> Community access</li>
          <li className="flex items-center gap-3 text-text-muted text-sm md:text-base"><Check size={16} /> Basic quizzes</li>
        </ul>
        <Button variant="outline" className="w-full">Get Started</Button>
      </div>
      <div className="glass-panel p-8 md:p-12 flex flex-col glow-border border-accent-gold/30 bg-accent-gold/5">
        <div className="text-[10px] md:text-xs uppercase tracking-widest text-accent-gold mb-4">Pro Architect</div>
        <div className="text-4xl md:text-5xl font-serif mb-6 md:mb-8">$499</div>
        <ul className="space-y-3 md:space-y-4 mb-8 md:mb-12 flex-grow">
          <li className="flex items-center gap-3 text-sm md:text-base"><Check size={16} className="text-accent-gold" /> All 12 modules</li>
          <li className="flex items-center gap-3 text-sm md:text-base"><Check size={16} className="text-accent-gold" /> Real-world capstone project</li>
          <li className="flex items-center gap-3 text-sm md:text-base"><Check size={16} className="text-accent-gold" /> 1-on-1 architecture review</li>
          <li className="flex items-center gap-3 text-sm md:text-base"><Check size={16} className="text-accent-gold" /> Lifetime updates</li>
          <li className="flex items-center gap-3 text-sm md:text-base"><Check size={16} className="text-accent-gold" /> Private Discord channel</li>
        </ul>
        <Button className="w-full">Enroll Now</Button>
      </div>
    </ScrollReveal>
  </section>
);

const Footer = () => (
  <footer className="py-16 md:py-20 px-6 border-t border-white/5">
    <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 md:gap-12">
      <div className="col-span-1 sm:col-span-2">
        <div className="text-2xl font-serif mb-6">Architect<span className="bg-linear-to-br from-[#e6c27a] to-[#cfa85c] bg-clip-text text-transparent italic">Pro</span></div>
        <p className="text-text-muted max-w-sm text-sm md:text-base">
          The definitive course for developers who want to master the art and science of backend engineering.
        </p>
      </div>
      <div>
        <h4 className="font-semibold mb-4 md:mb-6">Course</h4>
        <ul className="space-y-3 md:space-y-4 text-text-muted text-sm">
          <li>Curriculum</li>
          <li>Pricing</li>
          <li>Testimonials</li>
          <li>FAQ</li>
        </ul>
      </div>
      <div>
        <h4 className="font-semibold mb-4 md:mb-6">Connect</h4>
        <ul className="space-y-3 md:space-y-4 text-text-muted text-sm">
          <li>Twitter</li>
          <li>YouTube</li>
          <li>LinkedIn</li>
          <li>Discord</li>
        </ul>
      </div>
    </div>
    <div className="max-w-7xl mx-auto mt-16 md:mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between text-[10px] md:text-xs text-text-muted gap-4">
      <div>© 2026 Architect Pro. All rights reserved.</div>
      <div className="flex gap-6 md:gap-8">
        <span>Privacy Policy</span>
        <span>Terms of Service</span>
      </div>
    </div>
  </footer>
);

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <div className="bg-bg-deep min-h-screen">
      <nav className="fixed top-0 left-0 right-0 z-50 px-4 md:px-6 py-4 md:py-6">
        <div className="max-w-7xl mx-auto glass-panel px-6 md:px-8 py-3 md:py-4 flex items-center justify-between">
          <div className="text-xl font-serif">Architect<span className="bg-linear-to-br from-[#e6c27a] to-[#cfa85c] bg-clip-text text-transparent italic">Pro</span></div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-text-muted">
            <a href="#curriculum" className="hover:text-white transition-colors">Curriculum</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
            <a href="#testimonials" className="hover:text-white transition-colors">Testimonials</a>
            <Button size="sm">Enroll Now</Button>
          </div>

          <button 
            className="md:hidden text-white p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-4 right-4 mt-2 glass-panel p-6 flex flex-col gap-4 md:hidden z-50"
            >
              <a href="#curriculum" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium text-text-muted hover:text-white">Curriculum</a>
              <a href="#pricing" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium text-text-muted hover:text-white">Pricing</a>
              <a href="#testimonials" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium text-text-muted hover:text-white">Testimonials</a>
              <Button className="w-full">Enroll Now</Button>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main>
        <HeroSection />
        <FeaturesSection />
        <TestimonialsSection />
        <ObservabilitySection />
        <PlatformSection />
        <ProjectSection />
        <ComparisonSection />
        <CurriculumSection />
        <TimelineEstimatorSection />
        <SalaryEstimatorSection />
        <TransformationSection />
        <PricingSection />
        <FAQSection />
        
        {/* CTA Section */}
        <section className="py-24 md:py-32 px-6">
          <ScrollReveal className="max-w-5xl mx-auto glass-panel p-8 md:p-24 text-center relative overflow-hidden glow-border">
            <div className="absolute inset-0 bg-linear-to-br from-[#e6c27a] to-[#cfa85c] opacity-5" />
            <h2 className="text-3xl md:text-6xl font-serif font-semibold tracking-tighter leading-none mb-6 md:mb-8 relative z-10">
              Ready to build <span className="italic bg-linear-to-br from-[#e6c27a] to-[#cfa85c] bg-clip-text text-transparent">systems</span> that scale?
            </h2>
            <p className="text-text-muted mb-8 md:mb-12 max-w-xl mx-auto relative z-10 text-base md:text-lg">
              Join 5,000+ engineers who have transformed their careers with Architect Pro.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">
              <Button size="lg" className="w-full sm:w-auto">Enroll in Course</Button>
              <Button variant="ghost" size="lg" className="w-full sm:w-auto">View Curriculum <ArrowRight className="ml-2 w-4 h-4" /></Button>
            </div>
          </ScrollReveal>
        </section>
      </main>

      <Footer />
    </div>
  );
}
