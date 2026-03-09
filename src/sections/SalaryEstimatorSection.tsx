import React, { useState, useEffect, useRef } from 'react';
import { cn } from '../utils/cn';
import { motion, AnimatePresence } from 'motion/react';
import * as d3 from 'd3';

const roles = [
  { id: 'student', label: 'Student', start: '$45k', end: '$125k', growth: [45, 50, 60, 125] },
  { id: 'frontend', label: 'Frontend Dev', start: '$85k', end: '$175k', growth: [85, 105, 135, 175] },
  { id: 'junior', label: 'Junior Dev', start: '$70k', end: '$160k', growth: [70, 95, 125, 160] },
  { id: 'switcher', label: 'Career Switcher', start: '$50k', end: '$145k', growth: [50, 60, 90, 145] },
];

const SalaryChart = ({ data }: { data: number[] }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const width = 400;
    const height = 200;
    const margin = { top: 20, right: 20, bottom: 30, left: 40 };

    const x = d3.scaleLinear()
      .domain([0, data.length - 1])
      .range([margin.left, width - margin.right]);

    const y = d3.scaleLinear()
      .domain([0, (d3.max(data) || 150) * 1.1])
      .range([height - margin.bottom, margin.top]);

    const area = d3.area<number>()
      .x((d, i) => x(i))
      .y0(y(0))
      .y1(d => y(d))
      .curve(d3.curveMonotoneX);

    const line = d3.line<number>()
      .x((d, i) => x(i))
      .y(d => y(d))
      .curve(d3.curveMonotoneX);

    // Gradient
    const gradient = svg.append("defs")
      .append("linearGradient")
      .attr("id", "salary-gradient")
      .attr("x1", "0%")
      .attr("y1", "0%")
      .attr("x2", "0%")
      .attr("y2", "100%");

    gradient.append("stop")
      .attr("offset", "0%")
      .attr("stop-color", "#e6c27a")
      .attr("stop-opacity", 0.3);

    gradient.append("stop")
      .attr("offset", "100%")
      .attr("stop-color", "#e6c27a")
      .attr("stop-opacity", 0);

    // Area
    svg.append("path")
      .datum(data)
      .attr("fill", "url(#salary-gradient)")
      .attr("d", area);

    // Line
    const path = svg.append("path")
      .datum(data)
      .attr("fill", "none")
      .attr("stroke", "#e6c27a")
      .attr("stroke-width", 3)
      .attr("d", line);

    const totalLength = path.node()?.getTotalLength() || 0;

    path
      .attr("stroke-dasharray", totalLength + " " + totalLength)
      .attr("stroke-dashoffset", totalLength)
      .transition()
      .duration(1000)
      .ease(d3.easeLinear)
      .attr("stroke-dashoffset", 0);

    // Dots
    svg.selectAll(".dot")
      .data(data)
      .enter()
      .append("circle")
      .attr("class", "dot")
      .attr("cx", (d, i) => x(i))
      .attr("cy", d => y(d))
      .attr("r", 0)
      .attr("fill", "#e6c27a")
      .attr("stroke", "#0a0a0a")
      .attr("stroke-width", 2)
      .transition()
      .delay((d, i) => i * 200 + 500)
      .duration(500)
      .attr("r", 5);

    // Interactive overlay
    svg.selectAll(".overlay")
      .data(data.map((d, i) => ({ val: d, idx: i })))
      .enter()
      .append("rect")
      .attr("class", "overlay")
      .attr("x", (d) => x(d.idx) - 20)
      .attr("y", 0)
      .attr("width", 40)
      .attr("height", height)
      .attr("fill", "transparent")
      .on("mouseenter", (event, d) => setHoveredIndex(d.idx))
      .on("mouseleave", () => setHoveredIndex(null));

  }, [data]);

  return (
    <div className="relative w-full h-[240px]">
      <svg 
        ref={svgRef} 
        viewBox="0 0 400 200" 
        className="w-full h-full overflow-visible"
      />
      {hoveredIndex !== null && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute bg-bg-panel border border-gold/20 px-3 py-1.5 rounded-lg shadow-xl pointer-events-none z-20"
          style={{ 
            left: `${(hoveredIndex / (data.length - 1)) * 85 + 7.5}%`,
            top: '10%'
          }}
        >
          <div className="text-[10px] text-muted-3 uppercase tracking-widest mb-0.5">Year {hoveredIndex + 1}</div>
          <div className="text-sm font-bold text-gold">${data[hoveredIndex]}k</div>
        </motion.div>
      )}
    </div>
  );
};

export const SalaryEstimatorSection = () => {
  const [selectedRole, setSelectedRole] = useState(roles[1]);

  return (
    <section className="py-24 md:py-32 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div>
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-3 px-3 py-1 rounded-full bg-gold/10 border border-gold/20 mb-6"
          >
            <div className="flex gap-0.5 items-end h-3">
              {[0.4, 0.7, 0.5, 0.9, 0.6, 1].map((h, i) => (
                <motion.div 
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${h * 100}%` }}
                  transition={{ duration: 1, delay: i * 0.1, repeat: Infinity, repeatType: 'reverse' }}
                  className="w-1 bg-gold rounded-full"
                />
              ))}
            </div>
            <span className="text-[10px] font-bold text-gold uppercase tracking-widest">Market Demand +124%</span>
          </motion.div>
          <h2 className="text-3xl md:text-5xl font-serif font-semibold tracking-tight leading-tight mb-6 md:mb-8">
            Career <span className="italic bg-linear-to-br from-[#e6c27a] to-[#cfa85c] bg-clip-text text-transparent">Projection</span> & Salary Growth
          </h2>
          <p className="text-muted-2 mb-10 md:mb-12 text-base md:text-lg font-light">
            Backend engineering is one of the highest-paying roles in tech. See how your salary could grow after mastering these skills.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 mb-8">
            {roles.map((role) => (
              <button
                key={role.id}
                onClick={() => setSelectedRole(role)}
                className={cn(
                  "p-4 md:p-5 rounded-xl md:rounded-2xl border transition-all duration-300 text-left relative overflow-hidden group",
                  selectedRole.id === role.id 
                    ? "border-gold/40 bg-gold/10 text-white shadow-[0_0_20px_rgba(230,194,122,0.1)]" 
                    : "border-white/5 bg-white/5 text-muted-2 hover:border-white/20 hover:bg-white/10"
                )}
              >
                <span className="relative z-10 font-medium text-sm md:text-base">{role.label}</span>
                {selectedRole.id === role.id && (
                  <motion.div 
                    layoutId="active-role"
                    className="absolute inset-0 bg-gold/5 z-0"
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-bg-card border border-white/5 p-6 md:p-10 rounded-[24px] md:rounded-[32px] relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 p-6 opacity-5">
            <div className="text-7xl md:text-9xl font-serif font-bold text-gold">$$$</div>
          </div>

          <div className="flex justify-between items-end mb-10 md:mb-12 relative z-10">
            <div>
              <div className="text-[8px] md:text-[10px] uppercase tracking-[0.2em] text-muted-3 mb-2 font-bold">Starting Salary</div>
              <AnimatePresence mode="wait">
                <motion.div 
                  key={selectedRole.start}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="text-2xl md:text-4xl font-serif text-white font-bold"
                >
                  {selectedRole.start}
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="text-right">
              <div className="text-[8px] md:text-[10px] uppercase tracking-[0.2em] text-muted-3 mb-2 font-bold">After Course</div>
              <AnimatePresence mode="wait">
                <motion.div 
                  key={selectedRole.end}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="text-2xl md:text-4xl font-serif bg-linear-to-br from-[#e6c27a] to-[#cfa85c] bg-clip-text text-transparent font-bold"
                >
                  {selectedRole.end}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="relative z-10">
            <SalaryChart data={selectedRole.growth} />
            
            <div className="flex justify-between mt-6 px-2 md:px-4">
              {['Year 1', 'Year 2', 'Year 3', 'Year 4'].map((label) => (
                <span key={label} className="text-[8px] md:text-[10px] uppercase tracking-widest text-muted-3 font-bold">{label}</span>
              ))}
            </div>
          </div>

          {/* Background decorative elements */}
          <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-linear-to-t from-gold/5 to-transparent pointer-events-none" />
        </div>
      </div>
    </section>
  );
};
