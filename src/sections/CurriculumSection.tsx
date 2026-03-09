import React, { useState } from 'react';
import { ChevronDown, ChevronUp, PlayCircle, Database, Server, Globe, Shield, Cpu, Activity, Layout, Code2, Terminal } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../utils/cn';
import { ScrollReveal } from '../components/ScrollReveal';

const modules = [
  {
    title: "Backend Fundamentals",
    lessons: ["HTTP/HTTPS Protocol", "REST vs GraphQL", "Request/Response Lifecycle", "Authentication & Authorization"],
    icon: <Globe className="w-5 h-5" />,
    color: "text-blue-400"
  },
  {
    title: "API Architecture",
    lessons: ["Designing Scalable APIs", "Version Strategies", "Rate Limiting & Throttling", "Documentation with OpenAPI"],
    icon: <Layout className="w-5 h-5" />,
    color: "text-purple-400"
  },
  {
    title: "Database Design",
    lessons: ["SQL vs NoSQL", "Indexing Strategies", "ACID vs BASE", "Database Normalization"],
    icon: <Database className="w-5 h-5" />,
    color: "text-emerald-400"
  },
  {
    title: "Scaling Systems",
    lessons: ["Load Balancing", "Caching Strategies (Redis)", "Message Queues (Kafka/RabbitMQ)", "Microservices Architecture"],
    icon: <Cpu className="w-5 h-5" />,
    color: "text-accent-gold"
  },
  {
    title: "Cloud Deployment",
    lessons: ["Docker & Containerization", "Kubernetes Orchestration", "CI/CD Pipelines", "Infrastructure as Code"],
    icon: <Server className="w-5 h-5" />,
    color: "text-cyan-400"
  },
  {
    title: "Observability",
    lessons: ["Distributed Tracing", "Centralized Logging", "Prometheus & Grafana", "Alerting Strategies"],
    icon: <Activity className="w-5 h-5" />,
    color: "text-rose-400"
  }
];

export const CurriculumSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 md:py-32 px-6 max-w-7xl mx-auto overflow-hidden">
      <ScrollReveal className="text-center mb-16 md:mb-24">
        <div className="inline-block px-3 py-1 rounded-full bg-accent-gold/10 border border-accent-gold/20 text-accent-gold text-[10px] font-bold uppercase tracking-widest mb-6">
          The Roadmap
        </div>
        <h2 className="text-3xl md:text-6xl font-serif font-semibold tracking-tight leading-tight mb-6 md:mb-8">
          A curriculum built for <span className="italic bg-linear-to-br from-[#e6c27a] to-[#cfa85c] bg-clip-text text-transparent">mastery</span>
        </h2>
        <p className="text-text-muted max-w-2xl mx-auto text-base md:text-lg">
          12 modules, 80+ lessons, and 4 real-world production projects designed to transform you into a Senior Backend Architect.
        </p>
      </ScrollReveal>

      <div className="space-y-4 md:space-y-6">
        {modules.map((module, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
          >
            <div className={cn(
              "glass-panel overflow-hidden transition-all duration-500",
              openIndex === index ? "glow-border border-accent-gold/30 bg-accent-gold/5" : "hover:border-white/10"
            )}>
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full p-5 md:p-8 flex items-center justify-between hover:bg-white/5 transition-colors text-left"
              >
                <div className="flex items-center gap-4 md:gap-8">
                  <span className={cn(
                    "text-base md:text-lg font-mono transition-colors",
                    openIndex === index ? "text-accent-gold" : "text-text-muted"
                  )}>
                    0{index + 1}
                  </span>
                  <div className="flex flex-col">
                    <span className={cn(
                      "text-lg md:text-2xl font-serif block transition-colors leading-tight",
                      openIndex === index ? "text-white" : "text-white/70"
                    )}>
                      {module.title}
                    </span>
                    <span className="text-[9px] md:text-[10px] text-text-muted uppercase tracking-widest mt-1 block">
                      {module.lessons.length} Lessons • Production Grade
                    </span>
                  </div>
                </div>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  className={cn(
                    "w-8 h-8 md:w-10 md:h-10 rounded-full border border-white/10 flex items-center justify-center transition-colors shrink-0",
                    openIndex === index ? "border-accent-gold text-accent-gold" : "text-text-muted"
                  )}
                >
                  <ChevronDown size={18} />
                </motion.div>
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: "circOut" }}
                  >
                    <div className="p-5 md:p-8 pt-0 border-t border-white/5">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-2 md:gap-y-4 mt-6 md:mt-8">
                        {module.lessons.map((lesson, i) => (
                          <motion.div 
                            key={i} 
                            initial={{ x: -10, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: i * 0.05 }}
                            className="flex items-center gap-3 md:gap-4 text-text-muted hover:text-white transition-colors cursor-pointer group p-2 md:p-3 rounded-lg hover:bg-white/5"
                          >
                            <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-accent-gold/10 flex items-center justify-center shrink-0 group-hover:bg-accent-gold/20 transition-colors">
                              <PlayCircle size={12} md:size={14} className="text-accent-gold" />
                            </div>
                            <span className="text-xs md:text-sm font-medium">{lesson}</span>
                          </motion.div>
                        ))}
                      </div>
                      
                      <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="mt-8 md:mt-12 p-5 md:p-6 rounded-xl md:rounded-2xl bg-black/40 border border-white/5 flex flex-col md:flex-row items-center justify-between gap-6"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-full bg-accent-gold/10 flex items-center justify-center text-accent-gold">
                            <Terminal size={18} />
                          </div>
                          <div>
                            <div className="text-xs font-bold text-white mb-0.5">Hands-on Lab</div>
                            <div className="text-[10px] text-text-muted uppercase tracking-widest">Interactive Terminal Session</div>
                          </div>
                        </div>
                        <div className="flex -space-x-3">
                          {[1, 2, 3, 4].map(i => (
                            <img 
                              key={i}
                              src={`https://picsum.photos/seed/student${i + index}/100/100`} 
                              className="w-8 h-8 rounded-full border-2 border-bg-deep"
                              alt="student"
                              referrerPolicy="no-referrer"
                            />
                          ))}
                          <div className="w-8 h-8 rounded-full border-2 border-bg-deep bg-accent-gold/20 flex items-center justify-center text-[10px] font-bold text-accent-gold">
                            +42
                          </div>
                        </div>
                        <button className="w-full md:w-auto px-6 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-bold hover:bg-white/10 transition-colors">
                          Preview Module
                        </button>
                      </motion.div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
