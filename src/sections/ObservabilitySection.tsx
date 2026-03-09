import React from 'react';
import { motion } from 'motion/react';
import { ScrollReveal } from '../components/ScrollReveal';
import { Check, Activity, BarChart3, ShieldAlert, Cpu } from 'lucide-react';

const metrics = [
  {
    label: "Throughput",
    value: "12.4k",
    unit: "req/s",
    color: "text-green-500",
    bars: [40, 60, 45, 70, 85, 60, 90]
  },
  {
    label: "Latency",
    value: "42ms",
    unit: "p99",
    color: "text-accent-gold",
    detail: { label: "DB Query", val: "12ms", percent: 30 }
  },
  {
    label: "Error Rate",
    value: "0.02%",
    unit: "",
    color: "text-red-400",
    logs: ["[INFO] Health check passed", "[WARN] Slow query detected"]
  },
  {
    label: "Uptime",
    value: "99.99%",
    unit: "",
    color: "text-green-400",
    dots: 12
  }
];

export const ObservabilitySection = () => {
  return (
    <section className="py-24 md:py-32 px-6 max-w-7xl mx-auto overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
        <ScrollReveal>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-gold/10 border border-accent-gold/20 text-accent-gold text-[10px] font-bold uppercase tracking-widest mb-6">
            Module 08: Monitoring & Scaling
          </div>
          <h2 className="text-3xl md:text-5xl font-serif font-semibold tracking-tight leading-tight mb-6 md:mb-8">
            Learn to master <span className="italic bg-linear-to-br from-[#e6c27a] to-[#cfa85c] bg-clip-text text-transparent">production observability</span>
          </h2>
          <p className="text-text-muted mb-10 md:mb-12 text-base md:text-lg leading-relaxed">
            Stop guessing why your server is slow. In this module, you'll learn how to implement professional-grade monitoring that gives you total visibility into your system's health.
          </p>
          
          <div className="space-y-4 md:space-y-6 mb-10 md:mb-12">
            {[
              "Implement p99 latency tracking for critical endpoints",
              "Build custom Grafana dashboards for business metrics",
              "Configure distributed tracing across microservices",
              "Set up automated alerting for system anomalies"
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-3"
              >
                <div className="mt-1 w-5 h-5 rounded-full bg-accent-gold/20 flex items-center justify-center text-accent-gold shrink-0">
                  <Check size={12} />
                </div>
                <span className="text-white/80 text-sm">{item}</span>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
            {[
              { title: "Latency Analysis", icon: <Activity className="w-4 h-4" /> },
              { title: "Throughput Modeling", icon: <BarChart3 className="w-4 h-4" /> },
              { title: "Distributed Tracing", icon: <ShieldAlert className="w-4 h-4" /> },
              { title: "Infrastructure Health", icon: <Cpu className="w-4 h-4" /> }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.1 }}
                whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.08)" }}
                className="flex items-center gap-3 p-3 rounded-lg border border-white/5 bg-white/5 cursor-default transition-colors"
              >
                <div className="w-8 h-8 rounded-md bg-accent-gold/10 flex items-center justify-center text-accent-gold">
                  {item.icon}
                </div>
                <span className="text-white/70 text-[10px] md:text-xs font-medium">{item.title}</span>
              </motion.div>
            ))}
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 relative">
          {/* Throughput Card */}
          <ScrollReveal className="glass-panel p-6 space-y-4 relative overflow-hidden group">
            <div className="flex justify-between items-center">
              <div className="text-[10px] uppercase tracking-widest text-text-muted">Throughput</div>
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            </div>
            <div className="text-2xl md:text-3xl font-serif">12.4k <span className="text-sm text-green-500">req/s</span></div>
            <div className="h-16 md:h-20 w-full flex items-end gap-1">
              {[40, 60, 45, 70, 85, 60, 90].map((h, i) => (
                <motion.div 
                  key={i}
                  initial={{ height: 0 }}
                  whileInView={{ height: `${h}%` }}
                  transition={{ 
                    delay: i * 0.05, 
                    duration: 1, 
                    repeat: Infinity, 
                    repeatType: "reverse",
                    repeatDelay: 2
                  }}
                  className="flex-1 bg-linear-to-t from-[#e6c27a] to-[#cfa85c] rounded-t-sm"
                />
              ))}
            </div>
            <div className="absolute inset-0 bg-accent-gold/5 opacity-0 group-hover:opacity-100 transition-opacity" />
          </ScrollReveal>

          {/* Latency Card */}
          <ScrollReveal className="glass-panel p-6 space-y-4 sm:translate-y-8 relative overflow-hidden group">
            <div className="text-[10px] uppercase tracking-widest text-text-muted">Latency</div>
            <div className="text-2xl md:text-3xl font-serif">42ms <span className="text-sm text-accent-gold">p99</span></div>
            <div className="space-y-2">
              <div className="flex justify-between text-[10px] text-text-muted">
                <span>DB Query</span>
                <span>12ms</span>
              </div>
              <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: "30%" }}
                  animate={{ width: ["30%", "45%", "30%"] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="h-full bg-accent-gold" 
                />
              </div>
              <div className="flex justify-between text-[10px] text-text-muted pt-1">
                <span>Auth Middleware</span>
                <span>4ms</span>
              </div>
              <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: "15%" }}
                  animate={{ width: ["15%", "25%", "15%"] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                  className="h-full bg-blue-400" 
                />
              </div>
            </div>
            <div className="absolute inset-0 bg-accent-gold/5 opacity-0 group-hover:opacity-100 transition-opacity" />
          </ScrollReveal>

          {/* Error Rate Card */}
          <ScrollReveal className="glass-panel p-6 space-y-4 relative overflow-hidden group">
            <div className="text-[10px] uppercase tracking-widest text-text-muted">Error Rate</div>
            <div className="text-2xl md:text-3xl font-serif text-red-400">0.02%</div>
            <div className="text-[10px] text-text-muted font-mono space-y-1">
              <motion.div 
                animate={{ opacity: [1, 0.5, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="flex items-center gap-2"
              >
                <div className="w-1 h-1 rounded-full bg-green-500" /> [INFO] Health check passed
              </motion.div>
              <div className="flex items-center gap-2">
                <div className="w-1 h-1 rounded-full bg-yellow-500" /> [WARN] Slow query detected
              </div>
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 5, repeat: Infinity, delay: 2 }}
                className="flex items-center gap-2 text-[9px] text-blue-400"
              >
                <div className="w-1 h-1 rounded-full bg-blue-400" /> [DEBUG] Cache hit: user_123
              </motion.div>
            </div>
            <div className="absolute inset-0 bg-red-400/5 opacity-0 group-hover:opacity-100 transition-opacity" />
          </ScrollReveal>

          {/* Uptime Card */}
          <ScrollReveal className="glass-panel p-6 space-y-4 sm:translate-y-8 relative overflow-hidden group">
            <div className="text-[10px] uppercase tracking-widest text-text-muted">Uptime</div>
            <div className="text-2xl md:text-3xl font-serif">99.99%</div>
            <div className="flex gap-1 flex-wrap">
              {Array.from({length: 12}).map((_, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0.2 }}
                  whileInView={{ opacity: 1 }}
                  animate={{ opacity: [1, 0.6, 1] }}
                  transition={{ delay: i * 0.1, duration: 2, repeat: Infinity }}
                  className="w-1 h-4 bg-green-500/50 rounded-full" 
                />
              ))}
            </div>
            <div className="absolute inset-0 bg-green-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
          </ScrollReveal>

          {/* Background Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-accent-gold/5 blur-[120px] -z-10" />
        </div>
      </div>
    </section>
  );
};
