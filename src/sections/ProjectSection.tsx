import React from 'react';
import { motion } from 'motion/react';
import { ScrollReveal } from '../components/ScrollReveal';
import { 
  Users, 
  ShieldCheck, 
  Zap, 
  Database, 
  MapPin, 
  Bell, 
  FileText, 
  Container,
  LayoutDashboard,
  Code2,
  ArrowRight
} from 'lucide-react';

const projectFeatures = [
  {
    icon: <MapPin className="w-5 h-5" />,
    title: "Geographic Filtering",
    description: "Filter complaints by city zones using spatial queries."
  },
  {
    icon: <ShieldCheck className="w-5 h-5" />,
    title: "Multi-role RBAC",
    description: "Complex access control for Citizens, Officials, and Admins."
  },
  {
    icon: <Zap className="w-5 h-5" />,
    title: "Real-time Updates",
    description: "Live status notifications via WebSockets."
  },
  {
    icon: <Database className="w-5 h-5" />,
    title: "AWS S3 Storage",
    description: "Production-grade cloud file storage for attachments."
  },
  {
    icon: <LayoutDashboard className="w-5 h-5" />,
    title: "Analytics Dashboard",
    description: "Generate reports and export data to CSV."
  },
  {
    icon: <Container className="w-5 h-5" />,
    title: "Docker Deployment",
    description: "Containerized production-ready deployment."
  },
  {
    icon: <Bell className="w-5 h-5" />,
    title: "Notification System",
    description: "Automated Email and SMS alerts for critical events."
  },
  {
    icon: <Code2 className="w-5 h-5" />,
    title: "Swagger Docs",
    description: "Full API documentation for professional handoff."
  }
];

const userRoles = [
  {
    id: "01",
    role: "Citizens",
    action: "File complaints with location data and attachments."
  },
  {
    id: "02",
    role: "City Officials",
    action: "Manage zones, track resolution times, and get real-time alerts."
  },
  {
    id: "03",
    role: "Administrators",
    action: "Control the whole system, generate reports, and monitor live."
  }
];

export const ProjectSection = () => {
  return (
    <section className="py-24 md:py-32 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center mb-24 md:mb-32">
          <ScrollReveal>
            <div className="inline-block px-3 py-1 rounded-full bg-accent-gold/10 border border-accent-gold/20 text-accent-gold text-[10px] font-bold uppercase tracking-widest mb-6">
              Capstone Project
            </div>
            <h2 className="text-3xl md:text-6xl font-serif font-semibold tracking-tighter leading-none mb-6 md:mb-8">
              One Project. <span className="italic bg-linear-to-br from-[#e6c27a] to-[#cfa85c] bg-clip-text text-transparent">Real Complexity.</span>
            </h2>
            <p className="text-lg md:text-xl text-text-muted mb-8 leading-relaxed">
              You won't build a fake app for a fake company. You'll build a <span className="text-white font-medium">Smart City Management Platform</span>, the kind of system that actual governments use.
            </p>
            <div className="space-y-6 md:space-y-8">
              {userRoles.map((user, i) => (
                <motion.div 
                  key={user.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-4 md:gap-6 items-start"
                >
                  <span className="text-xl md:text-2xl font-serif text-accent-gold/40 italic">{user.id}</span>
                  <div>
                    <h4 className="text-base md:text-lg font-semibold mb-1 text-white">{user.role}</h4>
                    <p className="text-text-muted text-xs md:text-sm">{user.action}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </ScrollReveal>

          <div className="relative">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="glass-panel p-6 md:p-12 relative z-10 glow-border"
            >
              <div className="flex items-center gap-4 mb-8 md:mb-12">
                <motion.div 
                  animate={{ rotate: [0, 10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-accent-gold/20 flex items-center justify-center text-accent-gold"
                >
                  <LayoutDashboard className="w-5 h-5 md:w-6 md:h-6" />
                </motion.div>
                <div>
                  <h3 className="text-xl md:text-2xl font-serif font-bold">Smart City Platform</h3>
                  <p className="text-[10px] text-text-muted uppercase tracking-widest">Production Infrastructure</p>
                </div>
              </div>

              {/* Visual Architecture Mockup */}
              <div className="space-y-6 relative">
                <motion.div 
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  animate={{ y: [0, -5, 0] }}
                  transition={{ 
                    y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                    opacity: { duration: 0.5 },
                    default: { delay: 0.2 }
                  }}
                  className="flex justify-center relative"
                >
                  <div className="px-4 md:px-6 py-2 md:py-3 rounded-lg md:rounded-xl border border-white/10 bg-white/5 text-xs md:text-sm font-mono flex items-center gap-2 md:gap-3 shadow-lg">
                    <Users className="w-3.5 h-3.5 md:w-4 md:h-4 text-accent-gold" /> Client (React/Mobile)
                  </div>
                  {/* Data Flow Indicator */}
                  <motion.div 
                    animate={{ y: [0, 40], opacity: [0, 1, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="absolute top-full left-1/2 -translate-x-1/2 w-1 h-4 bg-accent-gold/40 blur-[2px]"
                  />
                </motion.div>
                
                <div className="flex justify-center">
                  <motion.div 
                    initial={{ height: 0 }}
                    whileInView={{ height: 32 }}
                    transition={{ delay: 0.4 }}
                    className="w-px bg-linear-to-b from-accent-gold/50 to-transparent" 
                  />
                </div>

                <motion.div 
                  initial={{ scale: 0.9, opacity: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  animate={{ scale: [1, 1.02, 1] }}
                  transition={{ 
                    scale: { duration: 5, repeat: Infinity, ease: "easeInOut" },
                    opacity: { duration: 0.5 },
                    default: { delay: 0.6 }
                  }}
                  className="px-4 md:px-6 py-3 md:py-4 rounded-lg md:rounded-xl border border-accent-gold/30 bg-accent-gold/10 text-center relative shadow-[0_0_30px_rgba(207,168,92,0.1)]"
                >
                  <div className="text-xs md:text-sm font-bold text-accent-gold mb-1">API Gateway</div>
                  <div className="text-[8px] md:text-[10px] text-accent-gold/60 uppercase tracking-widest">Auth • Rate Limiting • Routing</div>
                  <div className="absolute -right-2 md:-right-4 top-1/2 -translate-y-1/2 flex flex-col gap-1">
                    <motion.div 
                      animate={{ scale: [1, 1.2, 1], opacity: [1, 0.6, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]" 
                    />
                  </div>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <motion.div 
                    initial={{ x: -20, opacity: 0 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    animate={{ x: [-2, 2, -2] }}
                    transition={{ 
                      x: { duration: 6, repeat: Infinity, ease: "easeInOut" },
                      opacity: { duration: 0.5 },
                      default: { delay: 0.8 }
                    }}
                    className="p-3 md:p-4 rounded-lg md:rounded-xl border border-white/10 bg-white/5 text-center group hover:border-accent-gold/30 transition-colors"
                  >
                    <div className="text-[10px] md:text-xs font-bold mb-1 group-hover:text-accent-gold transition-colors">PostgreSQL</div>
                    <div className="text-[8px] md:text-[9px] text-text-muted uppercase">Spatial Data</div>
                  </motion.div>
                  <motion.div 
                    initial={{ x: 20, opacity: 0 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    animate={{ x: [2, -2, 2] }}
                    transition={{ 
                      x: { duration: 6, repeat: Infinity, ease: "easeInOut" },
                      opacity: { duration: 0.5 },
                      default: { delay: 0.8 }
                    }}
                    className="p-3 md:p-4 rounded-lg md:rounded-xl border border-white/10 bg-white/5 text-center group hover:border-accent-gold/30 transition-colors"
                  >
                    <div className="text-[10px] md:text-xs font-bold mb-1 group-hover:text-accent-gold transition-colors">Redis</div>
                    <div className="text-[8px] md:text-[9px] text-text-muted uppercase">Real-time Pub/Sub</div>
                  </motion.div>
                </div>

                <motion.div 
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ delay: 1 }}
                  className="flex justify-center"
                >
                  <div className="px-4 md:px-6 py-2 md:py-3 rounded-lg md:rounded-xl border border-white/10 bg-white/5 text-xs md:text-sm font-mono flex items-center gap-2 md:gap-3">
                    <Container className="w-3.5 h-3.5 md:w-4 md:h-4 text-blue-400" /> Docker Swarm / K8s
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {projectFeatures.map((feature, i) => (
            <ScrollReveal key={i} delay={i * 0.05}>
              <div className="glass-panel p-6 h-full hover:border-accent-gold/30 transition-colors group">
                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-text-muted group-hover:text-accent-gold transition-colors mb-4">
                  {feature.icon}
                </div>
                <h4 className="font-bold mb-2 text-white">{feature.title}</h4>
                <p className="text-sm text-text-muted leading-relaxed">{feature.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
