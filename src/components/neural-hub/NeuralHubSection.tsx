import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Play, Atom, RefreshCw, BrainCircuit, Layers, Sparkles } from 'lucide-react';
import {
  dataSources, toolOutputs,
  LEFT_ICONS, RIGHT_ICONS, LEFT_PLAY, RIGHT_PLAY,
  LEFT_MERGE, RIGHT_MERGE, BRAIN_POS, DASHBOARD_BOUNDS,
} from './neuralHubData';
import DashboardMockup from './DashboardMockup';
import FlowParticles from './FlowParticles';
import MobileFeatureList from './MobileFeatureList';

const NeuralHubSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'start center'],
  });
  const rotateX = useTransform(scrollYProgress, [0, 0.25], [6, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.25], [0.5, 1]);
  const scaleVal = useTransform(scrollYProgress, [0, 0.25], [0.85, 1]);
  const yTransform = useTransform(scrollYProgress, [0, 0.25], [80, 0]);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative z-30 pt-0 pb-64 px-8 overflow-hidden"
      style={{ perspective: '1000px', background: '#f0f0f3' }}
    >
      {/* Rounded section divider */}
      <div className="absolute top-0 left-0 right-0 h-[120px] bg-[#0a0a0f] z-0" />
      <div className="relative z-10 -mt-0">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="w-full h-[120px] block" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,0 L1440,0 L1440,40 Q1200,120 720,120 Q240,120 0,40 Z" fill="#0a0a0f" />
        </svg>
      </div>

      {/* SVG Defs for gradients */}
      <svg width="0" height="0" className="absolute">
        <defs>
          <linearGradient id="text-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop stopColor="#e88c45" offset="0%" />
            <stop stopColor="#fce1b6" offset="50%" />
            <stop stopColor="#9bb0ff" offset="100%" />
          </linearGradient>
        </defs>
      </svg>

      {/* Ambient shadow/depth — large soft darks in corners and edges */}
      <div className="absolute pointer-events-none inset-0">
        {/* Top vignette fading from the dark divider */}
        <div className="absolute top-0 left-0 right-0 h-[500px]" style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.08), transparent)' }} />
      </div>

      {/* Colored flare glow orbs — boosted */}
      <div className="absolute pointer-events-none" style={{ top: '60px', left: '50%', transform: 'translateX(-50%)', width: '800px', height: '500px' }}>
        <div className="w-full h-full rounded-full blur-[130px]" style={{ background: 'radial-gradient(ellipse at center, rgba(224,122,48,0.14), rgba(240,194,122,0.06) 40%, transparent 70%)' }} />
      </div>
      <div className="absolute pointer-events-none" style={{ top: '80px', left: '10%', width: '500px', height: '400px' }}>
        <div className="w-full h-full rounded-full blur-[110px]" style={{ background: 'radial-gradient(ellipse at center, rgba(0,170,255,0.1), transparent 70%)' }} />
      </div>
      <div className="absolute pointer-events-none" style={{ top: '80px', right: '10%', width: '500px', height: '400px' }}>
        <div className="w-full h-full rounded-full blur-[110px]" style={{ background: 'radial-gradient(ellipse at center, rgba(129,140,248,0.1), transparent 70%)' }} />
      </div>

      {/* Deep shadow pool behind dashboard */}
      <div className="absolute pointer-events-none" style={{ top: '45%', left: '50%', transform: 'translate(-50%, -50%)', width: '1000px', height: '800px' }}>
        <div className="w-full h-full rounded-full blur-[160px]" style={{ background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.12), rgba(0,0,0,0.04) 50%, transparent 70%)' }} />
      </div>
      {/* Secondary shadow underneath the visualization for depth */}
      <div className="absolute pointer-events-none" style={{ top: '65%', left: '50%', transform: 'translateX(-50%)', width: '700px', height: '300px' }}>
        <div className="w-full h-full rounded-full blur-[100px]" style={{ background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.1), transparent 65%)' }} />
      </div>

      <div className="max-w-7xl mx-auto relative pt-16">
        {/* Section header */}
        <motion.div
          style={{ rotateX, opacity, scale: scaleVal, y: yTransform, transformStyle: 'preserve-3d' }}
          className="mb-8 md:mb-12 text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gray-200 bg-gray-50 text-sm font-medium mb-6 text-gray-600">
            <Layers className="w-4 h-4" />
            <span>The Platform</span>
          </div>
          <h2
            className="text-4xl md:text-6xl font-bold tracking-tighter mb-6 text-gray-900"
            style={{ fontFamily: "'Outfit', sans-serif", letterSpacing: '-0.02em' }}
          >
            The Operating System for <br />
            <span
              className="text-transparent bg-clip-text"
              style={{ backgroundImage: 'linear-gradient(to right, #e07a30, #f0c27a 30%, #d4956a 50%, #8b7ec8 70%, #818cf8)' }}
            >
              Modern Dealerships
            </span>
          </h2>
          <p className="text-gray-500 text-lg md:text-xl max-w-2xl mx-auto font-medium">
            Unify your dealership's data, tools, and workflows into one AI-powered platform designed to run every part of your business.
          </p>

          {/* Custom-built badge */}
          <div className="mt-8 flex justify-center">
            <div
              className="relative inline-flex items-center gap-3 px-6 py-3 rounded-full overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, rgba(232,140,69,0.08), rgba(129,140,248,0.08))',
                border: '1px solid rgba(0,0,0,0.08)',
                boxShadow: '0 2px 12px rgba(0,0,0,0.04), inset 0 1px 0 rgba(255,255,255,0.8)',
              }}
            >
              {/* Shimmer sweep */}
              <motion.div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: 'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.6) 50%, transparent 60%)',
                }}
                animate={{ x: ['-100%', '200%'] }}
                transition={{ duration: 3, repeat: Infinity, repeatDelay: 4, ease: 'easeInOut' }}
              />
              <Sparkles className="w-4 h-4 text-amber-500/80 relative z-10 shrink-0" />
              <span
                className="text-sm font-semibold relative z-10"
                style={{
                  background: 'linear-gradient(to right, #9a6b3a, #6b5b8a)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Every platform is custom-built from the ground up for your dealership
              </span>
            </div>
          </div>
        </motion.div>

        {/* Visualization */}
        {isMobile ? (
          <MobileFeatureList />
        ) : (
          <div className="w-full flex justify-center">
            <div
              className="relative shrink-0"
              style={{
                width: 1200,
                height: 600,
                transform: 'scale(1.15)',
                transformOrigin: 'top center',
              }}
            >
              {/* SVG Connection Lines */}
              <FlowParticles />

              {/* Left Icons */}
              {dataSources.map((src, i) => {
                const pos = LEFT_ICONS[i];
                const Icon = src.icon;
                return (
                  <div
                    key={src.id}
                    className="absolute w-12 h-12 rounded-2xl bg-[#0a0a0f] border border-white/10 flex items-center justify-center z-10"
                    style={{
                      left: pos.x - 24,
                      top: pos.y - 24,
                      boxShadow: `0 8px 24px -4px ${src.color}40, 0 4px 12px rgba(0,0,0,0.3)`,
                    }}
                  >
                    <Icon className="w-6 h-6" style={{ color: src.color }} />
                  </div>
                );
              })}

              {/* Left Play Buttons */}
              {LEFT_PLAY.map((pos, i) => (
                <div
                  key={`lp-${i}`}
                  className="absolute w-6 h-6 rounded-full bg-[#0a0a0f] border border-white/10 flex items-center justify-center z-10"
                  style={{ left: pos.x - 12, top: pos.y - 12, boxShadow: '0 4px 14px -2px rgba(0,0,0,0.3), 0 2px 4px rgba(0,0,0,0.15)' }}
                >
                  <Play className="w-2.5 h-2.5 text-white/60 ml-0.5" fill="currentColor" />
                </div>
              ))}

              {/* Left Merge Node (Atom) */}
              <div
                className="absolute w-8 h-8 rounded-full bg-[#0a0a0f] border border-white/10 flex items-center justify-center z-10"
                style={{ left: LEFT_MERGE.x - 16, top: LEFT_MERGE.y - 16, boxShadow: '0 6px 20px -4px rgba(0,0,0,0.3), 0 3px 8px rgba(0,0,0,0.15)' }}
              >
                <Atom className="w-4 h-4 text-white/60" />
              </div>

              {/* Central Dashboard Wrapper for Glow */}
              <div
                className="absolute z-20"
                style={{
                  left: DASHBOARD_BOUNDS.left,
                  top: DASHBOARD_BOUNDS.top,
                  width: DASHBOARD_BOUNDS.width,
                  height: DASHBOARD_BOUNDS.height,
                }}
              >
                <DashboardMockup />
              </div>

              {/* Right Merge Node (RefreshCw) */}
              <div
                className="absolute w-8 h-8 rounded-full bg-[#0a0a0f] border border-white/10 flex items-center justify-center z-10"
                style={{ left: RIGHT_MERGE.x - 16, top: RIGHT_MERGE.y - 16, boxShadow: '0 6px 20px -4px rgba(0,0,0,0.3), 0 3px 8px rgba(0,0,0,0.15)' }}
              >
                <RefreshCw className="w-4 h-4 text-white/60" />
              </div>

              {/* Right Play Buttons */}
              {RIGHT_PLAY.map((pos, i) => (
                <div
                  key={`rp-${i}`}
                  className="absolute w-6 h-6 rounded-full bg-[#0a0a0f] border border-white/10 flex items-center justify-center z-10"
                  style={{ left: pos.x - 12, top: pos.y - 12, boxShadow: '0 4px 14px -2px rgba(0,0,0,0.3), 0 2px 4px rgba(0,0,0,0.15)' }}
                >
                  <Play className="w-2.5 h-2.5 text-white/60 ml-0.5" fill="currentColor" />
                </div>
              ))}

              {/* Right Icons */}
              {toolOutputs.map((tool, i) => {
                const pos = RIGHT_ICONS[i];
                const Icon = tool.icon;
                return (
                  <div
                    key={tool.id}
                    className="absolute w-12 h-12 rounded-2xl bg-[#0a0a0f] border border-white/10 flex items-center justify-center z-10"
                    style={{
                      left: pos.x - 24,
                      top: pos.y - 24,
                      boxShadow: `0 8px 24px -4px ${tool.color}40, 0 4px 12px rgba(0,0,0,0.3)`,
                    }}
                  >
                    <Icon className="w-6 h-6" style={{ color: tool.color }} />
                  </div>
                );
              })}

              {/* Bottom Center — AI Brain */}
              <div
                className="absolute z-30 flex flex-col items-center"
                style={{
                  left: BRAIN_POS.x,
                  top: BRAIN_POS.y,
                  transform: 'translate(-50%, -50%)',
                }}
              >
                <div className="relative flex items-center justify-center">
                  {/* Animated glowing rings */}
                  {[0, 0.8, 1.6].map((delay) => (
                    <motion.svg
                      key={delay}
                      className="absolute w-14 h-14 overflow-visible"
                      viewBox="0 0 56 56"
                      animate={{ scale: [1, 2, 3], opacity: [0.8, 0.2, 0] }}
                      transition={{ duration: 2.5, repeat: Infinity, ease: 'easeOut', delay }}
                    >
                      <circle
                        cx="28"
                        cy="28"
                        r="27"
                        fill="none"
                        stroke="url(#text-gradient)"
                        strokeWidth="1.5"
                      />
                    </motion.svg>
                  ))}

                  {/* Main brain button */}
                  <motion.div
                    className="w-14 h-14 rounded-full flex items-center justify-center z-10 relative"
                    style={{
                      background:
                        'linear-gradient(#0a0a0f, #0a0a0f) padding-box, linear-gradient(to right, #e88c45, #d4956a, #818cf8) border-box',
                      border: '2px solid transparent',
                    }}
                    animate={{
                      boxShadow: [
                        '0 0 15px rgba(155,176,255,0.3), 0 0 15px rgba(232,140,69,0.3)',
                        '0 0 35px rgba(155,176,255,0.6), 0 0 35px rgba(232,140,69,0.6)',
                        '0 0 15px rgba(155,176,255,0.3), 0 0 15px rgba(232,140,69,0.3)',
                      ],
                    }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                    >
                      <BrainCircuit className="w-6 h-6" stroke="url(#text-gradient)" />
                    </motion.div>
                  </motion.div>
                </div>

                {/* Pill badge */}
                <div className="mt-8 bg-[#0a0a0f] border border-white/10 rounded-full px-4 py-1.5 flex items-center gap-2 shadow-lg z-20">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#e88c45] via-[#d4956a] to-[#818cf8] text-xs font-bold">
                    AI
                  </span>
                  <span className="text-white/50 text-xs">Powered by Limitless Intelligence</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default NeuralHubSection;
