import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { Code2, Cpu, Globe, Sparkles, ChevronRight, Zap, Shield, Database, LayoutTemplate, Bot, MessageSquare, GitBranch, Share2, CheckCircle2, Smartphone, Layers, Users, Calendar, Map, BarChart3, CheckSquare, Ruler, ArrowRight, Play, CreditCard, TrendingUp, DollarSign, Package, Truck, Activity, Box, MousePointer2, Plus, MoreHorizontal, Rocket, Search, PenTool, Server, Quote, MessageCircle, BrainCircuit, CalendarCheck, ArrowDown, Check, Sun, Home, Fan, Shovel, Loader2, Magnet, LayoutDashboard, ArrowUpRight, Bell, Menu, SlidersHorizontal, ArrowUp, MoreVertical, LayoutGrid, ShoppingBag, MessageSquareText, Satellite, RotateCcw, Undo2, Pencil, Tag, Phone, PhoneIncoming, PhoneOutgoing, UserCheck, Timer, Brain, Volume2, Star, Heart, RefreshCw, Car, Wrench } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { AIAgentSection } from './components/AIAgentSection';

const HyperspaceStarfield = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { scrollY } = useScroll();
  const [vh, setVh] = useState(typeof window !== 'undefined' ? window.innerHeight : 1000);

  useEffect(() => {
    const handleResize = () => setVh(window.innerHeight);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Fade out starting at 3.5 screens down, fully gone by 4.5 screens
  const opacity = useTransform(scrollY, [vh * 3.5, vh * 4.5], [1, 0]);

  // Hyperspace charge: 0 = idle, 1 = full warp (triggers launch)
  const chargeRef = useRef(0);
  const hasLaunchedRef = useRef(false);
  const isTransitioningRef = useRef(false);
  const chargeVelocityRef = useRef(0); // smoothed wheel input rate

  // Post-hero scroll velocity tracking (for "traveling through space" in Star Wars section)
  const scrollVelRef = useRef(0);
  const lastScrollYRef = useRef(0);
  const lastScrollTimeRef = useRef(0);

  // Wheel hijack: capture scroll in hero, build hyperspace charge instead
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      const currentScroll = window.scrollY || document.documentElement.scrollTop;

      // Only hijack when at the top (hero section) and haven't launched yet
      if (currentScroll > 5 || hasLaunchedRef.current || isTransitioningRef.current) return;

      // Scrolling down — build charge
      if (e.deltaY > 0) {
        e.preventDefault();
        const delta = Math.min(e.deltaY, 150); // cap single scroll burst
        chargeRef.current = Math.min(1, chargeRef.current + delta * 0.003);
        chargeVelocityRef.current = Math.min(6, chargeVelocityRef.current + delta * 0.015);
      }
      // Scrolling up — drain charge
      else if (e.deltaY < 0 && chargeRef.current > 0) {
        e.preventDefault();
        chargeRef.current = Math.max(0, chargeRef.current - Math.abs(e.deltaY) * 0.004);
        chargeVelocityRef.current = Math.max(0, chargeVelocityRef.current * 0.8);
      }

      // Launch when fully charged
      if (chargeRef.current >= 1 && !isTransitioningRef.current) {
        isTransitioningRef.current = true;
        hasLaunchedRef.current = true;

        // Smooth scroll to the Star Wars section
        window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });

        // After transition completes, reset for normal scrolling
        setTimeout(() => {
          isTransitioningRef.current = false;
        }, 1200);
      }
    };

    // Passive: false is required to allow preventDefault
    window.addEventListener('wheel', handleWheel, { passive: false });
    return () => window.removeEventListener('wheel', handleWheel);
  }, []);

  // Reset when user scrolls back to top
  useEffect(() => {
    const unsubscribe = scrollY.on('change', (v) => {
      if (v <= 0 && hasLaunchedRef.current && !isTransitioningRef.current) {
        hasLaunchedRef.current = false;
        chargeRef.current = 0;
        chargeVelocityRef.current = 0;
      }
    });
    return unsubscribe;
  }, [scrollY]);

  // Charge decay + post-hero scroll velocity tracking
  useEffect(() => {
    const update = () => {
      // Decay charge if not at full
      if (chargeRef.current > 0 && chargeRef.current < 1 && !isTransitioningRef.current) {
        chargeRef.current = Math.max(0, chargeRef.current - 0.003);
      }
      // Decay charge velocity
      chargeVelocityRef.current = Math.max(0, chargeVelocityRef.current * 0.96);

      // Track scroll velocity for post-hero "traveling through space"
      const now = Date.now();
      const currentY = scrollY.get();
      const dt = now - lastScrollTimeRef.current;
      if (dt > 0) {
        const dy = currentY - lastScrollYRef.current;
        const instantVel = Math.abs(dy) / dt;
        // Smooth it: lerp toward target, cap at reasonable cruising speed
        const target = Math.min(instantVel * 4, 3);
        scrollVelRef.current += (target - scrollVelRef.current) * 0.1;
        // Decay when not moving
        if (Math.abs(dy) < 0.5) {
          scrollVelRef.current *= 0.93;
        }
      }
      lastScrollYRef.current = currentY;
      lastScrollTimeRef.current = now;

      requestAnimationFrame(update);
    };
    const id = requestAnimationFrame(update);
    return () => cancelAnimationFrame(id);
  }, [scrollY]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let stars: { x: number; y: number; z: number; size: number; phase: number }[] = [];

    const numStars = 800;

    const initStars = () => {
      stars = [];
      const width = window.innerWidth;
      const height = window.innerHeight;
      for (let i = 0; i < numStars; i++) {
        stars.push({
          x: Math.random() * width - width / 2,
          y: Math.random() * height - height / 2,
          z: Math.random() * width,
          size: Math.random() * 2,
          phase: Math.random() * Math.PI * 2
        });
      }
    };

    initStars();

    const render = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const scrollYValue = scrollY.get();
      const windowHeight = window.innerHeight;

      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }

      // Get current charge and velocity
      const charge = chargeRef.current;
      const vel = chargeVelocityRef.current;

      // Determine if we're in the "arrived" post-hero state
      const isPastHero = scrollYValue > windowHeight * 0.5;

      // Ease the charge for smooth ramp-up (cubic)
      const easedCharge = charge * charge * (3 - 2 * charge);

      // Speed calculation:
      // In hero (charging): stars accelerate with charge — dramatic warp
      // Post-hero (arrived): gentle drift with subtle movement
      let speed: number;
      let trailMultiplier: number;

      if (!isPastHero) {
        // Hero phase: gentle drift when idle, warp when charging
        const idleDrift = 0.6; // stars slowly pass by even when not scrolling
        const warpSpeed = easedCharge * 15;
        speed = idleDrift + vel * (1 + warpSpeed);
        trailMultiplier = Math.max(1.3, vel * (1 + easedCharge * 12)); // slight trail even at idle
      } else {
        // Post-hero: traveling through space — stars drift forward as you scroll
        // Base gentle drift + scroll-driven cruising speed
        const cruiseVel = scrollVelRef.current;
        speed = 0.12 + cruiseVel * 1.5;
        // Short trails that grow slightly when scrolling — not hyperspace, just movement
        trailMultiplier = Math.max(1, cruiseVel * 2);
      }

      speed = Math.max(speed, 0.05);

      ctx.fillStyle = 'black';
      ctx.fillRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const time = Date.now() * 0.001;

      for (let i = 0; i < numStars; i++) {
        const star = stars[i];

        star.z -= speed;

        if (star.z <= 0) {
          star.x = Math.random() * width - width / 2;
          star.y = Math.random() * height - height / 2;
          star.z = width;
        }

        const x = cx + (star.x / star.z) * width;
        const y = cy + (star.y / star.z) * height;

        // Trail length: long dramatic streaks during warp, dots when calm
        const tailZ = star.z + (speed * trailMultiplier);
        const tx = cx + (star.x / tailZ) * width;
        const ty = cy + (star.y / tailZ) * height;

        const depthAlpha = (1 - star.z / width);

        // Twinkle: brighter base so stars pop even at idle
        const twinkle = Math.sin(time * 3 + star.phase) * 0.4 + 0.6; // range 0.2–1.0, faster flicker
        const isActive = (charge > 0.5 && !isPastHero) || (isPastHero && scrollVelRef.current > 0.5);
        const brightness = isActive ? 1 : (0.6 + twinkle * 0.4); // floor of 0.6 instead of 0.5

        // Bigger stars: thicker base line width, extra during warp
        const baseLineWidth = (1 - star.z / width) * 3; // was *2, now *3
        const lineWidth = isPastHero ? baseLineWidth : baseLineWidth * (1 + easedCharge * 1.5);

        ctx.beginPath();
        ctx.strokeStyle = `rgba(255, 255, 255, ${depthAlpha * brightness})`;
        ctx.lineWidth = lineWidth;
        ctx.lineCap = 'round';
        ctx.moveTo(x, y);
        ctx.lineTo(tx, ty);
        ctx.stroke();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    const handleResize = () => initStars();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [scrollY]);

  return <motion.canvas style={{ opacity }} ref={canvasRef} className="fixed inset-0 z-0 pointer-events-none" />;
};

const Beam = () => {
  // Card travels 100vw → -50vw (150vw) in 8s linearly. Beam is at center.
  // Card leading edge hits beam at t≈0.333, fully through at t≈0.52.
  // Start building at 0.25 so it's bright by the time the card touches at 0.333
  const ct = [0, 0.25, 0.33, 0.52, 0.62, 1];

  return (
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[260px] w-full max-w-[600px] pointer-events-none z-20 flex justify-center items-center"
      style={{
        maskImage: 'linear-gradient(to bottom, transparent 0%, black 20%, black 80%, transparent 100%)',
        WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 20%, black 80%, transparent 100%)'
      }}>
      <style>{`
        @keyframes coreFlicker {
          0%, 100% { opacity: 0.85; }
          25% { opacity: 1; }
          50% { opacity: 0.6; }
          75% { opacity: 0.95; }
        }
        @keyframes glowBreathe {
          0%, 100% { opacity: 0.2; transform: scaleX(1); }
          50% { opacity: 0.35; transform: scaleX(1.15); }
        }
        @keyframes riseEmber {
          0% { transform: translate(0, 0) scale(1); opacity: 0; }
          10% { opacity: 1; }
          100% { transform: translate(var(--drift), var(--rise)) scale(0); opacity: 0; }
        }
        .beam-core { animation: coreFlicker 0.15s ease-in-out infinite; }
        .beam-glow-breathe { animation: glowBreathe 3s ease-in-out infinite; }
        .beam-ember { animation: riseEmber var(--dur) ease-out infinite; animation-delay: var(--delay); }
      `}</style>

      {/* Core Beam Layers — always-on subtle beam */}
      <div className="beam-core absolute h-full w-[2px] bg-white z-30"
        style={{ boxShadow: '0 0 4px 1px rgba(255,255,255,1), 0 0 8px 3px rgba(255,255,255,0.5)' }} />
      <div className="beam-core absolute h-full w-[6px] bg-white/60 blur-[3px] z-28" style={{ animationDelay: '0.05s' }} />
      <div className="beam-glow-breathe absolute h-full w-[24px] bg-gradient-to-r from-transparent via-white/20 to-transparent blur-[8px] z-15" />
      <div className="beam-glow-breathe absolute h-full w-[50px] bg-gradient-to-r from-transparent via-white/8 to-transparent blur-[18px] z-10" style={{ animationDelay: '1s' }} />

      {/* Rising Ember Particles — always on, gentle */}
      <div className="absolute inset-0 overflow-visible">
        {[...Array(12)].map((_, i) => {
          const size = Math.random() * 2 + 0.5;
          const isHot = Math.random() > 0.5;
          return (
            <div key={`ember-${i}`} className="beam-ember absolute rounded-full"
              style={{
                width: size, height: size,
                left: `calc(50% + ${(Math.random() - 0.5) * 12}px)`,
                bottom: `${Math.random() * 30}%`,
                background: isHot ? 'radial-gradient(circle, rgba(255,255,255,1), rgba(255,200,120,0.5))' : 'radial-gradient(circle, rgba(255,255,255,0.6), rgba(255,220,160,0.2))',
                boxShadow: isHot ? '0 0 3px rgba(255,200,100,0.8)' : '0 0 2px rgba(255,255,255,0.4)',
                '--drift': `${(Math.random() - 0.5) * 30}px`, '--rise': `${-(Math.random() * 80 + 20)}px`,
                '--dur': `${Math.random() * 2 + 1.5}s`, '--delay': `${Math.random() * 3}s`,
              } as React.CSSProperties} />
          );
        })}
      </div>

      {/* CHARGE-UP: Core brightens — sustains while card passes */}
      <motion.div className="absolute h-full w-[3px] bg-white z-30 blur-[1px]"
        style={{ boxShadow: '0 0 8px 3px rgba(255,255,255,0.8), 0 0 20px 6px rgba(255,255,255,0.3)' }}
        animate={{ scaleX: [1, 1, 4, 4, 1, 1], opacity: [0, 0, 1, 0.9, 0, 0] }}
        transition={{ duration: 8, repeat: Infinity, times: ct, ease: "easeInOut" }} />

      {/* CHARGE-UP: Glow expansion */}
      <motion.div className="absolute h-full w-[40px] z-20"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.5) 35%, rgba(255,255,255,0.9) 50%, rgba(255,255,255,0.5) 65%, transparent)', filter: 'blur(12px)' }}
        animate={{ scaleX: [0, 0, 5, 4.5, 0, 0], opacity: [0, 0, 1, 0.85, 0, 0] }}
        transition={{ duration: 8, repeat: Infinity, times: ct, ease: "easeInOut" }} />

      {/* CHARGE-UP: Wide soft halo */}
      <motion.div className="absolute h-[80%] w-[60px] z-18"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(180,200,255,0.08) 20%, rgba(255,255,255,0.2) 50%, rgba(180,200,255,0.08) 80%, transparent)', filter: 'blur(25px)' }}
        animate={{ scaleX: [0, 0, 6, 5, 0, 0], opacity: [0, 0, 0.8, 0.65, 0, 0] }}
        transition={{ duration: 8, repeat: Infinity, times: ct, ease: "easeInOut" }} />

      {/* CHARGE-UP: Radial bloom */}
      <motion.div className="absolute w-[180px] h-[180px] z-15"
        style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.4) 0%, rgba(255,240,200,0.18) 25%, rgba(200,220,255,0.06) 50%, transparent 70%)', filter: 'blur(8px)' }}
        animate={{ scale: [0, 0, 1.8, 1.5, 0, 0], opacity: [0, 0, 0.9, 0.7, 0, 0] }}
        transition={{ duration: 8, repeat: Infinity, times: ct, ease: "easeInOut" }} />

      {/* CHARGE-UP: Horizontal lens flare */}
      <motion.div className="absolute w-[400px] h-[2px] z-30"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.05) 15%, rgba(255,255,255,0.4) 35%, rgba(255,255,255,1) 50%, rgba(255,255,255,0.4) 65%, rgba(255,255,255,0.05) 85%, transparent)' }}
        animate={{ scaleX: [0, 0, 1.4, 1.2, 0, 0], opacity: [0, 0, 1, 0.8, 0, 0] }}
        transition={{ duration: 8, repeat: Infinity, times: ct, ease: "easeInOut" }} />
      <motion.div className="absolute w-[600px] h-[6px] z-25 blur-[4px]"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(200,210,255,0.03) 15%, rgba(255,255,255,0.15) 40%, rgba(255,255,255,0.3) 50%, rgba(255,255,255,0.15) 60%, rgba(200,210,255,0.03) 85%, transparent)' }}
        animate={{ scaleX: [0, 0, 1.3, 1.1, 0, 0], opacity: [0, 0, 0.8, 0.6, 0, 0] }}
        transition={{ duration: 8, repeat: Infinity, times: ct, ease: "easeInOut" }} />

      {/* CHARGE-UP: Electrical zaps */}
      {[...Array(8)].map((_, i) => {
        const side = i % 2 === 0 ? 1 : -1;
        const yOffset = -40 + (i / 8) * 80;
        const length = 12 + Math.random() * 25;
        const angle = (Math.random() - 0.5) * 40;
        const flickerDur = 0.06 + Math.random() * 0.08;
        const stagger = i * 0.02;
        return (
          <motion.div key={`zap-${i}`} className="absolute z-25"
            style={{
              width: length, height: 1,
              left: side === 1 ? '50%' : `calc(50% - ${length}px)`,
              top: `calc(50% + ${yOffset}px)`,
              background: `linear-gradient(${side === 1 ? '90deg' : '270deg'}, rgba(255,255,255,1), rgba(200,220,255,0.6), transparent)`,
              boxShadow: '0 0 4px rgba(200,220,255,0.8), 0 0 8px rgba(255,255,255,0.3)',
              transform: `rotate(${angle}deg)`,
              animation: `zapFlicker ${flickerDur}s ease-in-out infinite alternate`,
            }}
            animate={{ opacity: [0, 0, 1, 0.8, 0, 0] }}
            transition={{ duration: 8, repeat: Infinity, times: ct, ease: "linear", delay: stagger }} />
        );
      })}

      {/* Zap flicker keyframes */}
      <style>{`
        @keyframes zapFlicker {
          0% { opacity: 1; transform: scaleX(1); }
          50% { opacity: 0.2; transform: scaleX(0.6); }
          100% { opacity: 1; transform: scaleX(1.1); }
        }
      `}</style>
    </div>
  );
};


// --- Showcase Cards for Hero Animation ---

const ReconManagementCard = () => (
  <div className="w-[420px] h-[220px] bg-[#0c0c0c] rounded-2xl shadow-2xl flex flex-col relative overflow-hidden border border-white/10">
    {/* Header */}
    <div className="flex items-center justify-between px-4 py-2 border-b border-white/5 bg-[#111827]">
      <div className="flex items-center gap-2">
        <div className="w-5 h-5 flex items-center justify-center rounded bg-amber-500/20">
          <CheckSquare className="w-3 h-3 text-amber-500" />
        </div>
        <span className="text-[10px] font-bold text-white">Recon Management</span>
      </div>
      <div className="flex items-center gap-1.5">
        <span className="text-[8px] text-amber-400 bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/20">Avg: 4.2 Days</span>
        <Plus className="w-3 h-3 text-gray-500" />
      </div>
    </div>
    {/* Kanban Columns */}
    <div className="flex-1 flex gap-1.5 p-2 overflow-hidden bg-[#080c14]">
      {[
        { title: 'Mechanical', color: 'border-blue-500/30 text-blue-400', cars: [{ id: 'F150', days: 2, urg: 'text-green-400' }, { id: 'Civic', days: 4, urg: 'text-yellow-400' }] },
        { title: 'Detail', color: 'border-purple-500/30 text-purple-400', cars: [{ id: 'Model 3', days: 1, urg: 'text-green-400' }, { id: 'RAV4', days: 6, urg: 'text-red-400' }] },
        { title: 'Photos', color: 'border-orange-500/30 text-orange-400', cars: [{ id: 'Tahoe', days: 1, urg: 'text-green-400' }] },
        { title: 'Ready', color: 'border-green-500/30 text-green-400', cars: [{ id: 'Camry', days: 0, urg: 'text-green-400' }, { id: 'Wrangler', days: 0, urg: 'text-green-400' }] },
      ].map((col, ci) => (
        <div key={ci} className="flex-1 flex flex-col bg-[#0d1117] rounded-lg border border-white/5">
          <div className={`flex items-center justify-between p-1.5 border-b ${col.color}`}>
            <span className="text-[7px] font-bold uppercase tracking-wider">{col.title}</span>
            <span className="text-[6px] text-gray-400 bg-black/40 px-1 rounded">{col.cars.length}</span>
          </div>
          <div className="space-y-1.5 p-1.5 flex-1 overflow-visible">
            {col.cars.map((car, ti) => (
              <div key={ti} className="p-1.5 rounded bg-[#111827] border border-white/5 hover:border-white/20 transition-colors shadow-sm relative group overflow-hidden">
                <div className="absolute top-0 left-0 bottom-0 w-0.5 bg-gradient-to-b from-white/10 to-transparent group-hover:bg-amber-500/50" />
                <div className="flex justify-between items-center mb-1 pl-1">
                  <div className="text-[7px] font-bold text-white">{car.id}</div>
                  <div className={`text-[6px] font-mono ${car.urg}`}>{car.days}d</div>
                </div>
                <div className="flex gap-1 pl-1">
                  <div className="h-0.5 w-1/3 bg-white/10 rounded-full" />
                  <div className="h-0.5 w-1/4 bg-white/20 rounded-full" />
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  </div>
);

const DealPipelineCard = () => (
  <div className="w-[420px] h-[220px] bg-[#0d1117] rounded-2xl shadow-2xl flex relative overflow-hidden border border-white/10">
    <div className="w-10 bg-[#080c14] border-r border-white/5 flex flex-col items-center py-3 gap-3">
      <div className="w-5 h-5 rounded bg-blue-500/20 flex items-center justify-center"><LayoutDashboard className="w-3 h-3 text-blue-400" /></div>
      <div className="w-5 h-5 rounded bg-white/5 flex items-center justify-center"><Users className="w-3 h-3 text-gray-500" /></div>
      <div className="w-5 h-5 rounded bg-white/5 flex items-center justify-center"><DollarSign className="w-3 h-3 text-gray-500" /></div>
    </div>
    <div className="flex-1 p-3">
      <div className="flex justify-between items-center mb-3">
        <span className="text-[10px] font-bold text-white">Deal Pipeline</span>
        <span className="text-[8px] text-gray-500">Q3 2026</span>
      </div>
      <div className="grid grid-cols-3 gap-2 mb-3">
        <div className="p-2 rounded-lg bg-blue-500/10 border border-blue-500/20">
          <div className="text-[7px] text-gray-400">Total Gross</div>
          <div className="text-[11px] font-bold text-blue-400">$182k</div>
        </div>
        <div className="p-2 rounded-lg bg-orange-500/10 border border-orange-500/20">
          <div className="text-[7px] text-gray-400">Active Deals</div>
          <div className="text-[11px] font-bold text-orange-400">42</div>
        </div>
        <div className="p-2 rounded-lg bg-green-500/10 border border-green-500/20">
          <div className="text-[7px] text-gray-400">Close Rate</div>
          <div className="text-[11px] font-bold text-green-400">28%</div>
        </div>
      </div>
      <div className="space-y-1.5">
        {[
          { name: 'Smith, J.', src: 'Walk-in', unit: '2024 F-150', stage: 'Negotiation', gross: '+$3,200', color: 'text-orange-400' },
          { name: 'Davis, R.', src: 'Web Form', unit: '2022 Civic', stage: 'Finance', gross: '+$1,850', color: 'text-blue-400' },
          { name: 'Patel, M.', src: 'Referral', unit: '2023 Model Y', stage: 'Delivered', gross: '+$4,100', color: 'text-green-400' },
        ].map((deal, i) => (
          <div key={i} className="flex items-center justify-between p-1.5 rounded bg-[#111827] border border-white/5">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-[8px] font-bold text-gray-400">{deal.name[0]}</div>
              <div>
                <div className="text-[8px] font-bold text-white">{deal.name}</div>
                <div className="text-[6px] text-gray-500">{deal.src} • {deal.unit}</div>
              </div>
            </div>
            <div className="text-right">
              <div className={`text-[8px] font-bold ${deal.color}`}>{deal.stage}</div>
              <div className="text-[7px] text-green-400 font-mono">{deal.gross}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const InventoryDashboardCard = () => (
  <div className="w-[420px] h-[220px] bg-[#0c0c0c] rounded-2xl shadow-2xl flex flex-col relative overflow-hidden border border-white/10">
    <div className="flex items-center justify-between px-3 py-2 bg-[#111827] border-b border-white/5">
      <div className="flex items-center gap-2">
        <Package className="w-3.5 h-3.5 text-blue-400" />
        <span className="text-[10px] font-bold text-white">Live Lot Inventory</span>
      </div>
      <div className="flex gap-2 text-[7px]">
        <span className="bg-white/10 px-1.5 py-0.5 rounded text-white font-mono">142 Units</span>
      </div>
    </div>
    <div className="flex-1 p-3 flex gap-3">
      {/* Chart side */}
      <div className="w-1/3 flex flex-col gap-2 border-r border-white/5 pr-3">
        <div className="text-[8px] font-bold text-gray-400">Aging Risk (Days)</div>
        <div className="flex-1 flex flex-col justify-end gap-1">
          <div className="flex items-center gap-2 text-[6px]">
            <span className="w-6 text-gray-500">60+</span>
            <div className="h-1.5 bg-red-500/40 rounded-full w-3/4" />
            <span className="text-red-400 font-bold">12</span>
          </div>
          <div className="flex items-center gap-2 text-[6px]">
            <span className="w-6 text-gray-500">30-60</span>
            <div className="h-1.5 bg-yellow-500/40 rounded-full w-full" />
            <span className="text-yellow-400 font-bold">45</span>
          </div>
          <div className="flex items-center gap-2 text-[6px]">
            <span className="w-6 text-gray-500">0-30</span>
            <div className="h-1.5 bg-green-500/40 rounded-full w-5/6" />
            <span className="text-green-400 font-bold">85</span>
          </div>
        </div>
      </div>
      {/* Signals side */}
      <div className="flex-1 flex flex-col">
        <div className="text-[8px] font-bold text-gray-400 mb-2">Buy Signals / Market Alerts</div>
        <div className="space-y-1.5 flex-1 overflow-visible">
          <div className="p-1.5 rounded border border-blue-500/20 bg-blue-500/5">
            <div className="text-[7px] text-blue-400 font-bold mb-0.5">High Demand Alert</div>
            <div className="text-[6px] text-gray-300">2021 Tahoes selling 4 days faster than market average. Adjust pricing +2%.</div>
          </div>
          <div className="p-1.5 rounded border border-red-500/20 bg-red-500/5">
            <div className="text-[7px] text-red-400 font-bold mb-0.5">MMR Drop Detected</div>
            <div className="text-[6px] text-gray-300">VIN Ending 8832 MMR down $500 this week. Re-evaluate lot price.</div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const AIPartnerCard = () => (
  <div className="w-[420px] h-[220px] bg-[#0d1117] rounded-2xl shadow-2xl flex flex-col relative overflow-hidden border border-white/10">
    <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-blue-500/5" />
    <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5">
      <div className="w-6 h-6 rounded bg-purple-500/20 flex items-center justify-center relative">
        <div className="absolute inset-0 rounded bg-purple-400/20 animate-ping" />
        <BrainCircuit className="w-3.5 h-3.5 text-purple-400" />
      </div>
      <div>
        <div className="text-[9px] font-bold text-white tracking-widest uppercase">AI Partner CEO</div>
        <div className="text-[6px] text-green-400 flex items-center gap-1">
          <div className="w-1 h-1 rounded-full bg-green-400 animate-pulse" /> Live Analysis Active
        </div>
      </div>
    </div>
    <div className="flex-1 p-3 flex flex-col gap-2">
      {[
        { time: '2m ago', alert: '4 units at 60+ days — recommend price reduction', action: 'Draft Pricing Matrix', icon: TrendingUp },
        { time: '15m ago', alert: 'Recon avg 9.2 days — 2.7 days above target', action: 'View Bottlenecks', icon: Activity },
        { time: '1h ago', alert: '3 leads went cold — trigger re-engagement sequence', action: 'Approve Sequence', icon: Users },
      ].map((item, i) => (
        <div key={i} className="flex gap-2 bg-[#111827] border border-white/5 rounded-lg p-2 items-center">
          <div className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center shrink-0">
            <item.icon className="w-3 h-3 text-purple-400" />
          </div>
          <div className="flex-1">
            <div className="text-[8px] font-bold text-white">{item.alert}</div>
            <div className="text-[6px] text-gray-500 font-mono">{item.time}</div>
          </div>
          <button className="px-2 py-1 bg-purple-500/20 border border-purple-500/30 rounded text-[6px] font-bold text-purple-300 hover:bg-purple-500/30 transition-colors">
            {item.action}
          </button>
        </div>
      ))}
    </div>
  </div>
);

const showcaseCards = [ReconManagementCard, DealPipelineCard, InventoryDashboardCard, AIPartnerCard];

// --- Code representations for each showcase card ---

const ReconCode = () => (
  <div className="w-[420px] h-[220px] bg-[#0a0a0a] rounded-2xl shadow-[0_0_30px_rgba(0,255,100,0.1)] p-4 flex flex-col relative overflow-hidden border border-green-500/30 font-mono text-[10px]">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,255,100,0.05)_0%,transparent_100%)]" />
    <div className="flex items-center gap-1.5 mb-3 border-b border-green-500/20 pb-2">
      <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
      <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
      <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
      <span className="text-green-500/50 ml-2 text-[8px]">recon-pipeline.tsx</span>
    </div>
    <div className="text-green-400/80 space-y-1 relative z-10 leading-relaxed">
      <p><span className="text-purple-400">const</span> <span className="text-blue-400">ReconPipeline</span> = () =&gt; {'{'}</p>
      <p className="pl-3"><span className="text-purple-400">const</span> [vehicles, moveVehicle] = <span className="text-blue-300">useRecon</span>();</p>
      <p className="pl-3"><span className="text-purple-400">return</span> {'('}</p>
      <p className="pl-6">&lt;<span className="text-red-400">DragDropContext</span> <span className="text-yellow-300">onDragEnd</span>={'{'}moveVehicle{'}'}&gt;</p>
      <p className="pl-9">{'{'}stages.<span className="text-blue-300">map</span>(stage =&gt; {'('}</p>
      <p className="pl-12">&lt;<span className="text-red-400">Stage</span> <span className="text-yellow-300">key</span>={'{'}stage.id{'}'}&gt;</p>
      <p className="pl-15">&lt;<span className="text-red-400">VehicleCard</span> {'...'}<span className="text-yellow-300">vin</span> /&gt;</p>
      <p className="pl-12">&lt;/<span className="text-red-400">Stage</span>&gt;</p>
      <p className="pl-6">&lt;/<span className="text-red-400">DragDropContext</span>&gt;</p>
      <p>{'}'}</p>
    </div>
    <motion.div className="absolute left-0 right-0 top-0 h-0.5 bg-green-500/50 shadow-[0_0_10px_rgba(0,255,100,0.8)] z-20 will-change-transform"
      animate={{ translateY: [0, 220, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "linear" }} />
  </div>
);

const DealCode = () => (
  <div className="w-[420px] h-[220px] bg-[#0a0a0a] rounded-2xl shadow-[0_0_30px_rgba(0,255,100,0.1)] p-4 flex flex-col relative overflow-hidden border border-green-500/30 font-mono text-[10px]">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,255,100,0.05)_0%,transparent_100%)]" />
    <div className="flex items-center gap-1.5 mb-3 border-b border-green-500/20 pb-2">
      <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
      <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
      <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
      <span className="text-green-500/50 ml-2 text-[8px]">deal-pipeline.tsx</span>
    </div>
    <div className="text-green-400/80 space-y-1 relative z-10 leading-relaxed">
      <p><span className="text-purple-400">const</span> <span className="text-blue-400">DealPipeline</span> = <span className="text-purple-400">async</span> () =&gt; {'{'}</p>
      <p className="pl-3"><span className="text-purple-400">const</span> deals = <span className="text-purple-400">await</span> api.<span className="text-blue-300">getActiveDeals</span>();</p>
      <p className="pl-3"><span className="text-purple-400">const</span> gross = <span className="text-blue-300">calcTotalGross</span>(deals);</p>
      <p className="pl-3"><span className="text-purple-400">return</span> {'('}</p>
      <p className="pl-6">&lt;<span className="text-red-400">GrossTracker</span> <span className="text-yellow-300">total</span>={'{'}gross{'}'} /&gt;</p>
      <p className="pl-6">&lt;<span className="text-red-400">DealTable</span> <span className="text-yellow-300">deals</span>={'{'}deals{'}'} /&gt;</p>
      <p className="pl-6">&lt;<span className="text-red-400">StageFilter</span> <span className="text-yellow-300">stages</span>={'{'}stages{'}'} /&gt;</p>
      <p className="pl-3">{')'}</p>
      <p>{'}'}</p>
    </div>
    <motion.div className="absolute left-0 right-0 top-0 h-0.5 bg-green-500/50 shadow-[0_0_10px_rgba(0,255,100,0.8)] z-20 will-change-transform"
      animate={{ translateY: [0, 220, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "linear" }} />
  </div>
);

const InventoryCode = () => (
  <div className="w-[420px] h-[220px] bg-[#0a0a0a] rounded-2xl shadow-[0_0_30px_rgba(0,255,100,0.1)] p-4 flex flex-col relative overflow-hidden border border-green-500/30 font-mono text-[10px]">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,255,100,0.05)_0%,transparent_100%)]" />
    <div className="flex items-center gap-1.5 mb-3 border-b border-green-500/20 pb-2">
      <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
      <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
      <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
      <span className="text-green-500/50 ml-2 text-[8px]">inventory.tsx</span>
    </div>
    <div className="text-green-400/80 space-y-1 relative z-10 leading-relaxed">
      <p><span className="text-purple-400">class</span> <span className="text-blue-400">InventoryManager</span> {'{'}</p>
      <p className="pl-3"><span className="text-blue-300">getAgingReport</span>() {'{'}</p>
      <p className="pl-6"><span className="text-purple-400">const</span> units = <span className="text-purple-400">this</span>.<span className="text-blue-300">getLotUnits</span>();</p>
      <p className="pl-6"><span className="text-purple-400">return</span> units.<span className="text-blue-300">groupBy</span>(<span className="text-orange-300">'daysOnLot'</span>);</p>
      <p className="pl-3">{'}'}</p>
      <p className="pl-3"><span className="text-blue-300">getMarketAlerts</span>() {'{'}</p>
      <p className="pl-6"><span className="text-purple-400">return</span> <span className="text-blue-300">compareMMR</span>(<span className="text-purple-400">this</span>.units);</p>
      <p className="pl-3">{'}'}</p>
      <p>{'}'}</p>
    </div>
    <motion.div className="absolute left-0 right-0 top-0 h-0.5 bg-green-500/50 shadow-[0_0_10px_rgba(0,255,100,0.8)] z-20 will-change-transform"
      animate={{ translateY: [0, 220, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "linear" }} />
  </div>
);

const AICode = () => (
  <div className="w-[420px] h-[220px] bg-[#0a0a0a] rounded-2xl shadow-[0_0_30px_rgba(0,255,100,0.1)] p-4 flex flex-col relative overflow-hidden border border-green-500/30 font-mono text-[10px]">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,255,100,0.05)_0%,transparent_100%)]" />
    <div className="flex items-center gap-1.5 mb-3 border-b border-green-500/20 pb-2">
      <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
      <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
      <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
      <span className="text-green-500/50 ml-2 text-[8px]">ai-partner.tsx</span>
    </div>
    <div className="text-green-400/80 space-y-1 relative z-10 leading-relaxed">
      <p><span className="text-purple-400">const</span> <span className="text-blue-400">AIPartner</span> = () =&gt; {'{'}</p>
      <p className="pl-3"><span className="text-purple-400">const</span> insights = <span className="text-blue-300">useAIAnalysis</span>();</p>
      <p className="pl-3"><span className="text-purple-400">const</span> actions = <span className="text-blue-300">useAutoActions</span>();</p>
      <p className="pl-3"><span className="text-purple-400">return</span> {'('}</p>
      <p className="pl-6">&lt;<span className="text-red-400">InsightFeed</span> <span className="text-yellow-300">data</span>={'{'}insights{'}'}&gt;</p>
      <p className="pl-9">&lt;<span className="text-red-400">ActionButton</span> <span className="text-yellow-300">onClick</span>={'{'}actions.approve{'}'} /&gt;</p>
      <p className="pl-6">&lt;/<span className="text-red-400">InsightFeed</span>&gt;</p>
      <p className="pl-3">{')'}</p>
      <p>{'}'}</p>
    </div>
    <motion.div className="absolute left-0 right-0 top-0 h-0.5 bg-green-500/50 shadow-[0_0_10px_rgba(0,255,100,0.8)] z-20 will-change-transform"
      animate={{ translateY: [0, 220, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "linear" }} />
  </div>
);

const codeCards = [ReconCode, DealCode, InventoryCode, AICode];

const AnimatedCards = ({ cardIndex, onCycleComplete }: { cardIndex: number; onCycleComplete: () => void }) => {
  const CurrentUI = showcaseCards[cardIndex];
  const CurrentCode = codeCards[cardIndex];

  return (
    <div className="absolute inset-0 pointer-events-none">
      {/* Code Layer (Left side - after passing through beam) */}
      <div className="absolute inset-0" style={{ clipPath: 'polygon(0 0, 50% 0, 50% 100%, 0 100%)' }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={`code - ${cardIndex} `}
            className="absolute top-1/2 -translate-y-1/2 will-change-transform"
            initial={{ x: '100vw' }}
            animate={{ x: '-50vw' }}
            transition={{ duration: 8, ease: "linear" }}
          >
            <CurrentCode />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* UI Layer (Right side - before hitting beam) */}
      <div className="absolute inset-0" style={{ clipPath: 'polygon(50% 0, 100% 0, 100% 100%, 50% 100%)' }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={`ui - ${cardIndex} `}
            className="absolute top-1/2 -translate-y-1/2 will-change-transform"
            initial={{ x: '100vw' }}
            animate={{ x: '-50vw' }}
            transition={{ duration: 8, ease: "linear" }}
            onAnimationComplete={onCycleComplete}
          >
            <CurrentUI />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

const HeroAnimation = () => {
  const [cardIndex, setCardIndex] = useState(0);
  const handleCycleComplete = () => setCardIndex(prev => (prev + 1) % showcaseCards.length);

  return (
    <div className="absolute bottom-0 left-0 right-0 h-[280px] z-10 pointer-events-none overflow-hidden">
      <Beam key={`beam-${cardIndex}`} />
      <AnimatedCards cardIndex={cardIndex} onCycleComplete={handleCycleComplete} />
    </div>
  );
};

const FeatureSection = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const rotateX = useTransform(scrollYProgress, [0, 0.3], [45, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.2], [0, 1]);
  const scale = useTransform(scrollYProgress, [0, 0.3], [0.8, 1]);
  const y = useTransform(scrollYProgress, [0, 0.3], [100, 0]);

  return (
    <section ref={ref} className="relative z-30 bg-[#050505] py-32 px-8" style={{ perspective: '1000px' }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          style={{ rotateX, opacity, scale, y, transformStyle: 'preserve-3d' }}
          className="mb-16 md:mb-24 text-center"
        >
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6">
            Your bottleneck is our <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-purple-500">
              blueprint.
            </span>
          </h2>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">
            Every business has friction. We find it, we build around it, and we eliminate it — with custom AI-powered software tailored to how you actually work.
          </p>
        </motion.div>

        {/* Bento Grid — Zigzag layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[340px]">

          {/* Card 1 — Kill the Busywork (1-col) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-[#0a0a0a] rounded-3xl p-8 border border-white/10 relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10 h-full flex flex-col">
              <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Kill the Busywork</h3>
              <p className="text-gray-400 text-sm mb-4">
                Repetitive tasks, manual data entry, follow-ups your team forgets — we build AI-powered automation that handles it all.
              </p>

              {/* Auto-completing task checklist */}
              <div className="mt-auto bg-black/30 rounded-xl border border-white/5 p-3 space-y-2">
                {[
                  'Send follow-up email',
                  'Update CRM record',
                  'Generate invoice',
                  'Schedule meeting'
                ].map((task, i) => (
                  <motion.div
                    key={task}
                    className="flex items-center gap-2"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.5 + i * 0.3 }}
                  >
                    <motion.div
                      className="w-4 h-4 rounded border border-purple-500/40 flex items-center justify-center flex-shrink-0"
                      initial={{ backgroundColor: 'transparent' }}
                      whileInView={{ backgroundColor: 'rgba(168,85,247,0.2)' }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: 0.8 + i * 0.3 }}
                    >
                      <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.2, delay: 0.9 + i * 0.3 }}
                      >
                        <Check className="w-3 h-3 text-purple-400" />
                      </motion.div>
                    </motion.div>
                    <motion.span
                      className="text-xs text-gray-400 flex-1"
                      initial={{ opacity: 0.8 }}
                      whileInView={{ opacity: 0.4, textDecoration: 'line-through' }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: 0.9 + i * 0.3 }}
                    >
                      {task}
                    </motion.span>
                    <motion.span
                      className="text-[10px] px-1.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 font-medium"
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.2, delay: 1.0 + i * 0.3 }}
                    >
                      AUTO
                    </motion.span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Card 2 — Never Lose a Lead (2-col) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="md:col-span-2 bg-[#0a0a0a] rounded-3xl p-8 border border-white/10 relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10 h-full flex flex-col">
              <div className="w-12 h-12 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center mb-4">
                <Magnet className="w-6 h-6 text-orange-400" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Never Lose a Lead</h3>
              <p className="text-gray-400 text-sm max-w-lg mb-4">
                From first touch to booked appointment — AI captures, qualifies, and nurtures every lead. Automated follow-ups, smart outreach, and scheduled meetings so your team only talks to leads that are ready to close.
              </p>

              {/* Lead pipeline funnel */}
              <div className="mt-auto bg-black/30 rounded-xl border border-white/5 p-4">
                <div className="flex items-center justify-between gap-2">
                  {[
                    { label: 'Capture', count: 47 },
                    { label: 'Qualify', count: 32 },
                    { label: 'Nurture', count: 28 },
                    { label: 'Book', count: 19 },
                    { label: 'Close', count: 14 }
                  ].map((stage, i, arr) => (
                    <div key={stage.label} className="flex items-center gap-2 flex-1">
                      <div className="flex flex-col items-center flex-1">
                        <motion.span
                          className="text-lg font-bold text-orange-400"
                          initial={{ opacity: 0, y: 10 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.5, delay: 0.4 + i * 0.15 }}
                        >
                          {stage.count}
                        </motion.span>
                        <span className="text-[10px] text-gray-500 uppercase tracking-wider">{stage.label}</span>
                      </div>
                      {i < arr.length - 1 && (
                        <motion.div
                          className="text-orange-500/40 text-xs"
                          initial={{ opacity: 0 }}
                          whileInView={{ opacity: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.3, delay: 0.6 + i * 0.15 }}
                        >
                          <ChevronRight className="w-3 h-3" />
                        </motion.div>
                      )}
                    </div>
                  ))}
                </div>
                {/* Animated progress bar */}
                <div className="mt-3 h-1 bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-orange-500 to-orange-300 rounded-full"
                    initial={{ width: '0%' }}
                    whileInView={{ width: '100%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 2, delay: 0.5, ease: 'easeOut' }}
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 3 — Software That Fits (2-col) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="md:col-span-2 bg-[#0a0a0a] rounded-3xl p-8 border border-white/10 relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10 h-full flex flex-col md:flex-row gap-8 items-center">
              <div className="flex-1">
                <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-4">
                  <LayoutDashboard className="w-6 h-6 text-blue-400" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Software That Fits</h3>
                <p className="text-gray-400 text-sm">
                  Stop bending your business to fit your software. Client portals, staff management, booking systems, internal dashboards — all custom-built, tailored to your business. No bloat. No compromise.
                </p>
              </div>

              {/* Modular dashboard mockup */}
              <div className="flex-1 w-full max-w-xs">
                <div className="bg-black/40 rounded-xl border border-white/10 overflow-hidden">
                  {/* Browser frame top bar */}
                  <div className="flex items-center gap-1.5 px-3 py-2 border-b border-white/5">
                    <div className="w-2 h-2 rounded-full bg-red-500/50" />
                    <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
                    <div className="w-2 h-2 rounded-full bg-green-500/50" />
                    <div className="ml-2 h-3 w-24 bg-white/5 rounded-sm" />
                  </div>
                  {/* 2x2 module grid */}
                  <div className="grid grid-cols-2 gap-2 p-3">
                    {[
                      { icon: Calendar, label: 'Bookings', color: 'blue' },
                      { icon: Users, label: 'Clients', color: 'blue' },
                      { icon: CheckSquare, label: 'Tasks', color: 'blue' },
                      { icon: TrendingUp, label: 'Revenue', color: 'blue' }
                    ].map((mod, i) => (
                      <motion.div
                        key={mod.label}
                        className="bg-white/5 rounded-lg p-3 border border-white/5 flex flex-col items-center gap-1.5 hover:bg-blue-500/10 hover:border-blue-500/20 transition-colors duration-300"
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: 0.5 + i * 0.15 }}
                      >
                        <mod.icon className="w-4 h-4 text-blue-400/70" />
                        <span className="text-[10px] text-gray-500">{mod.label}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 4 — AI At The Core (1-col) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="bg-[#0a0a0a] rounded-3xl p-8 border border-white/10 relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10 h-full flex flex-col">
              <div className="w-12 h-12 rounded-2xl bg-green-500/10 border border-green-500/20 flex items-center justify-center mb-4">
                <BrainCircuit className="w-6 h-6 text-green-400" />
              </div>
              <h3 className="text-2xl font-bold mb-2">AI At The Core</h3>
              <p className="text-gray-400 text-sm mb-4">
                Not a feature. Not an add-on. AI is built into everything we deliver — powering smarter workflows, sharper insights, and automation that evolves with your business.
              </p>

              {/* Neural network visualization */}
              <div className="mt-auto relative h-32 flex items-center justify-center">
                {/* Center brain node with pulse */}
                <motion.div
                  className="relative z-10 w-14 h-14 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center"
                  animate={{ boxShadow: ['0 0 0 0 rgba(34,197,94,0)', '0 0 24px 8px rgba(34,197,94,0.2)', '0 0 0 0 rgba(34,197,94,0)'] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <BrainCircuit className="w-7 h-7 text-green-400" />
                  </motion.div>
                </motion.div>

                {/* Expanding pulse rings from center */}
                {[0, 1.2, 2.4].map((delay, i) => (
                  <motion.div
                    key={i}
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full border border-green-500/30"
                    animate={{ scale: [1, 3], opacity: [0.4, 0] }}
                    transition={{ duration: 2.5, repeat: Infinity, delay, ease: 'easeOut' }}
                    style={{ zIndex: 5 }}
                  />
                ))}

                {/* Satellite nodes with receive-pulse */}
                {[
                  { label: 'Workflows', top: '2%', left: '10%' },
                  { label: 'Insights', top: '2%', right: '10%' },
                  { label: 'Automation', bottom: '2%', left: '10%' },
                  { label: 'Learning', bottom: '2%', right: '10%' }
                ].map((node, i) => (
                  <motion.div
                    key={node.label}
                    className="absolute flex flex-col items-center gap-1"
                    style={{ top: node.top, bottom: node.bottom, left: node.left, right: node.right, zIndex: 10 }}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.6 + i * 0.15 }}
                  >
                    {/* Satellite dot with glow pulse */}
                    <motion.div
                      className="w-3 h-3 rounded-full bg-green-400/80 border border-green-400/50"
                      animate={{
                        boxShadow: ['0 0 0 0 rgba(34,197,94,0)', '0 0 10px 3px rgba(34,197,94,0.4)', '0 0 0 0 rgba(34,197,94,0)'],
                        scale: [1, 1.3, 1]
                      }}
                      transition={{ duration: 2.5, repeat: Infinity, delay: 0.8 + i * 0.5, ease: 'easeInOut' }}
                    />
                    <span className="text-[9px] text-green-400/60 font-medium">{node.label}</span>
                  </motion.div>
                ))}

                {/* Connecting lines + animated traveling dots */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 6 }}>
                  {/* Static lines */}
                  <line x1="50%" y1="50%" x2="15%" y2="12%" stroke="rgba(34,197,94,0.12)" strokeWidth="1" />
                  <line x1="50%" y1="50%" x2="85%" y2="12%" stroke="rgba(34,197,94,0.12)" strokeWidth="1" />
                  <line x1="50%" y1="50%" x2="15%" y2="88%" stroke="rgba(34,197,94,0.12)" strokeWidth="1" />
                  <line x1="50%" y1="50%" x2="85%" y2="88%" stroke="rgba(34,197,94,0.12)" strokeWidth="1" />

                  {/* Animated energy dots traveling along each line */}
                  {[
                    { x1: '50%', y1: '50%', x2: '15%', y2: '12%', delay: 0 },
                    { x1: '50%', y1: '50%', x2: '85%', y2: '12%', delay: 0.6 },
                    { x1: '50%', y1: '50%', x2: '15%', y2: '88%', delay: 1.2 },
                    { x1: '50%', y1: '50%', x2: '85%', y2: '88%', delay: 1.8 }
                  ].map((line, i) => (
                    <circle key={i} r="2.5" fill="rgba(34,197,94,0.7)">
                      <animate
                        attributeName="cx"
                        values={`${line.x1};${line.x2};${line.x1}`}
                        dur="2.5s"
                        begin={`${line.delay}s`}
                        repeatCount="indefinite"
                      />
                      <animate
                        attributeName="cy"
                        values={`${line.y1};${line.y2};${line.y1}`}
                        dur="2.5s"
                        begin={`${line.delay}s`}
                        repeatCount="indefinite"
                      />
                      <animate
                        attributeName="opacity"
                        values="0;1;0.8;0"
                        dur="2.5s"
                        begin={`${line.delay}s`}
                        repeatCount="indefinite"
                      />
                    </circle>
                  ))}
                </svg>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

const AutomationSection = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [processingStep, setProcessingStep] = useState<number | null>(null);
  const [conversions, setConversions] = useState(124);
  const [messages, setMessages] = useState<{ role: 'user' | 'ai' | 'system', text: string }[]>([]);
  const [selectedDepartment, setSelectedDepartment] = useState('sales');

  const departments = {
    sales: {
      name: 'Sales',
      icon: Car,
      color: 'text-blue-400',
      bg: 'bg-blue-500/10',
      border: 'border-blue-500/20',
      steps: ['Website Lead', 'Qualifying...', 'High Intent', 'Appointment Set', 'Deal Created'],
      events: [
        { type: 'step', value: 0, delay: 0 },
        { type: 'message', value: { role: 'system', text: 'New Lead: John D. (Used Car: "2023 F-150")' }, delay: 800 },
        { type: 'step', value: 1, delay: 2000 },
        { type: 'process', value: 1, delay: 2000 },
        { type: 'message', value: { role: 'ai', text: 'Hi John! I see you are looking at the 2023 F-150. Do you have a trade-in?' }, delay: 3500 },
        { type: 'process', value: null, delay: 3500 },
        { type: 'message', value: { role: 'user', text: 'Yes, I have a 2018 Silverado.' }, delay: 5000 },
        { type: 'process', value: 1, delay: 6000 },
        { type: 'message', value: { role: 'ai', text: 'Great. That F-150 is still available. Shall I schedule a test drive for you?' }, delay: 7500 },
        { type: 'process', value: null, delay: 7500 },
        { type: 'message', value: { role: 'user', text: 'Yes please. Tomorrow morning?' }, delay: 9000 },
        { type: 'step', value: 2, delay: 10000 },
        { type: 'process', value: 2, delay: 10000 },
        { type: 'step', value: 3, delay: 12000 },
        { type: 'process', value: 3, delay: 12000 },
        { type: 'message', value: { role: 'ai', text: 'I have an opening at 10am. Does that work?' }, delay: 13500 },
        { type: 'process', value: null, delay: 13500 },
        { type: 'message', value: { role: 'user', text: 'That works perfectly.' }, delay: 15000 },
        { type: 'message', value: { role: 'system', text: 'Appointment Scheduled: Tomorrow, 10am' }, delay: 16500 },
        { type: 'step', value: 4, delay: 18000 },
        { type: 'process', value: 4, delay: 18000 },
        { type: 'message', value: { role: 'system', text: 'CRM Updated: High Intent Buyer' }, delay: 19500 },
        { type: 'process', value: null, delay: 19500 },
        { type: 'conversion', value: 1, delay: 19500 }
      ]
    },
    service: {
      name: 'Service',
      icon: Wrench,
      color: 'text-red-400',
      bg: 'bg-red-500/10',
      border: 'border-red-500/20',
      steps: ['Service Request', 'Diagnosing...', 'Parts Check', 'Appointment Set', 'RO Created'],
      events: [
        { type: 'step', value: 0, delay: 0 },
        { type: 'message', value: { role: 'system', text: 'Service Lead: Sarah M. (Issue: "Check Engine Light")' }, delay: 800 },
        { type: 'step', value: 1, delay: 2000 },
        { type: 'process', value: 1, delay: 2000 },
        { type: 'message', value: { role: 'ai', text: 'Hi Sarah, sorry to hear about the check engine light. Are there any other symptoms?' }, delay: 3500 },
        { type: 'process', value: null, delay: 3500 },
        { type: 'message', value: { role: 'user', text: 'It is idling a bit rough.' }, delay: 5000 },
        { type: 'process', value: 1, delay: 6000 },
        { type: 'message', value: { role: 'ai', text: 'Understood. We should get that hooked up to our diagnostic machine. Can you bring it in tomorrow?' }, delay: 7500 },
        { type: 'process', value: null, delay: 7500 },
        { type: 'message', value: { role: 'user', text: 'I can do anytime after 1pm.' }, delay: 9000 },
        { type: 'step', value: 2, delay: 10000 },
        { type: 'process', value: 2, delay: 10000 },
        { type: 'step', value: 3, delay: 12000 },
        { type: 'process', value: 3, delay: 12000 },
        { type: 'message', value: { role: 'ai', text: 'I have a bay open at 1:30pm with a senior tech. Shall I book it?' }, delay: 13500 },
        { type: 'process', value: null, delay: 13500 },
        { type: 'message', value: { role: 'user', text: 'Yes, please do.' }, delay: 15000 },
        { type: 'message', value: { role: 'system', text: 'Appointment Scheduled: Tomorrow, 1:30pm' }, delay: 16500 },
        { type: 'step', value: 4, delay: 18000 },
        { type: 'process', value: 4, delay: 18000 },
        { type: 'message', value: { role: 'system', text: 'Repair Order (RO) Created in DMS' }, delay: 19500 },
        { type: 'process', value: null, delay: 19500 },
        { type: 'conversion', value: 1, delay: 19500 }
      ]
    },
    finance: {
      name: 'Finance',
      icon: DollarSign,
      color: 'text-green-400',
      bg: 'bg-green-500/10',
      border: 'border-green-500/20',
      steps: ['Credit App', 'Structuring...', 'Lender Match', 'Approval Found', 'Deal Desk'],
      events: [
        { type: 'step', value: 0, delay: 0 },
        { type: 'message', value: { role: 'system', text: 'New App: Mike R. (Income: $85k, Score: ~680)' }, delay: 800 },
        { type: 'step', value: 1, delay: 2000 },
        { type: 'process', value: 1, delay: 2000 },
        { type: 'message', value: { role: 'ai', text: 'Hi Mike, your application is received. Do you have a down payment amount in mind?' }, delay: 3500 },
        { type: 'process', value: null, delay: 3500 },
        { type: 'message', value: { role: 'user', text: 'I can put down about $3,000.' }, delay: 5000 },
        { type: 'process', value: 1, delay: 6000 },
        { type: 'message', value: { role: 'ai', text: 'Great. Let me run this through our network to find the best rates for your 2021 Tahoe.' }, delay: 7500 },
        { type: 'process', value: null, delay: 7500 },
        { type: 'message', value: { role: 'system', text: 'Running AI Lender Match...' }, delay: 9000 },
        { type: 'step', value: 2, delay: 10000 },
        { type: 'process', value: 2, delay: 10000 },
        { type: 'step', value: 3, delay: 12000 },
        { type: 'process', value: 3, delay: 12000 },
        { type: 'message', value: { role: 'ai', text: 'Good news! I secured an approval at 6.9% for 72 months. Your payment would be $680/mo.' }, delay: 13500 },
        { type: 'process', value: null, delay: 13500 },
        { type: 'message', value: { role: 'user', text: 'That sounds perfect. When can I sign?' }, delay: 15000 },
        { type: 'message', value: { role: 'system', text: 'Deal sent to F&I Queue' }, delay: 16500 },
        { type: 'step', value: 4, delay: 18000 },
        { type: 'process', value: 4, delay: 18000 },
        { type: 'message', value: { role: 'system', text: 'Deal Desk Updated' }, delay: 19500 },
        { type: 'process', value: null, delay: 19500 },
        { type: 'conversion', value: 1, delay: 19500 }
      ]
    }
  };

  useEffect(() => {
    let timeouts: NodeJS.Timeout[] = [];
    const currentEvents = departments[selectedDepartment as keyof typeof departments].events;

    const runSequence = () => {
      setMessages([]);
      setActiveStep(0);
      setProcessingStep(null);

      currentEvents.forEach((event) => {
        const timeout = setTimeout(() => {
          if (event.type === 'step') setActiveStep(event.value as number);
          if (event.type === 'process') setProcessingStep(event.value as number | null);
          if (event.type === 'message') setMessages(prev => [...prev, event.value as any]);
          if (event.type === 'conversion') setConversions(c => c + 1);
        }, event.delay);
        timeouts.push(timeout);
      });

      // Reset loop
      const resetTimeout = setTimeout(() => {
        runSequence();
      }, 20000);
      timeouts.push(resetTimeout);
    };

    runSequence();

    return () => timeouts.forEach(clearTimeout);
  }, [selectedDepartment]);

  return (
    <section className="relative z-30 bg-[#050505] py-24 px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative z-10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#00aaff]/10 border border-[#00aaff]/20 text-sm text-[#00aaff] mb-6">
            <Bot className="w-4 h-4" />
            <span>24/7 AI Receptionist</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-6 leading-tight">
            The BDC agent that <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00aaff] to-[#00d4ff]">
              never sleeps.
            </span>
          </h2>

          <p className="text-gray-400 text-lg mb-8 leading-relaxed">
            Stop losing car buyers to slow dealership response times. Our AI answers questions about inventory, qualifies trade-ins, and books test drives around the clock. Over 60% of leads come after hours — now you can catch them all.
          </p>

          <div className="space-y-4">
            {[
              { icon: MessageSquare, title: "Instant Lead Capture", desc: "Engage prospects the second they show interest on your site." },
              { icon: Bot, title: "24/7 Customer Support", desc: "Resolve issues and answer inventory queries instantly, day or night." },
              { icon: CalendarCheck, title: "Automated Booking", desc: "Turn conversations into showroom appointments automatically." }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + (i * 0.1) }}
                className="flex items-start gap-4 p-4 rounded-xl bg-[#111827] border border-white/5 hover:border-[#00aaff]/20 transition-colors"
              >
                <div className="p-2 rounded-lg bg-[#00aaff]/20 text-[#00aaff]">
                  <item.icon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-white">{item.title}</h4>
                  <p className="text-sm text-gray-400">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right Visualization - Workflow Diagram */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          {/* Background Glow */}
          <div className="absolute inset-0 bg-gradient-to-tr from-[#00aaff]/20 via-[#00d4ff]/20 to-purple-500/20 blur-3xl rounded-full opacity-30" />

          {/* Diagram Container */}
          <div className="relative bg-[#0a0a0a] border border-white/10 rounded-2xl shadow-2xl overflow-hidden min-h-[600px] flex flex-col md:flex-row">
            {/* Grid Pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:24px_24px]" />

            {/* Department Selector */}
            <div className="absolute top-4 left-4 right-4 z-20 flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
              {Object.entries(departments).map(([key, data]) => (
                <button
                  key={key}
                  onClick={() => setSelectedDepartment(key)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-all whitespace-nowrap ${selectedDepartment === key
                    ? `${data.bg} ${data.color} border ${data.border}`
                    : 'bg-white/5 text-gray-400 border border-white/5 hover:bg-white/10'
                    }`}
                >
                  <data.icon className="w-3 h-3" />
                  {data.name}
                </button>
              ))}
            </div>

            {/* Left Column: Workflow Tree */}
            <div className="relative z-10 w-full md:w-1/2 p-8 pt-20 border-r border-white/5 flex flex-col items-center justify-center gap-8">
              {[
                { icon: Globe, label: 'Lead Source' },
                { icon: Bot, label: 'AI Agent' },
                { icon: BrainCircuit, label: 'Decision Logic' },
                { icon: CalendarCheck, label: 'Booking' },
                { icon: Database, label: 'CRM Update' },
              ].map((node, i) => (
                <div key={i} className="relative flex flex-col items-center">
                  {/* Connecting Line */}
                  {i > 0 && (
                    <div className={`absolute -top-8 w-0.5 h-8 ${activeStep >= i ? 'bg-blue-500' : 'bg-white/10'} transition-colors duration-500`} />
                  )}

                  {/* Node */}
                  <motion.div
                    animate={{
                      scale: activeStep === i ? 1.1 : 1,
                      borderColor: activeStep === i ? 'rgba(59, 130, 246, 0.5)' : 'rgba(255, 255, 255, 0.1)',
                      backgroundColor: activeStep === i ? 'rgba(59, 130, 246, 0.1)' : 'rgba(26, 26, 26, 1)'
                    }}
                    className="w-48 p-3 rounded-xl border bg-[#1a1a1a] flex items-center gap-3 relative z-10 shadow-lg"
                  >
                    <div className={`p-2 rounded-lg ${activeStep >= i ? 'bg-blue-500/20 text-blue-400' : 'bg-white/5 text-gray-500'} transition-colors duration-300 relative`}>
                      <node.icon className="w-5 h-5" />
                      {processingStep === i && (
                        <div className="absolute inset-0 bg-[#1a1a1a] rounded-lg flex items-center justify-center">
                          <Loader2 className="w-4 h-4 text-blue-400 animate-spin" />
                        </div>
                      )}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white">{node.label}</div>
                      <div className="text-[10px] text-gray-400 h-3 flex items-center">
                        <AnimatePresence mode="wait">
                          {activeStep >= i && (
                            <motion.span
                              key="text"
                              initial={{ opacity: 0, y: 5 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0 }}
                            >
                              {industries[selectedIndustry as keyof typeof industries].steps[i]}
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                    {activeStep === i && (
                      <motion.div
                        layoutId="active-glow"
                        className="absolute inset-0 rounded-xl bg-blue-500/10 blur-md -z-10"
                      />
                    )}
                  </motion.div>
                </div>
              ))}
            </div>

            {/* Right Column: Live Chat & Stats */}
            <div className="relative z-10 w-full md:w-1/2 bg-[#050505]/50 flex flex-col pt-16">
              {/* Stats Header */}
              <div className="h-16 border-b border-white/5 flex items-center justify-between px-6">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-xs font-mono text-green-400">LIVE</span>
                </div>
                <div className="text-right">
                  <div className="text-[10px] text-gray-500 uppercase tracking-wider">Conversions</div>
                  <div className="text-lg font-bold text-white font-mono">{conversions}</div>
                </div>
              </div>

              {/* Chat Area */}
              <div className="flex-1 p-6 overflow-y-auto space-y-4 font-mono text-sm">
                <AnimatePresence mode="popLayout">
                  {messages.map((msg, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: 10, scale: 0.95 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      className={`flex flex-col ${msg.role === 'user' ? 'items-end' :
                        msg.role === 'system' ? 'items-center my-4' : 'items-start'
                        }`}
                    >
                      {msg.role === 'system' ? (
                        <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] text-gray-400 flex items-center gap-2">
                          {msg.text.includes('Lead') && <Globe className="w-3 h-3" />}
                          {msg.text.includes('Appointment') && <Calendar className="w-3 h-3 text-purple-400" />}
                          {msg.text.includes('Deal') && <CheckCircle2 className="w-3 h-3 text-green-400" />}
                          {msg.text}
                        </span>
                      ) : (
                        <div className={`max-w-[85%] p-3 rounded-xl text-xs leading-relaxed ${msg.role === 'user'
                          ? 'bg-blue-600 text-white rounded-tr-none'
                          : 'bg-[#1a1a1a] border border-white/10 text-gray-300 rounded-tl-none'
                          }`}>
                          {msg.text}
                        </div>
                      )}
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Input Area (Visual only) */}
              <div className="p-4 border-t border-white/5">
                <div className="h-10 bg-[#1a1a1a] rounded-lg border border-white/5 flex items-center px-4 text-xs text-gray-600">
                  {processingStep !== null ? 'AI is typing...' : 'Waiting for reply...'}
                </div>
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
};

const MobileAppSection = () => {
  const [activeMode, setActiveMode] = useState<'lead' | 'internal' | 'dashboard'>('lead');
  const [selectedRoofColor, setSelectedRoofColor] = useState(0);

  const roofOptions = [
    { name: 'Harbor Blue', color: '#3b526b', colorAlt: '#2a3d52', colorLight: '#4e6680', image: 'https://image2url.com/r2/default/images/1772636129988-0f8acdee-fb61-4210-8055-3ec414cf1107.blob', swatch: '/swatches/Blue.png' },
    { name: 'Onyx Black', color: '#1a1a1a', colorAlt: '#0f0f0f', colorLight: '#2a2a2a', image: 'https://image2url.com/r2/default/images/1772636123279-732372ad-f956-4e46-86d5-277be74491a2.blob', swatch: '/swatches/Black.png' },
    { name: 'Estate Grey', color: '#7a8290', colorAlt: '#636a76', colorLight: '#949baa', image: 'https://image2url.com/r2/default/images/1772636857368-ba160338-c148-4870-83c6-e8f8c4094b82.blob', swatch: '/swatches/Grey.png' },
    { name: 'Teak Brown', color: '#5d4b3e', colorAlt: '#453528', colorLight: '#756052', image: 'https://image2url.com/r2/default/images/1772636154747-5834e8fb-ebe8-42ba-b6fb-823d2b04eee7.blob', swatch: '/swatches/Brown.png' }
  ];

  const modes = {
    lead: {
      title: "Lead Magnet Apps",
      desc: "Turn visitors into leads with custom calculators, design tools, and quote generators.",
      color: "from-green-400 to-emerald-600",
      icon: Magnet,
      screen: (
        <div className="h-full flex flex-col bg-[#0a0a0a]">
          {/* Header */}
          <div className="p-4 border-b border-white/5 flex justify-between items-center bg-[#0a0a0a]/80 backdrop-blur-md sticky top-0 z-20">
            <div className="font-bold text-white">RoofVisualizer™</div>
            <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
              <Home className="w-4 h-4 text-green-400" />
            </div>
          </div>

          {/* Main Visualizer Area */}
          <div className="relative h-64 bg-gray-800 overflow-hidden group">
            <img
              src={roofOptions[selectedRoofColor].image}
              onError={(e) => {
                e.currentTarget.src = "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80";
              }}
              alt="House with visible roof"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            {/* Overlay UI */}
            <div className="absolute top-4 right-4 bg-[#1a1a1a]/90 backdrop-blur-md rounded-full px-3 py-1.5 border border-white/10 flex items-center gap-2 shadow-2xl">
              <Pencil className="w-3 h-3 text-green-400" />
              <span className="text-[10px] font-bold text-white tracking-wide">
                4,375 sq-ft
              </span>
            </div>
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-4">
              <div className="text-xs text-gray-300 mb-1">Selected Style</div>
              <div className="text-white font-medium">Architectural Shingle - {roofOptions[selectedRoofColor].name}</div>
            </div>
          </div>

          {/* Controls */}
          <div className="p-5 space-y-5 flex-1 bg-[#0a0a0a]">
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label className="text-xs font-medium text-gray-400">Shingle Color</label>
                <span className="text-[10px] text-green-400">In Stock</span>
              </div>
              <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                {roofOptions.map((c, i) => (
                  <div key={i} onClick={() => setSelectedRoofColor(i)} className="flex flex-col items-center gap-1.5 min-w-[60px] cursor-pointer group">
                    <div
                      className={`w-14 h-14 rounded-xl border-2 shadow-lg transition-all overflow-hidden ${selectedRoofColor === i ? 'border-green-500 scale-110' : 'border-white/10 group-hover:border-white/30'}`}
                      style={{
                        backgroundImage: `url(${c.swatch})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center'
                      }}
                    />
                    <span className={`text-[10px] ${selectedRoofColor === i ? 'text-white font-medium' : 'text-gray-500'}`}>{c.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-4">
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm font-medium text-white">Material Options</span>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 rounded-lg bg-[#0a0a0a] border border-white/5 cursor-pointer hover:border-white/20 transition-colors">
                  <div>
                    <div className="text-xs text-gray-400 mb-0.5">Shingle Type</div>
                    <div className="text-sm font-medium text-white">Architectural Premium</div>
                  </div>
                  <div className="w-5 h-5 rounded-full bg-blue-500/10 flex items-center justify-center">
                    <Check className="w-3 h-3 text-blue-400" />
                  </div>
                </div>
              </div>
            </div>

            <button className="w-full py-3.5 rounded-xl bg-green-500 hover:bg-green-400 text-black font-bold text-sm shadow-lg shadow-green-500/20 transition-all active:scale-95 flex items-center justify-center gap-2">
              <PenTool className="w-4 h-4" />
              Save Design to Profile
            </button>
          </div>
        </div>
      )
    },
    internal: {
      title: "Internal Team Tools",
      desc: "Streamline operations with custom apps for crew management, dispatch, and inventory.",
      color: "from-blue-400 to-indigo-600",
      icon: Users,
      screen: (
        <div className="h-full flex flex-col bg-[#0a0a0a]">
          {/* Map Header */}
          <div className="relative h-1/2 bg-gray-900 overflow-hidden">
            <img
              src="https://image2url.com/r2/default/images/1772638571855-881799b6-ed95-4656-ab9d-4490e599d19f.blob"
              alt="Chicago Area Map"
              className="absolute inset-0 w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0a0a0a]" />

            {/* Map Markers */}
            {[
              { x: '25%', y: '45%', color: 'bg-blue-500', label: 'Naperville' },
              { x: '45%', y: '65%', color: 'bg-green-500', label: 'Orland Park' },
              { x: '55%', y: '35%', color: 'bg-orange-500', label: 'Chicago' }
            ].map((m, i) => (
              <div key={i} className="absolute transform -translate-x-1/2 -translate-y-1/2" style={{ left: m.x, top: m.y }}>
                <div className={`w-3 h-3 ${m.color} rounded-full shadow-[0_0_15px_rgba(59,130,246,0.5)] animate-pulse`} />
                <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-black/80 text-[8px] text-white px-1.5 py-0.5 rounded border border-white/10 whitespace-nowrap">
                  {m.label}
                </div>
              </div>
            ))}

            {/* Floating Search */}
            <div className="absolute top-4 left-4 right-4">
              <div className="bg-[#1a1a1a]/90 backdrop-blur-md border border-white/10 rounded-xl p-2 flex items-center gap-2 shadow-xl">
                <Search className="w-4 h-4 text-gray-400 ml-1" />
                <input type="text" placeholder="Search crews or jobs..." className="bg-transparent text-xs text-white placeholder-gray-500 outline-none flex-1" />
                <div className="w-6 h-6 rounded-lg bg-blue-500/20 flex items-center justify-center">
                  <Map className="w-3 h-3 text-blue-400" />
                </div>
              </div>
            </div>
          </div>

          {/* Dispatch List */}
          <div className="flex-1 bg-[#0a0a0a] rounded-t-2xl -mt-4 relative z-10 border-t border-white/10 p-4 flex flex-col">
            <div className="flex justify-between items-center mb-4">
              <h4 className="font-bold text-white text-sm">Active Dispatches</h4>
              <span className="text-[10px] bg-blue-500/10 text-blue-400 px-2 py-1 rounded-full border border-blue-500/20">3 Active</span>
            </div>

            <div className="space-y-3 overflow-y-auto flex-1 pr-1 custom-scrollbar">
              {[
                { id: '#2049', type: 'Install', loc: '124 Maple Ave, Naperville', status: 'En Route', time: '12m', crew: 'Crew A', color: 'text-blue-400 bg-blue-500/10' },
                { id: '#2050', type: 'Repair', loc: '880 Oak St, Orland Park', status: 'On Site', time: '2h', crew: 'Crew B', color: 'text-green-400 bg-green-500/10' },
                { id: '#2051', type: 'Quote', loc: '45 Pine Ln, Chicago', status: 'Pending', time: '4:00 PM', crew: 'Crew C', color: 'text-orange-400 bg-orange-500/10' },
              ].map((job, i) => (
                <div key={i} className="p-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors group cursor-pointer">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-2">
                      <div className={`w-8 h-8 rounded-lg ${job.color} flex items-center justify-center`}>
                        <Truck className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-white">{job.type} {job.id}</div>
                        <div className="text-[10px] text-gray-500">{job.loc}</div>
                      </div>
                    </div>
                    <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded ${job.color}`}>{job.status}</span>
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-gray-500 pl-10">
                    <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {job.crew}</span>
                    <span className="flex items-center gap-1"><Activity className="w-3 h-3" /> {job.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )
    },
    dashboard: {
      title: "Business Dashboards",
      desc: "Real-time analytics and CRM in your pocket. Monitor performance from anywhere.",
      color: "from-purple-400 to-pink-600",
      icon: LayoutDashboard,
      screen: (
        <div className="h-full flex flex-col bg-[#0f1014] text-white font-sans overflow-hidden relative">
          {/* Header */}
          <div className="px-6 pt-6 pb-4 flex justify-between items-center bg-[#0f1014] z-10">
            <div className="w-10 h-10 rounded-xl bg-[#1a1b21] flex items-center justify-center border border-white/5">
              <Menu className="w-5 h-5 text-gray-400" />
            </div>
            <h2 className="text-lg font-semibold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">Overview</h2>
            <div className="w-10 h-10 rounded-xl bg-[#1a1b21] flex items-center justify-center border border-white/5 relative">
              <Bell className="w-5 h-5 text-gray-400" />
              <div className="absolute top-2.5 right-3 w-2 h-2 bg-red-500 rounded-full border-2 border-[#1a1b21]" />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto custom-scrollbar px-6 pb-24">
            {/* Search */}
            <div className="relative mb-8">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input
                type="text"
                placeholder="Search"
                className="w-full h-12 bg-[#1a1b21] rounded-2xl pl-12 pr-12 text-sm text-white placeholder-gray-500 border border-white/5 focus:outline-none focus:border-blue-500/50 transition-colors"
              />
              <SlidersHorizontal className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            </div>

            {/* Revenue Statistics */}
            <div className="mb-8">
              <h3 className="text-base font-semibold mb-4">Revenue Statistics</h3>
              <div className="grid grid-cols-2 gap-4">
                {/* Net Revenue Card */}
                <div className="p-4 rounded-2xl bg-[#1a1b21] border border-blue-500/30 relative overflow-hidden group">
                  <div className="absolute inset-0 bg-blue-500/5 group-hover:bg-blue-500/10 transition-colors" />
                  <div className="relative z-10">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-xs text-gray-400">Net Revenue</span>
                      <MoreHorizontal className="w-4 h-4 text-gray-500" />
                    </div>
                    <div className="text-xl font-bold text-blue-400 mb-2">$223,180</div>
                    <div className="flex items-center gap-1 text-[10px] text-green-400 bg-green-400/10 w-fit px-1.5 py-0.5 rounded">
                      <ArrowUp className="w-3 h-3" />
                      <span>+8% vs last week</span>
                    </div>
                  </div>
                </div>

                {/* Net Lead Value Card */}
                <div className="p-4 rounded-2xl bg-[#1a1b21] border border-white/5 relative overflow-hidden">
                  <div className="relative z-10">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-xs text-gray-400">Net Lead Value</span>
                    </div>
                    <div className="text-xl font-bold text-orange-400 mb-2">$102,340</div>
                    <div className="flex items-center gap-1 text-[10px] text-red-400 bg-red-400/10 w-fit px-1.5 py-0.5 rounded">
                      <ArrowDown className="w-3 h-3" />
                      <span>-4% vs last week</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Leads Statistics */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-base font-semibold">Leads Statistics</h3>
                <span className="text-xs text-blue-400 font-medium cursor-pointer hover:text-blue-300 transition-colors">view more</span>
              </div>

              <div className="p-5 rounded-3xl bg-[#1a1b21] border border-white/5">
                {/* Tabs */}
                <div className="flex items-center justify-between mb-6 border-b border-white/5 pb-2">
                  {['5m', '24h', '7d', '30d'].map((t, i) => (
                    <div key={t} className={`text-xs font-medium px-3 py-1.5 rounded-lg cursor-pointer transition-colors ${t === '7d' ? 'bg-blue-500/20 text-blue-400' : 'text-gray-500 hover:text-gray-300'}`}>
                      {t}
                    </div>
                  ))}
                  <div className="p-1.5 rounded-lg hover:bg-white/5 cursor-pointer">
                    <SlidersHorizontal className="w-4 h-4 text-gray-500" />
                  </div>
                </div>

                {/* Chart */}
                <div className="h-48 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={[
                      { name: 'Mon', organic: 400, referral: 240 },
                      { name: 'Tue', organic: 300, referral: 139 },
                      { name: 'Wed', organic: 200, referral: 980 },
                      { name: 'Thu', organic: 278, referral: 390 },
                      { name: 'Fri', organic: 189, referral: 480 },
                      { name: 'Sat', organic: 239, referral: 380 },
                      { name: 'Sun', organic: 349, referral: 430 },
                    ]} barGap={8}>
                      <Tooltip
                        cursor={{ fill: 'transparent' }}
                        content={({ active, payload }) => {
                          if (active && payload && payload.length) {
                            return (
                              <div className="bg-[#2a2b36] border border-white/10 p-3 rounded-xl shadow-xl z-50">
                                <div className="text-[10px] text-gray-400 mb-2">Fri 17 Oct, 2023</div>
                                <div className="flex items-center gap-2 mb-1">
                                  <div className="w-1 h-3 rounded-full bg-blue-500" />
                                  <span className="text-xs text-white font-medium">412 Organic leads</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <div className="w-1 h-3 rounded-full bg-orange-400" />
                                  <span className="text-xs text-white font-medium">112 Referrals</span>
                                </div>
                              </div>
                            );
                          }
                          return null;
                        }}
                      />
                      <Bar dataKey="organic" stackId="a" fill="#3b82f6" radius={[0, 0, 4, 4]} barSize={8} />
                      <Bar dataKey="referral" stackId="a" fill="#fb923c" radius={[4, 4, 0, 0]} barSize={8} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                {/* Legend */}
                <div className="flex justify-center gap-6 mt-4">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-blue-500" />
                    <span className="text-xs text-gray-400">Organic</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-orange-400" />
                    <span className="text-xs text-gray-400">Referrals</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Latest Leads */}
            <div>
              <h3 className="text-base font-semibold mb-4">Latest Leads</h3>
              <div className="space-y-3">
                {[
                  { name: 'Peter David A.', img: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80' },
                  { name: 'Sarah Johnson', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80' }
                ].map((lead, i) => (
                  <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-[#1a1b21] border border-white/5">
                    <div className="flex items-center gap-3">
                      <img src={lead.img} alt={lead.name} className="w-10 h-10 rounded-full object-cover" />
                      <span className="text-sm font-medium text-white">{lead.name}</span>
                    </div>
                    <button className="px-4 py-1.5 rounded-lg bg-blue-500/10 text-blue-400 text-xs font-medium hover:bg-blue-500/20 transition-colors">
                      Preview
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Navigation */}
          <div className="absolute bottom-0 inset-x-0 h-20 bg-[#0f1014]/90 backdrop-blur-xl border-t border-white/5 flex justify-around items-center px-2 z-20">
            {[
              { icon: LayoutGrid, label: 'Overview', active: true },
              { icon: BarChart3, label: 'Analytics', active: false },
              { icon: ShoppingBag, label: 'Orders', active: false },
              { icon: MessageSquareText, label: 'Messages', active: false },
              { icon: MoreVertical, label: 'More', active: false },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center gap-1 p-2 cursor-pointer group">
                <div className={`p-1.5 rounded-xl transition-all ${item.active ? 'bg-blue-500 text-white shadow-[0_0_15px_rgba(59,130,246,0.5)]' : 'text-gray-500 group-hover:text-gray-300'}`}>
                  <item.icon className="w-5 h-5" />
                </div>
                <span className={`text-[10px] ${item.active ? 'text-blue-400 font-medium' : 'text-gray-600'}`}>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      )
    }
  };

  return (
    <section className="relative z-30 bg-[#050505] py-24 px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

        {/* Left Visualization - Interactive Phone */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative order-2 lg:order-1 flex justify-center"
        >
          {/* Background Glow */}
          <div className={`absolute inset-0 bg-gradient-to-tr ${modes[activeMode].color} blur-3xl rounded-full opacity-20 transition-colors duration-1000`} />

          {/* Phone Container */}
          <div className="relative w-[300px] h-[600px] bg-black border-4 border-gray-800 rounded-[3rem] shadow-2xl overflow-hidden z-10 transition-transform duration-500 hover:scale-[1.02]">
            {/* Notch */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-b-xl z-20" />

            {/* Screen Content */}
            <div className="w-full h-full bg-[#0a0a0a] relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMode}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="h-full"
                >
                  {modes[activeMode].screen}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

        </motion.div>

        {/* Right Content */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative z-10 order-1 lg:order-2"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-sm text-purple-400 mb-6">
            <Smartphone className="w-4 h-4" />
            <span>Web & Mobile Solutions</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-6 leading-tight">
            Custom apps for <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-red-400">
              growth & management.
            </span>
          </h2>

          <p className="text-gray-400 text-lg mb-8 leading-relaxed">
            Whether you need a customer-facing lead magnet to let clients design their own projects,
            or an internal tool to manage your crews and inventory, we build native-quality
            applications that run on any device.
          </p>

          <div className="relative mb-10 pl-6">
            {/* Floating Mode Switchers */}
            <div className="absolute left-6 top-1/2 -translate-y-1/2 flex flex-col gap-3 z-20 -translate-x-1/2">
              {(Object.keys(modes) as Array<keyof typeof modes>).map((mode) => (
                <button
                  key={mode}
                  onClick={() => setActiveMode(mode)}
                  className={`w-12 h-12 rounded-full flex items-center justify-center border transition-all duration-300 ${activeMode === mode
                    ? 'bg-white text-black scale-110 shadow-lg'
                    : 'bg-[#1a1a1a] border-white/10 text-gray-400 hover:bg-white/10'
                    }`}
                >
                  {React.createElement(modes[mode].icon, { className: "w-5 h-5" })}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeMode}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="p-6 rounded-2xl bg-[#0c0c0c] border border-white/10"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${modes[activeMode].color} flex items-center justify-center mb-4`}>
                  {React.createElement(modes[activeMode].icon, { className: "w-6 h-6 text-white" })}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{modes[activeMode].title}</h3>
                <p className="text-gray-400">{modes[activeMode].desc}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { title: "Cross-Platform", desc: "iOS, Android & Web" },
              { title: "Real-time Sync", desc: "Instant data updates" },
              { title: "Offline Capable", desc: "Works without signal" },
              { title: "Custom Workflows", desc: "Built for your process" }
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-white text-sm">{item.title}</div>
                  <div className="text-xs text-gray-500">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};

interface Point {
  x: number;
  y: number;
}

type EdgeType = 'ridge' | 'hip' | 'eave' | 'rake' | 'valley';

const EDGE_COLORS: Record<EdgeType, string> = {
  ridge: '#3B82F6',   // blue
  hip: '#A855F7',     // purple
  eave: '#22C55E',    // green
  rake: '#EAB308',    // yellow
  valley: '#EF4444',  // red
};

const findPathAlongExistingEdges = (startPt: Point, endPt: Point, existingPolygons: Point[][]) => {
  const adj = new globalThis.Map<string, Point[]>();
  const getPtKey = (p: Point) => `${Math.round(p.x)},${Math.round(p.y)} `;

  const addEdge = (p1: Point, p2: Point) => {
    const k1 = getPtKey(p1);
    const k2 = getPtKey(p2);
    if (!adj.has(k1)) adj.set(k1, []);
    if (!adj.has(k2)) adj.set(k2, []);

    if (!adj.get(k1)!.some(p => getPtKey(p) === k2)) adj.get(k1)!.push(p2);
    if (!adj.get(k2)!.some(p => getPtKey(p) === k1)) adj.get(k2)!.push(p1);
  };

  for (const poly of existingPolygons) {
    for (let i = 0; i < poly.length; i++) {
      addEdge(poly[i], poly[(i + 1) % poly.length]);
    }
  }

  const startKey = getPtKey(startPt);
  const endKey = getPtKey(endPt);

  if (!adj.has(startKey) || !adj.has(endKey)) return null;

  const dist = new globalThis.Map<string, number>();
  const prev = new globalThis.Map<string, Point>();
  const pq: { key: string, pt: Point, d: number }[] = [{ key: startKey, pt: startPt, d: 0 }];
  dist.set(startKey, 0);

  while (pq.length > 0) {
    pq.sort((a, b) => a.d - b.d);
    const curr = pq.shift()!;

    if (curr.key === endKey) break;

    const neighbors = adj.get(curr.key) || [];
    for (const n of neighbors) {
      const nKey = getPtKey(n);
      const weight = Math.hypot(n.x - curr.pt.x, n.y - curr.pt.y);
      const alt = dist.get(curr.key)! + weight;

      if (!dist.has(nKey) || alt < dist.get(nKey)!) {
        dist.set(nKey, alt);
        prev.set(nKey, curr.pt);
        pq.push({ key: nKey, pt: n, d: alt });
      }
    }
  }

  if (!prev.has(endKey)) return null;

  const path: Point[] = [];
  let currKey = endKey;
  let currPt = endPt;
  while (currKey !== startKey) {
    path.unshift(currPt);
    currPt = prev.get(currKey)!;
    currKey = getPtKey(currPt);
  }
  return path;
};

const RoofMeasurementTool = () => {
  const [polygons, setPolygons] = useState<{ x: number, y: number }[][]>([]);
  const [currentPoints, setCurrentPoints] = useState<{ x: number, y: number }[]>([]);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  // Dragging state
  const [draggingPoint, setDraggingPoint] = useState<{ type: 'current' | 'polygon', polyIndex?: number, pointIndex: number } | null>(null);
  const [mouseDownPos, setMouseDownPos] = useState<{ x: number, y: number } | null>(null);
  const dragTimerRef = useRef<NodeJS.Timeout | null>(null);
  const justDraggedRef = useRef(false);

  // Edge labeling state
  const [edgeLabels, setEdgeLabels] = useState<(EdgeType | null)[][]>([]);
  const [selectedEdge, setSelectedEdge] = useState<{ polyIndex: number, edgeIndex: number } | null>(null);
  const [mode, setMode] = useState<'draw' | 'label'>('draw');

  // Scale: calibrated from 22ft garage reference on this satellite image
  const PIXELS_PER_FOOT = 5.11;
  const SNAP_RADIUS = 8; // Slightly increased from 6 for better usability

  const [snapInfo, setSnapInfo] = useState<{ snapped: boolean, isStart: boolean, x: number, y: number } | null>(null);

  const [confirmationPos, setConfirmationPos] = useState<{ x: number, y: number } | null>(null);

  const findClickedEdge = (clickX: number, clickY: number): { polyIndex: number, edgeIndex: number } | null => {
    const EDGE_HIT_DISTANCE = 8;
    for (let pi = 0; pi < polygons.length; pi++) {
      const poly = polygons[pi];
      for (let ei = 0; ei < poly.length; ei++) {
        const p1 = poly[ei];
        const p2 = poly[(ei + 1) % poly.length];
        const dx = p2.x - p1.x;
        const dy = p2.y - p1.y;
        const lenSq = dx * dx + dy * dy;
        if (lenSq === 0) continue;
        const t = Math.max(0, Math.min(1, ((clickX - p1.x) * dx + (clickY - p1.y) * dy) / lenSq));
        const dist = Math.hypot(clickX - (p1.x + t * dx), clickY - (p1.y + t * dy));
        if (dist < EDGE_HIT_DISTANCE) return { polyIndex: pi, edgeIndex: ei };
      }
    }
    return null;
  };

  const handleComplete = (pointsToComplete: Point[]) => {
    if (pointsToComplete.length < 2) return;

    let finalPoints = [...pointsToComplete];
    const startPt = finalPoints[0];
    const endPt = finalPoints[finalPoints.length - 1];

    if (Math.hypot(startPt.x - endPt.x, startPt.y - endPt.y) > 1) {
      const path = findPathAlongExistingEdges(endPt, startPt, polygons);
      if (path) {
        finalPoints = [...finalPoints, ...path.slice(0, -1)];
      }
    }

    if (finalPoints.length >= 3) {
      setPolygons([...polygons, finalPoints]);
      setEdgeLabels([...edgeLabels, new Array(finalPoints.length).fill(null)]);
      setCurrentPoints([]);
      setSnapInfo(null);
      setConfirmationPos(null);
    } else {
      setConfirmationPos(null);
    }
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const rawX = e.clientX - rect.left;
    const rawY = e.clientY - rect.top;

    setMouseDownPos({ x: rawX, y: rawY });

    let foundPoint: { type: 'current' | 'polygon', polyIndex?: number, pointIndex: number } | null = null;

    // Check current points
    for (let i = 0; i < currentPoints.length; i++) {
      if (Math.hypot(currentPoints[i].x - rawX, currentPoints[i].y - rawY) < SNAP_RADIUS) {
        foundPoint = { type: 'current', pointIndex: i };
        break;
      }
    }

    // Check polygons
    if (!foundPoint) {
      for (let i = 0; i < polygons.length; i++) {
        for (let j = 0; j < polygons[i].length; j++) {
          if (Math.hypot(polygons[i][j].x - rawX, polygons[i][j].y - rawY) < SNAP_RADIUS) {
            foundPoint = { type: 'polygon', polyIndex: i, pointIndex: j };
            break;
          }
        }
        if (foundPoint) break;
      }
    }

    if (foundPoint) {
      const timer = setTimeout(() => {
        setDraggingPoint(foundPoint);
        dragTimerRef.current = null;
      }, 400); // 400ms long press
      dragTimerRef.current = timer;
    }
  };

  const handleMouseUp = (e: React.MouseEvent<HTMLDivElement>) => {
    if (dragTimerRef.current) {
      clearTimeout(dragTimerRef.current);
      dragTimerRef.current = null;
    }
    if (draggingPoint) {
      setDraggingPoint(null);
      justDraggedRef.current = true;
      // Reset after a short delay so click doesn't trigger
      setTimeout(() => {
        justDraggedRef.current = false;
      }, 100);
    }
    setMouseDownPos(null);
  };

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (justDraggedRef.current) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const rawX = e.clientX - rect.left;
    const rawY = e.clientY - rect.top;

    // Label mode: detect edge clicks
    if (mode === 'label') {
      const edge = findClickedEdge(rawX, rawY);
      setSelectedEdge(edge);
      return;
    }

    // If confirmation is open, clear it so the user can continue drawing if they missed the button
    if (confirmationPos) {
      setConfirmationPos(null);
    }

    let x = rawX;
    let y = rawY;
    let snappedToStart = false;
    let snappedToAny = false;

    // Check snap to current points
    for (let i = 0; i < currentPoints.length; i++) {
      if (Math.hypot(currentPoints[i].x - rawX, currentPoints[i].y - rawY) < SNAP_RADIUS) {
        x = currentPoints[i].x;
        y = currentPoints[i].y;
        snappedToAny = true;
        if (i === 0) snappedToStart = true;
        break;
      }
    }

    // Check snap to completed polygons (if not already snapped)
    if (!snappedToAny) {
      for (const poly of polygons) {
        for (const point of poly) {
          if (Math.hypot(point.x - rawX, point.y - rawY) < SNAP_RADIUS) {
            x = point.x;
            y = point.y;
            snappedToAny = true;
            break;
          }
        }
      }
    }

    if (snappedToStart) {
      // If they clicked the start point, don't add it again. Just show confirmation if we have enough points.
      if (currentPoints.length >= 3) {
        setConfirmationPos({ x, y });
      } else if (currentPoints.length === 2) {
        const path = findPathAlongExistingEdges(currentPoints[1], currentPoints[0], polygons);
        if (path) setConfirmationPos({ x, y });
      }
    } else {
      // Add point
      const newPoints = [...currentPoints, { x, y }];
      setCurrentPoints(newPoints);

      // If they snapped to ANY point (like an existing polygon) and we have enough points to form a shape
      if (snappedToAny) {
        if (newPoints.length >= 3) {
          setConfirmationPos({ x, y });
        } else if (newPoints.length === 2) {
          const path = findPathAlongExistingEdges(newPoints[1], newPoints[0], polygons);
          if (path) setConfirmationPos({ x, y });
        }
      }
    }
  };

  const confirmClose = (e: React.MouseEvent) => {
    e.stopPropagation();
    handleComplete(currentPoints);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const rawX = e.clientX - rect.left;
    const rawY = e.clientY - rect.top;

    if (draggingPoint) {
      if (draggingPoint.type === 'current') {
        const newPoints = [...currentPoints];
        newPoints[draggingPoint.pointIndex] = { x: rawX, y: rawY };
        setCurrentPoints(newPoints);
      } else if (draggingPoint.type === 'polygon' && draggingPoint.polyIndex !== undefined) {
        const newPolygons = [...polygons];
        const newPoly = [...newPolygons[draggingPoint.polyIndex]];
        newPoly[draggingPoint.pointIndex] = { x: rawX, y: rawY };
        newPolygons[draggingPoint.polyIndex] = newPoly;
        setPolygons(newPolygons);
      }
      setMousePos({ x: rawX, y: rawY });
      return;
    }

    if (dragTimerRef.current && mouseDownPos) {
      if (Math.hypot(rawX - mouseDownPos.x, rawY - mouseDownPos.y) > 5) {
        clearTimeout(dragTimerRef.current);
        dragTimerRef.current = null;
      }
    }

    let x = rawX;
    let y = rawY;
    let snapped = false;
    let isStart = false;

    // Check snap to current points
    for (let i = 0; i < currentPoints.length; i++) {
      if (Math.hypot(currentPoints[i].x - rawX, currentPoints[i].y - rawY) < SNAP_RADIUS) {
        x = currentPoints[i].x;
        y = currentPoints[i].y;
        snapped = true;
        if (i === 0 && currentPoints.length > 2) isStart = true;
        break;
      }
    }

    // Check snap to completed polygons
    if (!snapped) {
      for (const poly of polygons) {
        for (const point of poly) {
          if (Math.hypot(point.x - rawX, point.y - rawY) < SNAP_RADIUS) {
            x = point.x;
            y = point.y;
            snapped = true;
            break;
          }
        }
      }
    }

    setMousePos({ x, y });
    setSnapInfo(snapped ? { snapped, isStart, x, y } : null);
  };

  const calculateDistance = (p1: { x: number, y: number }, p2: { x: number, y: number }) => {
    const dist = Math.hypot(p2.x - p1.x, p2.y - p1.y);
    return (dist / PIXELS_PER_FOOT).toFixed(1);
  };

  const calculatePolygonArea = (poly: { x: number, y: number }[]) => {
    if (poly.length < 3) return 0;

    // Scale points to feet BEFORE calculation
    const scaledPoly = poly.map(p => ({
      x: p.x / PIXELS_PER_FOOT,
      y: p.y / PIXELS_PER_FOOT
    }));

    // Shoelace formula relies on vertices ordered around the perimeter,
    // exactly as the user drew them (allows for concave roof shapes)
    let area = 0;
    for (let i = 0; i < scaledPoly.length; i++) {
      const j = (i + 1) % scaledPoly.length;
      area += scaledPoly[i].x * scaledPoly[j].y;
      area -= scaledPoly[j].x * scaledPoly[i].y;
    }
    return Math.abs(area / 2);
  };

  const calculateTotalArea = () => {
    let total = 0;
    polygons.forEach(p => total += calculatePolygonArea(p));
    if (currentPoints.length > 2) total += calculatePolygonArea(currentPoints);

    // Assume a 6/12 pitch (multiplier is approx 1.118)
    const PITCH_MULTIPLIER = 1.118;
    return (total * PITCH_MULTIPLIER).toFixed(0);
  };

  const calculateTotalSquares = () => {
    const area = parseFloat(calculateTotalArea());
    return (area / 100).toFixed(1);
  };

  const calculateRoofMetrics = () => {
    let totalProjected = 0;
    let ridgeLength = 0;
    let hipLength = 0;
    let eaveLength = 0;
    let rakeLength = 0;
    let valleyLength = 0;

    polygons.forEach((poly, pi) => {
      totalProjected += calculatePolygonArea(poly);
      for (let ei = 0; ei < poly.length; ei++) {
        const p1 = poly[ei];
        const p2 = poly[(ei + 1) % poly.length];
        const lengthFt = Math.hypot(p2.x - p1.x, p2.y - p1.y) / PIXELS_PER_FOOT;
        const label = edgeLabels[pi]?.[ei];
        if (label === 'ridge') ridgeLength += lengthFt;
        else if (label === 'hip') hipLength += lengthFt;
        else if (label === 'eave') eaveLength += lengthFt;
        else if (label === 'rake') rakeLength += lengthFt;
        else if (label === 'valley') valleyLength += lengthFt;
      }
    });

    if (currentPoints.length > 2) totalProjected += calculatePolygonArea(currentPoints);

    const PITCH_MULTIPLIER = 1.118;
    const trueArea = totalProjected * PITCH_MULTIPLIER;
    const squares = trueArea / 100;
    const valleyCount = valleyLength > 0 ? Math.ceil(valleyLength / 10) : 0;
    const wasteFactor = 0.10 + (valleyCount * 0.02);

    return { trueArea, squares, ridgeLength, hipLength, eaveLength, rakeLength, valleyLength, wasteFactor, totalWithWaste: squares * (1 + wasteFactor) };
  };

  const getEdgeColor = (polyIndex: number | undefined, edgeIndex: number, isCompleted: boolean): string => {
    if (!isCompleted || polyIndex === undefined) return '#F97316';
    const label = edgeLabels[polyIndex]?.[edgeIndex];
    return label ? EDGE_COLORS[label] : '#F97316';
  };

  const renderPoly = (points: { x: number, y: number }[], isCompleted: boolean, keyPrefix: string, polyIndex?: number) => (
    <g key={keyPrefix}>
      {/* Fill */}
      {points.length > 2 && (
        <path
          d={`M ${points.map(p => `${p.x} ${p.y}`).join(' L ')} ${isCompleted ? 'Z' : ''} `}
          fill={isCompleted ? "rgba(249, 115, 22, 0.3)" : "rgba(249, 115, 22, 0.1)"}
          stroke="none"
        />
      )}

      {/* Lines */}
      {points.map((point, i) => {
        if (i === 0) {
          if (isCompleted) {
            const prev = points[points.length - 1];
            const edgeIdx = points.length - 1;
            const color = getEdgeColor(polyIndex, edgeIdx, isCompleted);
            const label = polyIndex !== undefined ? edgeLabels[polyIndex]?.[edgeIdx] : null;
            return (
              <g key={`${keyPrefix}-line-close`}>
                <line
                  x1={prev.x} y1={prev.y}
                  x2={point.x} y2={point.y}
                  stroke={color}
                  strokeWidth="2"
                />
                <rect
                  x={(prev.x + point.x) / 2 - 20}
                  y={(prev.y + point.y) / 2 - 10}
                  width="40" height="20"
                  rx="4"
                  fill="rgba(0,0,0,0.7)"
                />
                <text
                  x={(prev.x + point.x) / 2}
                  y={(prev.y + point.y) / 2 + 4}
                  fill="white"
                  fontSize="10"
                  fontFamily="monospace"
                  textAnchor="middle"
                >
                  {calculateDistance(prev, point)}ft
                </text>
                {label && (
                  <text
                    x={(prev.x + point.x) / 2}
                    y={(prev.y + point.y) / 2 + 16}
                    fill={color}
                    fontSize="9"
                    fontWeight="bold"
                    textAnchor="middle"
                  >
                    {label.toUpperCase()}
                  </text>
                )}
              </g>
            );
          }
          return null;
        }
        const prev = points[i - 1];
        const edgeIdx = i - 1;
        const color = getEdgeColor(polyIndex, edgeIdx, isCompleted);
        const label = isCompleted && polyIndex !== undefined ? edgeLabels[polyIndex]?.[edgeIdx] : null;
        return (
          <g key={`${keyPrefix}-line-${i}`}>
            <line
              x1={prev.x} y1={prev.y}
              x2={point.x} y2={point.y}
              stroke={color}
              strokeWidth="2"
              strokeDasharray={isCompleted ? undefined : "4 2"}
            />
            <rect
              x={(prev.x + point.x) / 2 - 20}
              y={(prev.y + point.y) / 2 - 10}
              width="40" height="20"
              rx="4"
              fill="rgba(0,0,0,0.7)"
            />
            <text
              x={(prev.x + point.x) / 2}
              y={(prev.y + point.y) / 2 + 4}
              fill="white"
              fontSize="10"
              fontFamily="monospace"
              textAnchor="middle"
            >
              {calculateDistance(prev, point)}ft
            </text>
            {label && (
              <text
                x={(prev.x + point.x) / 2}
                y={(prev.y + point.y) / 2 + 16}
                fill={color}
                fontSize="9"
                fontWeight="bold"
                textAnchor="middle"
              >
                {label.toUpperCase()}
              </text>
            )}
          </g>
        );
      })}

      {/* Points */}
      {points.map((point, i) => {
        // Check if this point is the one currently snapped to
        const isSnapped = snapInfo?.snapped && snapInfo.x === point.x && snapInfo.y === point.y;
        const isStartPoint = i === 0 && !isCompleted && points.length > 2;

        return (
          <g key={`${keyPrefix} -point - ${i} `}>
            <circle
              cx={point.x}
              cy={point.y}
              r={isSnapped ? 6 : 4}
              fill={isSnapped ? "#22c55e" : "#F97316"}
              stroke="white"
              strokeWidth={isSnapped ? 2 : 1}
              className="transition-all duration-200"
            />
            {isStartPoint && isSnapped && (
              <text x={point.x} y={point.y - 10} textAnchor="middle" fill="#22c55e" fontSize="10" fontWeight="bold">CLOSE</text>
            )}
          </g>
        );
      })}
    </g>
  );

  return (
    <div className="h-[400px] relative bg-[#0c0c0c] overflow-hidden group select-none">
      {/* Image Background */}
      <div
        className={`absolute inset-0 ${mode === 'label' ? 'cursor-pointer' : 'cursor-crosshair'}`}
        onClick={handleClick}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={(e) => {
          setIsHovering(false);
          handleMouseUp(e);
        }}
      >
        <img
          src="https://image2url.com/r2/default/images/1772672729813-23f17bfa-6f69-420e-ab59-488f96767c6d.jpg"
          alt="Satellite View"
          className="w-full h-full object-contain opacity-80"
          draggable={false}
        />

        {/* Grid Overlay for "Technical" feel */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none" />

        {/* SVG Layer */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          {polygons.map((poly, i) => renderPoly(poly, true, `poly-${i}`, i))}
          {renderPoly(currentPoints, false, 'current')}



          {/* Active "Rubber Band" Line */}
          {currentPoints.length > 0 && isHovering && !confirmationPos && (
            <line
              x1={currentPoints[currentPoints.length - 1].x}
              y1={currentPoints[currentPoints.length - 1].y}
              x2={mousePos.x}
              y2={mousePos.y}
              stroke="rgba(255, 255, 255, 0.5)"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
          )}

          {/* Hover Snap Indicator */}
          {snapInfo?.snapped && currentPoints.length >= 2 && !confirmationPos && (
            <text x={snapInfo.x} y={snapInfo.y - 12} textAnchor="middle" fill="#22c55e" fontSize="10" fontWeight="bold" className="pointer-events-none drop-shadow-md">
              CLICK TO CLOSE
            </text>
          )}

          {/* Crosshair Cursor Follower - Removed per user request */}
        </svg>

        {/* Confirmation Popup - Rendered outside SVG for reliability */}
        {confirmationPos && (
          <div
            className="absolute z-50 transform -translate-x-1/2 -translate-y-full pb-4 pointer-events-auto"
            style={{ left: confirmationPos.x, top: confirmationPos.y }}
          >
            <button
              onClick={confirmClose}
              className="bg-green-500 hover:bg-green-600 text-white text-xs font-bold py-1.5 px-4 rounded shadow-lg transition-colors border border-white/20 whitespace-nowrap"
            >
              Close Section
            </button>
            {/* Little arrow pointing down */}
            <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-green-500 rotate-45 border-r border-b border-white/20"></div>
          </div>
        )}
      </div>

      {/* Edge Type Picker Popup */}
      {selectedEdge && (() => {
        const poly = polygons[selectedEdge.polyIndex];
        if (!poly) return null;
        const p1 = poly[selectedEdge.edgeIndex];
        const p2 = poly[(selectedEdge.edgeIndex + 1) % poly.length];
        const midX = (p1.x + p2.x) / 2;
        const midY = (p1.y + p2.y) / 2;
        const currentLabel = edgeLabels[selectedEdge.polyIndex]?.[selectedEdge.edgeIndex];
        return (
          <div
            className="absolute z-50 transform -translate-x-1/2 -translate-y-full pb-2"
            style={{ left: midX, top: midY }}
          >
            <div className="bg-black/90 backdrop-blur border border-white/20 rounded-lg p-2 flex gap-1 shadow-xl">
              {(['ridge', 'hip', 'eave', 'rake', 'valley'] as EdgeType[]).map(type => (
                <button
                  key={type}
                  onClick={(e) => {
                    e.stopPropagation();
                    const newLabels = [...edgeLabels];
                    const polyLabels = [...(newLabels[selectedEdge.polyIndex] || [])];
                    polyLabels[selectedEdge.edgeIndex] = currentLabel === type ? null : type;
                    newLabels[selectedEdge.polyIndex] = polyLabels;
                    setEdgeLabels(newLabels);
                    setSelectedEdge(null);
                  }}
                  className={`px-2 py-1 rounded text-[10px] font-bold text-white transition-colors ${currentLabel === type ? 'ring-2 ring-white' : ''
                    }`}
                  style={{ backgroundColor: EDGE_COLORS[type] + (currentLabel === type ? '' : '99') }}
                >
                  {type.toUpperCase()}
                </button>
              ))}
            </div>
            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-black/90 rotate-45 border-r border-b border-white/20"></div>
          </div>
        );
      })()}

      {/* Controls / Info */}
      <div className="absolute top-4 left-4 bg-black/60 backdrop-blur border border-white/10 rounded-lg p-3 text-xs space-y-1 max-w-[220px]">
        <div className="font-bold text-white uppercase tracking-wider flex items-center gap-2 pointer-events-none">
          <Satellite className="w-3 h-3 text-orange-400" />
          {mode === 'label' ? 'Label Edges' : 'Measure'}
        </div>
        <div className="text-gray-400 text-[10px] leading-tight pointer-events-none">
          {mode === 'draw' ? 'Click points to measure. Click start to close.' : 'Click an edge to assign its type.'}
        </div>
        {polygons.length > 0 && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              setMode(mode === 'draw' ? 'label' : 'draw');
              setSelectedEdge(null);
            }}
            className={`w-full mt-1 flex items-center justify-center gap-1.5 px-2 py-1.5 rounded text-[10px] font-medium transition-colors border ${mode === 'label'
              ? 'bg-blue-500/80 hover:bg-blue-500 border-blue-500/50 text-white'
              : 'bg-white/5 hover:bg-white/10 border-white/10 text-gray-300'
              }`}
          >
            <Tag className="w-3 h-3" />
            {mode === 'label' ? 'Done Labeling' : 'Label Edges'}
          </button>
        )}
        {(currentPoints.length > 0 || polygons.length > 0) && (() => {
          const m = calculateRoofMetrics();
          return (
            <div className="pt-2 mt-1 border-t border-white/10 space-y-1 pointer-events-none">
              <div className="flex justify-between gap-4">
                <span>True Area:</span>
                <span className="text-orange-400 font-mono font-bold">{m.trueArea.toFixed(0)} sqft</span>
              </div>
              <div className="flex justify-between gap-4">
                <span>Squares:</span>
                <span className="text-orange-400 font-mono font-bold">{m.squares.toFixed(1)}</span>
              </div>
              {m.ridgeLength > 0 && (
                <div className="flex justify-between gap-4">
                  <span className="text-blue-400">Ridge:</span>
                  <span className="font-mono">{m.ridgeLength.toFixed(1)}ft</span>
                </div>
              )}
              {m.hipLength > 0 && (
                <div className="flex justify-between gap-4">
                  <span className="text-purple-400">Hip:</span>
                  <span className="font-mono">{m.hipLength.toFixed(1)}ft</span>
                </div>
              )}
              {m.eaveLength > 0 && (
                <div className="flex justify-between gap-4">
                  <span className="text-green-400">Eave:</span>
                  <span className="font-mono">{m.eaveLength.toFixed(1)}ft</span>
                </div>
              )}
              {m.rakeLength > 0 && (
                <div className="flex justify-between gap-4">
                  <span className="text-yellow-400">Rake:</span>
                  <span className="font-mono">{m.rakeLength.toFixed(1)}ft</span>
                </div>
              )}
              {m.valleyLength > 0 && (
                <div className="flex justify-between gap-4">
                  <span className="text-red-400">Valley:</span>
                  <span className="font-mono">{m.valleyLength.toFixed(1)}ft</span>
                </div>
              )}
              {m.wasteFactor > 0 && (
                <div className="flex justify-between gap-4 pt-1 border-t border-white/5">
                  <span>W/ Waste ({(m.wasteFactor * 100).toFixed(0)}%):</span>
                  <span className="text-white font-mono font-bold">{m.totalWithWaste.toFixed(1)} sq</span>
                </div>
              )}
            </div>
          );
        })()}
      </div>

      {/* Edge Legend (label mode) */}
      {mode === 'label' && (
        <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur border border-white/10 rounded-lg p-2 text-[10px] space-y-1 pointer-events-none text-gray-300">
          <div className="flex items-center gap-2"><div className="w-3 h-0.5 bg-blue-500 rounded" /> Ridge</div>
          <div className="flex items-center gap-2"><div className="w-3 h-0.5 bg-purple-500 rounded" /> Hip</div>
          <div className="flex items-center gap-2"><div className="w-3 h-0.5 bg-green-500 rounded" /> Eave</div>
          <div className="flex items-center gap-2"><div className="w-3 h-0.5 bg-yellow-500 rounded" /> Rake</div>
          <div className="flex items-center gap-2"><div className="w-3 h-0.5 bg-red-500 rounded" /> Valley</div>
        </div>
      )}

      {/* Controls / Buttons */}
      {(currentPoints.length > 0 || polygons.length > 0) && (
        <>
          {/* Top Right Controls */}
          <div className="absolute top-4 right-4 flex gap-2">
            {currentPoints.length > 2 && mode === 'draw' && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setPolygons([...polygons, currentPoints]);
                  setEdgeLabels([...edgeLabels, new Array(currentPoints.length).fill(null)]);
                  setCurrentPoints([]);
                  setSnapInfo(null);
                  setConfirmationPos(null);
                }}
                className="bg-green-500/80 hover:bg-green-500 backdrop-blur text-white border border-green-500/50 px-3 py-1.5 rounded text-xs font-medium transition-colors flex items-center gap-2 shadow-lg"
              >
                <Check className="w-3 h-3" />
                Complete
              </button>
            )}
          </div>

          {/* Bottom Right Controls */}
          <div className="absolute bottom-4 right-4 flex gap-2">
            {currentPoints.length > 0 && (
              <button
                onClick={(e) => { e.stopPropagation(); setCurrentPoints(currentPoints.slice(0, -1)); }}
                className="bg-black/60 hover:bg-black/80 backdrop-blur text-white border border-white/10 px-3 py-1.5 rounded text-xs font-medium transition-colors flex items-center gap-2"
              >
                <Undo2 className="w-3 h-3" />
                Undo
              </button>
            )}
            <button
              onClick={(e) => { e.stopPropagation(); setPolygons([]); setCurrentPoints([]); setEdgeLabels([]); setSelectedEdge(null); }}
              className="bg-red-500/20 hover:bg-red-500/40 backdrop-blur text-red-400 border border-red-500/50 px-3 py-1.5 rounded text-xs font-medium transition-colors flex items-center gap-2"
            >
              <RotateCcw className="w-3 h-3" />
              Reset
            </button>
          </div>
        </>
      )}
    </div>
  );
};

type KanbanColumn = 'backlog' | 'todo' | 'progress' | 'done';
type KanbanPriority = 'urgent' | 'high' | 'medium' | 'low';

interface KanbanTask {
  id: number;
  title: string;
  tag: string;
  assignee: string;
  priority: KanbanPriority;
  progress?: number;
  due: string;
  col: KanbanColumn;
  comments?: number;
}

const COLUMN_CONFIG: { key: KanbanColumn; label: string; color: string; dotColor: string }[] = [
  { key: 'backlog', label: 'Backlog', color: 'text-gray-500', dotColor: 'bg-gray-500' },
  { key: 'todo', label: 'To Do', color: 'text-blue-400', dotColor: 'bg-blue-400' },
  { key: 'progress', label: 'In Progress', color: 'text-purple-400', dotColor: 'bg-purple-400' },
  { key: 'done', label: 'Done', color: 'text-green-400', dotColor: 'bg-green-400' },
];

const PRIORITY_COLORS: Record<KanbanPriority, { bg: string; text: string; dot: string }> = {
  urgent: { bg: 'bg-red-500/15', text: 'text-red-400', dot: 'bg-red-500' },
  high: { bg: 'bg-orange-500/15', text: 'text-orange-400', dot: 'bg-orange-500' },
  medium: { bg: 'bg-yellow-500/15', text: 'text-yellow-400', dot: 'bg-yellow-500' },
  low: { bg: 'bg-green-500/15', text: 'text-green-400', dot: 'bg-green-500' },
};

const TAG_COLORS: Record<string, string> = {
  'Design': 'bg-purple-500/20 text-purple-400',
  'Dev': 'bg-blue-500/20 text-blue-400',
  'QA': 'bg-green-500/20 text-green-400',
  'Ops': 'bg-orange-500/20 text-orange-400',
  'PM': 'bg-pink-500/20 text-pink-400',
  'Data': 'bg-cyan-500/20 text-cyan-400',
};

const INITIAL_KANBAN_TASKS: KanbanTask[] = [
  { id: 1, title: 'Permit Document Upload', tag: 'Ops', assignee: 'MR', priority: 'low', due: 'Next week', col: 'backlog', comments: 1 },
  { id: 2, title: 'Material Calculator API', tag: 'Dev', assignee: 'JD', priority: 'medium', due: '3 days', col: 'backlog' },
  { id: 3, title: 'Auth System Migration', tag: 'Dev', assignee: 'KL', priority: 'urgent', due: 'Tomorrow', col: 'todo', comments: 4 },
  { id: 4, title: 'Update API Docs', tag: 'PM', assignee: 'SB', priority: 'medium', due: '4 days', col: 'todo' },
  { id: 5, title: 'Stripe Integration', tag: 'Dev', assignee: 'JD', priority: 'high', progress: 65, due: 'Tomorrow', col: 'progress', comments: 7 },
  { id: 6, title: 'Crew Scheduling UI', tag: 'Design', assignee: 'AW', priority: 'high', progress: 40, due: '2 days', col: 'progress' },
  { id: 7, title: 'Q2 Sprint Planning', tag: 'PM', assignee: 'MR', priority: 'low', due: 'Done', col: 'done', comments: 2 },
  { id: 8, title: 'Satellite Imagery POC', tag: 'Data', assignee: 'KL', priority: 'medium', due: 'Done', col: 'done' },
];

const DEMO_SEQUENCE: { taskId: number; to: KanbanColumn }[] = [
  { taskId: 4, to: 'progress' },
  { taskId: 6, to: 'done' },
  { taskId: 3, to: 'progress' },
  { taskId: 1, to: 'todo' },
  { taskId: 5, to: 'done' },
  { taskId: 2, to: 'todo' },
];

const InteractiveKanbanBoard = () => {
  const [tasks, setTasks] = useState<KanbanTask[]>(INITIAL_KANBAN_TASKS);
  const [userInteracted, setUserInteracted] = useState(false);
  const [showHint, setShowHint] = useState(true);
  const demoIndexRef = useRef(0);
  const boardRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  // Detect when board scrolls into view
  useEffect(() => {
    const el = boardRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Auto-cycling demo
  useEffect(() => {
    if (!isInView || userInteracted) return;
    const interval = setInterval(() => {
      const step = DEMO_SEQUENCE[demoIndexRef.current % DEMO_SEQUENCE.length];
      setTasks(prev => prev.map(t => t.id === step.taskId ? { ...t, col: step.to } : t));
      demoIndexRef.current++;
    }, 2500);
    return () => clearInterval(interval);
  }, [isInView, userInteracted]);

  const advanceTask = (id: number) => {
    setUserInteracted(true);
    setShowHint(false);
    setTasks(prev => prev.map(t => {
      if (t.id !== id) return t;
      const order: KanbanColumn[] = ['backlog', 'todo', 'progress', 'done'];
      const idx = order.indexOf(t.col);
      const nextCol = order[Math.min(idx + 1, order.length - 1)];
      return { ...t, col: nextCol };
    }));
  };

  const addTask = () => {
    setUserInteracted(true);
    const newTask: KanbanTask = {
      id: Date.now(),
      title: 'New Task',
      tag: ['Design', 'Dev', 'QA', 'Ops', 'PM'][Math.floor(Math.random() * 5)],
      assignee: ['JD', 'KL', 'AW', 'SB', 'MR'][Math.floor(Math.random() * 5)],
      priority: 'medium',
      due: 'Next week',
      col: 'backlog',
    };
    setTasks(prev => [...prev, newTask]);
  };

  return (
    <div ref={boardRef} className="rounded-xl bg-[#111] border border-white/10 overflow-hidden shadow-2xl p-5">
      {/* Board Header */}
      <div className="flex justify-between items-center mb-5">
        <div className="flex items-center gap-3">
          <h4 className="font-bold text-lg text-white">Product Roadmap</h4>
          <span className="px-2 py-0.5 rounded text-xs bg-purple-500/20 text-purple-400 font-medium">Q3 2024</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex -space-x-2">
            {['JD', 'KL', 'AW'].map((initials, i) => (
              <div key={i} className="w-7 h-7 rounded-full bg-gradient-to-br from-gray-700 to-gray-800 border-2 border-[#111] flex items-center justify-center text-[10px] font-bold text-gray-300">
                {initials}
              </div>
            ))}
            <div className="w-7 h-7 rounded-full bg-gray-800 border-2 border-[#111] flex items-center justify-center text-[10px] text-gray-500">+5</div>
          </div>
          <div className="w-px h-5 bg-white/10" />
          <SlidersHorizontal className="w-4 h-4 text-gray-500 cursor-pointer hover:text-gray-300 transition-colors" />
        </div>
      </div>

      {/* Hint */}
      {showHint && (
        <motion.div
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="mb-3 text-center"
        >
          <span className="text-[10px] text-purple-400/70 bg-purple-500/10 px-3 py-1 rounded-full">
            ✨ Click any card to advance it →
          </span>
        </motion.div>
      )}

      {/* Columns */}
      <div className="grid grid-cols-4 gap-3">
        {COLUMN_CONFIG.map(col => {
          const colTasks = tasks.filter(t => t.col === col.key);
          return (
            <div key={col.key} className={`bg-[#0c0c0c] rounded-lg flex flex-col ${col.key === 'done' ? 'opacity-60' : ''}`}>
              {/* Column Header */}
              <div className="px-3 py-2.5 border-b border-white/5 flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${col.dotColor}`} />
                  <span className={`text-[10px] font-bold uppercase tracking-wider ${col.color}`}>{col.label}</span>
                </div>
                <motion.span
                  key={colTasks.length}
                  initial={{ scale: 1.4 }}
                  animate={{ scale: 1 }}
                  className="bg-white/10 text-gray-400 text-[9px] px-1.5 py-0.5 rounded font-medium"
                >
                  {colTasks.length}
                </motion.span>
              </div>

              {/* Cards */}
              <div className="p-2 flex-1 space-y-2 min-h-[120px] max-h-[220px] overflow-y-auto custom-scrollbar">
                <AnimatePresence>
                  {colTasks.map(task => {
                    const priorityStyle = PRIORITY_COLORS[task.priority];
                    const tagStyle = TAG_COLORS[task.tag] || 'bg-gray-500/20 text-gray-400';
                    const isDone = task.col === 'done';

                    return (
                      <motion.div
                        layoutId={`kanban-card-${task.id}`}
                        key={task.id}
                        onClick={() => advanceTask(task.id)}
                        className={`bg-[#1a1a1a] p-2.5 rounded-lg border cursor-pointer group transition-all ${isDone
                          ? 'border-white/5'
                          : 'border-white/5 hover:border-purple-500/40 hover:shadow-[0_0_20px_rgba(168,85,247,0.08)]'
                          }`}
                        whileHover={isDone ? {} : { y: -1, scale: 1.01 }}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                      >
                        {/* Top row: tag + priority dot */}
                        <div className="flex justify-between items-center mb-1.5">
                          <span className={`text-[8px] px-1.5 py-0.5 rounded font-semibold ${tagStyle}`}>
                            {task.tag}
                          </span>
                          <div className="flex items-center gap-1">
                            <div className={`w-1.5 h-1.5 rounded-full ${priorityStyle.dot}`} />
                            <MoreHorizontal className="w-3 h-3 text-gray-700 group-hover:text-gray-400 transition-colors" />
                          </div>
                        </div>

                        {/* Title */}
                        <h5 className={`text-xs font-medium mb-1.5 leading-tight ${isDone ? 'text-gray-500 line-through' : 'text-white'}`}>
                          {task.title}
                        </h5>

                        {/* Progress bar (In Progress cards) */}
                        {task.progress !== undefined && !isDone && (
                          <div className="w-full bg-gray-800 h-1 rounded-full mb-1.5 overflow-hidden">
                            <motion.div
                              className="bg-purple-500 h-full rounded-full"
                              initial={{ width: 0 }}
                              animate={{ width: `${task.progress}%` }}
                              transition={{ duration: 0.8, ease: 'easeOut' }}
                            />
                          </div>
                        )}

                        {/* Bottom row: due date + avatar + comments */}
                        <div className="flex justify-between items-center">
                          <span className={`text-[9px] ${isDone ? 'text-gray-600' : task.due === 'Tomorrow' ? 'text-red-400' : 'text-gray-500'}`}>
                            {task.due}
                          </span>
                          <div className="flex items-center gap-1.5">
                            {task.comments && (
                              <div className="flex items-center gap-0.5">
                                <MessageSquare className="w-2.5 h-2.5 text-gray-600" />
                                <span className="text-[8px] text-gray-600">{task.comments}</span>
                              </div>
                            )}
                            <div className="w-5 h-5 rounded-full bg-gradient-to-br from-gray-600 to-gray-700 flex items-center justify-center text-[7px] font-bold text-gray-300">
                              {task.assignee}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>

                {/* Add Task button (only in backlog) */}
                {col.key === 'backlog' && (
                  <button
                    onClick={addTask}
                    className="w-full py-1.5 rounded border border-dashed border-white/10 text-[10px] text-gray-600 hover:text-white hover:border-purple-500/30 transition-all flex items-center justify-center gap-1"
                  >
                    <Plus className="w-3 h-3" /> Add Task
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const ToolsSection = () => {
  const containerRef = useRef<HTMLElement>(null);
  const timelineContainerRef = useRef<HTMLDivElement>(null);
  const header1Ref = useRef<HTMLDivElement>(null);
  const header2Ref = useRef<HTMLDivElement>(null);
  const header3Ref = useRef<HTMLDivElement>(null);
  const [nodePositions, setNodePositions] = useState({ node1: 0, node2: 0, node3: 0 });

  useEffect(() => {
    const updatePositions = () => {
      if (!timelineContainerRef.current || !header1Ref.current || !header2Ref.current || !header3Ref.current) return;

      const containerTop = timelineContainerRef.current.getBoundingClientRect().top;

      setNodePositions({
        node1: header1Ref.current.getBoundingClientRect().top + (header1Ref.current.getBoundingClientRect().height / 2) - containerTop,
        node2: header2Ref.current.getBoundingClientRect().top + (header2Ref.current.getBoundingClientRect().height / 2) - containerTop,
        node3: header3Ref.current.getBoundingClientRect().top + (header3Ref.current.getBoundingClientRect().height / 2) - containerTop,
      });
    };

    updatePositions();
    const timeoutId = setTimeout(updatePositions, 100); // ensure fonts/layout settled
    window.addEventListener('resize', updatePositions);
    return () => {
      window.removeEventListener('resize', updatePositions);
      clearTimeout(timeoutId);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const { scrollYProgress: scroll1 } = useScroll({
    target: header1Ref,
    offset: ["start end", "center center"]
  });
  const { scrollYProgress: scroll2 } = useScroll({
    target: header2Ref,
    offset: ["start end", "center center"]
  });
  const { scrollYProgress: scroll3 } = useScroll({
    target: header3Ref,
    offset: ["start end", "center center"]
  });

  const { scrollYProgress: timelineScroll } = useScroll({
    target: timelineContainerRef,
    offset: ["start center", "end center"]
  });

  return (
    <section ref={containerRef} className="relative z-30 bg-[#050505] py-32 px-8 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24 relative z-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 text-sm text-green-400 mb-6 shadow-[0_0_15px_rgba(34,197,94,0.15)]">
            <Layers className="w-4 h-4" />
            <span>Business OS</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6 relative">
            Mission-critical tools, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600">
              built for your reality.
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            We don't just build websites. We engineer complex, data-heavy internal tools
            that power your entire operation.
          </p>
        </motion.div>

        <div ref={timelineContainerRef} className="space-y-32 relative">

          {/* Animated Synapse Timeline */}
          <div className="absolute top-0 bottom-0 left-[23px] md:left-[27px] lg:left-1/2 -translate-x-1/2 w-12 z-0 hidden lg:block">
            {/* Base Wireframe Line */}
            <div className="absolute left-1/2 top-10 bottom-10 w-px bg-white/5 -translate-x-1/2" />

            {/* Active Glowing Energy Line */}
            <motion.div
              className="absolute left-1/2 top-10 bottom-10 w-[2px] bg-gradient-to-b from-orange-400 via-purple-500 to-blue-500 shadow-[0_0_15px_rgba(168,85,247,0.8)] origin-top -translate-x-1/2"
              style={{ scaleY: timelineScroll }}
            />

            {/* Node 1: Geo-Spatial (Orange) - fires left to Mockup 1 */}
            <div
              className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full border-2 border-[#111] bg-[#050505] z-10 flex items-center justify-center transition-all duration-300"
              style={{ top: `${nodePositions.node1 - 8}px`, opacity: nodePositions.node1 ? 1 : 0 }}
            >
              <motion.div
                className="w-2 h-2 rounded-full bg-orange-400 shadow-[0_0_12px_rgba(249,115,22,1)]"
                style={{ opacity: useTransform(scroll1, [0.6, 0.8], [0, 1]) }}
              />
            </div>
            {/* Branch 1 to the right */}
            <motion.div
              className="absolute left-1/2 w-48 h-[2px] bg-gradient-to-r from-orange-500/80 to-transparent origin-left transition-all duration-300"
              style={{
                top: `${nodePositions.node1 - 1}px`,
                scaleX: useTransform(scroll1, [0.7, 0.9], [0, 1]),
                opacity: nodePositions.node1 ? 1 : 0
              }}
            />

            {/* Node 2: Kanban (Purple) - fires right to Mockup 2 */}
            <div
              className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full border-2 border-[#111] bg-[#050505] z-10 flex items-center justify-center transition-all duration-300"
              style={{ top: `${nodePositions.node2 - 8}px`, opacity: nodePositions.node2 ? 1 : 0 }}
            >
              <motion.div
                className="w-2 h-2 rounded-full bg-purple-400 shadow-[0_0_12px_rgba(168,85,247,1)]"
                style={{ opacity: useTransform(scroll2, [0.6, 0.8], [0, 1]) }}
              />
            </div>
            {/* Branch 2 to the left */}
            <motion.div
              className="absolute right-1/2 w-48 h-[2px] bg-gradient-to-l from-purple-500/80 to-transparent origin-right transition-all duration-300"
              style={{
                top: `${nodePositions.node2 - 1}px`,
                scaleX: useTransform(scroll2, [0.7, 0.9], [0, 1]),
                opacity: nodePositions.node2 ? 1 : 0
              }}
            />

            {/* Node 3: AI CRM (Blue) - fires left to Mockup 3 */}
            <div
              className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full border-2 border-[#111] bg-[#050505] z-10 flex items-center justify-center transition-all duration-300"
              style={{ top: `${nodePositions.node3 - 8}px`, opacity: nodePositions.node3 ? 1 : 0 }}
            >
              <motion.div
                className="w-2 h-2 rounded-full bg-blue-400 shadow-[0_0_12px_rgba(59,130,246,1)]"
                style={{ opacity: useTransform(scroll3, [0.6, 0.8], [0, 1]) }}
              />
            </div>
            {/* Branch 3 to the right */}
            <motion.div
              className="absolute left-1/2 w-48 h-[2px] bg-gradient-to-r from-blue-500/80 to-transparent origin-left transition-all duration-300"
              style={{
                top: `${nodePositions.node3 - 1}px`,
                scaleX: useTransform(scroll3, [0.7, 0.9], [0, 1]),
                opacity: nodePositions.node3 ? 1 : 0
              }}
            />
          </div>

          {/* Feature 1: Satellite Measurement Tool */}
          <div className="grid lg:grid-cols-2 gap-16 items-center group relative z-10">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-0 w-full md:w-1/2 h-full bg-orange-500/5 blur-[120px] -translate-y-1/2 rounded-full pointer-events-none transition-opacity duration-700 opacity-50 group-hover:opacity-100" />

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-2 lg:order-1 relative"
            >
              {/* Browser Window Mockup */}
              <div className="relative rounded-xl bg-[#111] border border-white/10 group-hover:border-orange-500/30 overflow-hidden shadow-2xl transition-all duration-500">
                {/* Power Glow Overlay */}
                <motion.div
                  className="absolute inset-0 rounded-xl pointer-events-none z-50 ring-2 ring-orange-500 ring-inset shadow-[inset_0_0_40px_rgba(249,115,22,0.4)]"
                  style={{ opacity: useTransform(scroll1, [0.8, 1], [0, 1]) }}
                />

                {/* Window Header */}
                <div className="h-10 bg-[#1a1a1a] border-b border-white/5 flex items-center px-4 gap-2">
                  <div className="flex gap-1.5 opacity-50 group-hover:opacity-100 transition-opacity">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  </div>
                  <div className="ml-4 px-3 py-1 bg-[#0a0a0a] rounded text-[10px] text-gray-400 font-mono flex-1 text-center border border-white/5">
                    geo.limitless.app/measure
                  </div>
                </div>

                {/* App Interface */}
                <RoofMeasurementTool />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2"
            >
              <div ref={header1Ref} className="w-12 h-12 rounded-2xl bg-orange-500/10 border border-orange-500/20 group-hover:border-orange-500/50 group-hover:bg-orange-500/20 group-hover:shadow-[0_0_30px_rgba(249,115,22,0.2)] flex items-center justify-center mb-6 transition-all duration-500 relative">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-400/20 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <Map className="w-6 h-6 text-orange-400 relative z-10" />
              </div>
              <h3 className="text-3xl font-bold mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-orange-200 transition-all duration-300">Precision Geo-Spatial Tools</h3>
              <p className="text-gray-400 text-lg leading-relaxed mb-6 group-hover:text-gray-300 transition-colors">
                Eliminate site visits with satellite-powered measurement tools.
                Perfect for roofing, solar, and landscaping businesses. We integrate
                high-res imagery APIs to give you sub-inch accuracy from space.
              </p>
              <ul className="space-y-3">
                {["Automated square footage calculation", "Material cost estimation", "PDF report generation"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-400 group-hover:text-gray-200 transition-colors" style={{ transitionDelay: `${i * 50}ms` }}>
                    <div className="w-1.5 h-1.5 rounded-full bg-orange-500/50 group-hover:bg-orange-400 group-hover:shadow-[0_0_8px_rgba(249,115,22,0.6)] transition-all" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Feature 2: Kanban / Project Management */}
          <div className="grid lg:grid-cols-2 gap-16 items-center group relative z-10">
            {/* Background Glow */}
            <div className="absolute top-1/2 right-0 w-full md:w-1/2 h-full bg-purple-500/5 blur-[120px] -translate-y-1/2 rounded-full pointer-events-none transition-opacity duration-700 opacity-50 group-hover:opacity-100" />

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div ref={header2Ref} className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/20 group-hover:border-purple-500/50 group-hover:bg-purple-500/20 group-hover:shadow-[0_0_30px_rgba(168,85,247,0.2)] flex items-center justify-center mb-6 transition-all duration-500 relative">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-400/20 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <CheckSquare className="w-6 h-6 text-purple-400 relative z-10" />
              </div>
              <h3 className="text-3xl font-bold mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-purple-200 transition-all duration-300">Enterprise Workflow Engines</h3>
              <p className="text-gray-400 text-lg leading-relaxed mb-6 group-hover:text-gray-300 transition-colors">
                Stop forcing your team into rigid, off-the-shelf project tools.
                We build custom Kanban boards, Gantt charts, and resource planners
                that map 1:1 to your actual business processes.
              </p>
              <ul className="space-y-3">
                {["Drag-and-drop interface", "Automated status triggers", "Role-based access control"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-400 group-hover:text-gray-200 transition-colors" style={{ transitionDelay: `${i * 50}ms` }}>
                    <div className="w-1.5 h-1.5 rounded-full bg-purple-500/50 group-hover:bg-purple-400 group-hover:shadow-[0_0_8px_rgba(168,85,247,0.6)] transition-all" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative transition-transform duration-700 group-hover:-translate-y-2 group-hover:shadow-[0_20px_40px_-15px_rgba(168,85,247,0.15)] rounded-xl"
            >
              {/* Power Glow Overlay */}
              <motion.div
                className="absolute inset-0 rounded-xl pointer-events-none z-50 ring-2 ring-purple-500 ring-inset shadow-[inset_0_0_40px_rgba(168,85,247,0.4)]"
                style={{ opacity: useTransform(scroll2, [0.8, 1], [0, 1]) }}
              />
              <InteractiveKanbanBoard />
            </motion.div>
          </div>

          {/* Feature 3: AI Central Brain CRM */}
          <div className="grid lg:grid-cols-2 gap-16 items-center group relative z-10">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-0 w-full md:w-1/2 h-full bg-blue-500/5 blur-[120px] -translate-y-1/2 rounded-full pointer-events-none transition-opacity duration-700 opacity-50 group-hover:opacity-100" />

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-2 lg:order-1 relative transition-transform duration-700 group-hover:-translate-y-2 group-hover:shadow-[0_20px_40px_-15px_rgba(59,130,246,0.15)] rounded-xl"
            >
              {/* Power Glow Overlay */}
              <motion.div
                className="absolute inset-0 rounded-xl pointer-events-none z-50 ring-2 ring-blue-500 ring-inset shadow-[inset_0_0_40px_rgba(59,130,246,0.4)]"
                style={{ opacity: useTransform(scroll3, [0.8, 1], [0, 1]) }}
              />
              <div className="rounded-xl bg-[#111] border border-white/10 group-hover:border-blue-500/30 overflow-hidden shadow-2xl flex h-[400px] transition-colors duration-500">
                {/* Sidebar */}
                <div className="w-16 bg-[#1a1a1a] border-r border-white/5 flex flex-col items-center py-6 gap-6 shrink-0 relative z-10">
                  <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="w-8 h-8 rounded bg-blue-500 flex items-center justify-center text-white font-bold shadow-[0_0_15px_rgba(59,130,246,0.3)] relative z-10 group-hover:shadow-[0_0_20px_rgba(59,130,246,0.5)] transition-shadow">L</div>
                  <div className="flex flex-col gap-4 w-full px-2 relative z-10">
                    {[BrainCircuit, Users, MessageSquareText, Calendar].map((Icon, i) => (
                      <div key={i} className={`p-2 rounded-lg flex justify-center cursor-pointer transition-colors ${i === 0 ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30 group-hover:bg-blue-500/30' : 'text-gray-500 hover:text-gray-300'} `}>
                        <Icon className="w-5 h-5" />
                      </div>
                    ))}
                  </div>
                  <div className="mt-auto relative z-10">
                    <div className="w-8 h-8 rounded-full bg-gray-700/50 group-hover:bg-gray-600/50 transition-colors" />
                  </div>
                </div>

                {/* Main Content */}
                <div className="flex-1 p-6 overflow-hidden flex flex-col relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex justify-between items-center mb-6 relative z-10"
                  >
                    <div>
                      <h4 className="text-xl font-bold flex items-center gap-2 group-hover:text-blue-100 transition-colors">
                        <Bot className="w-5 h-5 text-blue-400" />
                        AI Follow-up Queue
                      </h4>
                      <p className="text-xs text-gray-400 flex items-center gap-1 mt-1 group-hover:text-gray-300 transition-colors">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
                        Autonomous Nurture Active
                      </p>
                    </div>
                    <button className="px-3 py-1.5 bg-blue-500/10 text-blue-400 border border-blue-500/30 flex items-center gap-1.5 text-xs font-medium rounded hover:bg-blue-500/20 group-hover:bg-blue-500/20 group-hover:border-blue-500/50 transition-colors">
                      <Sparkles className="w-3 h-3 text-yellow-400/80 group-hover:text-yellow-400" /> Train AI
                    </button>
                  </motion.div>

                  {/* Stats Row */}
                  <div className="grid grid-cols-3 gap-3 mb-6 relative z-10">
                    {[
                      { label: "Leads Engaged", val: "142", change: "+24 today", color: "text-green-400" },
                      { label: "Avg Response", val: "1.2m", change: "-5m faster", color: "text-blue-400" },
                      { label: "Appointments", val: "18", change: "+3 booked", color: "text-purple-400" }
                    ].map((stat, i) => (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 + 0.1 }}
                        key={i}
                        className="bg-[#1a1a1a]/80 backdrop-blur-sm p-3 rounded-lg border border-white/5 relative overflow-hidden group/stat transition-colors group-hover:bg-[#1a1a1a] group-hover:border-white/10 hover:!border-blue-500/30"
                      >
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover/stat:opacity-100 transition-opacity" />
                        <div className="text-[10px] text-gray-500 mb-1 font-medium tracking-wide uppercase group-hover/stat:text-gray-400 transition-colors">{stat.label}</div>
                        <div className="text-lg font-bold text-white tracking-tight">{stat.val}</div>
                        <div className={`text-[10px] font-medium ${stat.color} `}>{stat.change}</div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Table */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="bg-[#1a1a1a]/80 backdrop-blur-sm rounded-lg border border-white/5 flex-1 overflow-hidden flex flex-col group-hover:bg-[#1a1a1a] group-hover:border-white/10 transition-colors relative z-10"
                  >
                    <div className="grid grid-cols-4 gap-4 p-2.5 border-b border-white/5 text-[10px] font-bold uppercase tracking-wider text-gray-500 group-hover:text-gray-400 transition-colors">
                      <div className="col-span-2">Prospect</div>
                      <div>AI Status</div>
                      <div className="text-right">Sentiment</div>
                    </div>
                    <div className="divide-y divide-white/5 overflow-y-auto custom-scrollbar flex-1 relative">
                      <div className="absolute top-0 left-0 w-full h-[1px] shadow-[0_5px_15px_rgba(0,0,0,0.3)] z-10" />
                      {[
                        { name: "Sarah Jenkins", stage: "SMS Drafted", color: "bg-yellow-500", sentiment: "Neutral" },
                        { name: "Mike's Roofing", stage: "Email Sent", color: "bg-blue-500", sentiment: "Warm" },
                        { name: "David Chen", stage: "Call Scheduled", color: "bg-green-500", sentiment: "Hot" },
                        { name: "Emma Wilson", stage: "Analyzing Intent", color: "bg-purple-500", sentiment: "Pending" },
                      ].map((row, i) => (
                        <motion.div
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.1 + 0.5 }}
                          key={i}
                          className="grid grid-cols-4 gap-4 p-3 items-center hover:bg-blue-500/10 transition-colors cursor-pointer group/row relative"
                        >
                          <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-blue-500 opacity-0 group-hover/row:opacity-100 transition-opacity" />
                          <div className="col-span-2 flex items-center gap-3">
                            <div className="w-7 h-7 rounded-full bg-[#222] border border-white/10 flex items-center justify-center text-[10px] text-gray-400 font-bold group-hover/row:border-blue-500/30 group-hover/row:text-blue-400 group-hover/row:bg-blue-500/10 transition-colors">
                              {row.name[0]}
                            </div>
                            <span className="text-sm font-medium text-gray-300 group-hover/row:text-gray-100 transition-colors">{row.name}</span>
                          </div>
                          <div>
                            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] bg-white/5 border border-white/10 text-gray-400 group-hover/row:text-gray-200 group-hover/row:border-white/20 transition-colors">
                              <span className={`w-1.5 h-1.5 rounded-full ${row.color} shadow-[0_0_5px_currentColor]`} />
                              {row.stage}
                            </span>
                          </div>
                          <div className="text-right text-xs font-medium text-gray-500 flex items-center justify-end gap-1.5 group-hover/row:text-gray-300 transition-colors">
                            {row.sentiment === 'Hot' ? <div className="text-orange-400 text-[10px] group-hover/row:scale-125 transition-transform">🔥</div> :
                              row.sentiment === 'Warm' ? <div className="text-yellow-400 text-[10px] group-hover/row:scale-125 transition-transform">☀️</div> :
                                row.sentiment === 'Neutral' ? <div className="text-blue-400 text-[10px] group-hover/row:scale-125 transition-transform">❄️</div> : null}
                            {row.sentiment}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2"
            >
              <div ref={header3Ref} className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 group-hover:border-blue-500/50 group-hover:bg-blue-500/20 group-hover:shadow-[0_0_30px_rgba(59,130,246,0.2)] flex items-center justify-center mb-6 transition-all duration-500 relative">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <BrainCircuit className="w-6 h-6 text-blue-400 relative z-10" />
              </div>
              <h3 className="text-3xl font-bold mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-blue-200 transition-all duration-300">AI Central Brain & CRM</h3>
              <p className="text-gray-400 text-lg leading-relaxed mb-6 group-hover:text-gray-300 transition-colors">
                Stop losing deals because leads fall through the cracks. Generic CRMs force your team into bloated, friction-heavy workflows that no one uses.
                <br /><br />
                We architect bespoke, AI-powered central nervous systems for your business. Imagine a CRM built entirely around <span className="text-blue-400 font-medium tracking-wide">your exact sales process</span> that autonomously follows up with leads via SMS and email in your brand's voice within seconds of an inquiry.
              </p>
              <ul className="space-y-3">
                {["Autonomous 24/7 lead nurturing & follow-up", "Custom workflows crafted for your exact situation", "Centralized AI intelligence hub to prevent lost deals"].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-400 group-hover:text-gray-200 transition-colors" style={{ transitionDelay: `${i * 50}ms` }}>
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500/50 mt-2 shrink-0 group-hover:bg-blue-400 group-hover:shadow-[0_0_8px_rgba(59,130,246,0.6)] transition-all" />
                    <span className="leading-tight">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

const DemoStudioSection = () => {
  const [activeTab, setActiveTab] = useState('finance');

  // Satellite Tool State
  const [points, setPoints] = useState<{ x: number, y: number }[]>([]);
  const [isDrawing, setIsDrawing] = useState(false);

  // Kanban Board State
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Design System', tag: 'Design', col: 'todo' },
    { id: 2, title: 'API Integration', tag: 'Dev', col: 'progress' },
    { id: 3, title: 'User Testing', tag: 'QA', col: 'done' },
  ]);

  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDrawing) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setPoints([...points, { x, y }]);
  };

  const moveTask = (id: number) => {
    setTasks(tasks.map(t => {
      if (t.id === id) {
        const nextCol = t.col === 'todo' ? 'progress' : t.col === 'progress' ? 'done' : 'todo';
        return { ...t, col: nextCol };
      }
      return t;
    }));
  };

  const tabs = [
    { id: 'finance', label: 'Finance Dashboard', icon: TrendingUp, color: 'text-green-400', bg: 'bg-green-500/10', border: 'border-green-500/20' },
    { id: 'inventory', label: 'Inventory Management', icon: Box, color: 'text-orange-400', bg: 'bg-orange-500/10', border: 'border-orange-500/20' },
    { id: 'hr', label: 'Team Portal', icon: Users, color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20' },
    { id: 'satellite', label: 'Satellite Measure', icon: Map, color: 'text-purple-400', bg: 'bg-purple-500/10', border: 'border-purple-500/20' },
    { id: 'kanban', label: 'Kanban Board', icon: CheckSquare, color: 'text-pink-400', bg: 'bg-pink-500/10', border: 'border-pink-500/20' },
  ];

  return (
    <section className="relative z-30 bg-[#050505] py-32 px-8 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/5 to-transparent pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-500/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-sm text-purple-400 mb-6"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Interactive Sandbox</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold tracking-tighter mb-6"
          >
            Build faster with <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
              pre-built micro-SaaS modules.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 text-lg max-w-2xl mx-auto mb-12"
          >
            Don't start from scratch. We leverage a library of battle-tested components
            for payments, user management, and data visualization. Select a module below
            to see it in action.
          </motion.p>

          <div className="w-full grid lg:grid-cols-12 gap-8 items-start">

            {/* Left Column: Navigation Tabs */}
            <div className="lg:col-span-4 flex flex-col gap-4">
              {tabs.map((tab) => (
                <motion.button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`p - 4 rounded - xl border text - left transition - all duration - 300 flex items - center gap - 4 group ${activeTab === tab.id
                    ? `${tab.bg} ${tab.border} ring-1 ring-white/10`
                    : 'bg-[#0a0a0a] border-white/5 hover:bg-white/5'
                    } `}
                >
                  <div className={`p - 2 rounded - lg ${activeTab === tab.id ? 'bg-black/20' : 'bg-white/5'} ${tab.color} `}>
                    <tab.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className={`font - semibold ${activeTab === tab.id ? 'text-white' : 'text-gray-400 group-hover:text-white'} `}>
                      {tab.label}
                    </h4>
                    <p className="text-xs text-gray-500 mt-1">
                      {tab.id === 'finance' && 'Stripe integration & charts'}
                      {tab.id === 'inventory' && 'Real-time stock tracking'}
                      {tab.id === 'hr' && 'Role-based access control'}
                      {tab.id === 'satellite' && 'Geo-spatial measurement'}
                      {tab.id === 'kanban' && 'Drag-and-drop workflow'}
                    </p>
                  </div>
                  {activeTab === tab.id && (
                    <motion.div layoutId="active-indicator" className="ml-auto">
                      <ChevronRight className={`w - 5 h - 5 ${tab.color} `} />
                    </motion.div>
                  )}
                </motion.button>
              ))}

              <div className="mt-8 p-6 rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-white/5 text-left">
                <h4 className="font-bold text-white mb-2">Need something custom?</h4>
                <p className="text-sm text-gray-400 mb-4">
                  These are just starting points. We can modify any module to fit your exact workflow.
                </p>
                <button className="text-sm font-semibold text-white border-b border-white/30 hover:border-white transition-colors">
                  Request a Custom Module
                </button>
              </div>
            </div>

            {/* Right Column: Interactive Preview Window */}
            <div className="lg:col-span-8">
              <div className="relative bg-[#0a0a0a] rounded-2xl border border-white/10 overflow-hidden shadow-2xl min-h-[600px] flex flex-col">
                {/* Window Chrome */}
                <div className="h-12 bg-[#111] border-b border-white/5 flex items-center px-4 justify-between shrink-0">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/20" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/20" />
                    <div className="w-3 h-3 rounded-full bg-green-500/20" />
                  </div>
                  <div className="px-4 py-1 bg-[#050505] rounded text-xs font-mono text-gray-500 flex items-center gap-2">
                    <Shield className="w-3 h-3" />
                    <span className="text-gray-400">demo.limitless.app</span>
                    <span className="text-gray-600">/</span>
                    <span className="text-white">{activeTab}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-xs text-green-500 font-medium">Live</span>
                  </div>
                </div>

                {/* Content Area */}
                <div className="flex-1 p-6 relative overflow-hidden bg-[#0c0c0c]">
                  <AnimatePresence mode="wait">

                    {/* FINANCE MODULE */}
                    {activeTab === 'finance' && (
                      <motion.div
                        key="finance"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3 }}
                        className="h-full flex flex-col gap-6"
                      >
                        <div className="grid grid-cols-3 gap-4">
                          {[
                            { label: 'Total Revenue', val: '$124,500', change: '+12.5%', icon: DollarSign, color: 'text-green-400' },
                            { label: 'Expenses', val: '$42,100', change: '-2.4%', icon: CreditCard, color: 'text-red-400' },
                            { label: 'Net Profit', val: '$82,400', change: '+18.2%', icon: TrendingUp, color: 'text-blue-400' },
                          ].map((stat, i) => (
                            <div key={i} className="bg-[#151515] p-4 rounded-xl border border-white/5">
                              <div className="flex justify-between items-start mb-2">
                                <div className={`p - 2 rounded - lg bg - white / 5 ${stat.color} `}>
                                  <stat.icon className="w-4 h-4" />
                                </div>
                                <span className={`text - xs font - medium ${stat.color} `}>{stat.change}</span>
                              </div>
                              <div className="text-2xl font-bold text-white mb-1">{stat.val}</div>
                              <div className="text-xs text-gray-500">{stat.label}</div>
                            </div>
                          ))}
                        </div>

                        <div className="flex-1 bg-[#151515] rounded-xl border border-white/5 p-4 relative overflow-hidden">
                          <div className="flex justify-between items-center mb-6">
                            <h4 className="font-semibold text-white">Revenue Overview</h4>
                            <div className="flex gap-2">
                              {['1D', '1W', '1M', '1Y'].map((period) => (
                                <button key={period} className={`px - 3 py - 1 rounded text - xs font - medium ${period === '1M' ? 'bg-white/10 text-white' : 'text-gray-500 hover:text-white'} `}>
                                  {period}
                                </button>
                              ))}
                            </div>
                          </div>
                          {/* Simulated Chart */}
                          <div className="absolute bottom-0 left-0 right-0 top-16 px-4 pb-4 flex items-end gap-2">
                            {[30, 45, 35, 60, 55, 75, 65, 85, 70, 90, 80, 100].map((h, i) => (
                              <motion.div
                                key={i}
                                initial={{ height: 0 }}
                                animate={{ height: `${h}% ` }}
                                transition={{ duration: 0.5, delay: i * 0.05 }}
                                className="flex-1 bg-gradient-to-t from-green-500/20 to-green-500/50 rounded-t-sm hover:from-green-500/40 hover:to-green-500/70 transition-colors cursor-pointer relative group"
                              >
                                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-white text-black text-[10px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                                  ${h}k
                                </div>
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* INVENTORY MODULE */}
                    {activeTab === 'inventory' && (
                      <motion.div
                        key="inventory"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3 }}
                        className="h-full flex flex-col gap-6"
                      >
                        <div className="flex gap-4 mb-2">
                          <div className="flex-1 bg-[#151515] p-4 rounded-xl border border-white/5 flex items-center gap-4">
                            <div className="p-3 rounded-full bg-orange-500/10 text-orange-400">
                              <Package className="w-6 h-6" />
                            </div>
                            <div>
                              <div className="text-2xl font-bold text-white">1,240</div>
                              <div className="text-xs text-gray-500">Total Items</div>
                            </div>
                          </div>
                          <div className="flex-1 bg-[#151515] p-4 rounded-xl border border-white/5 flex items-center gap-4">
                            <div className="p-3 rounded-full bg-blue-500/10 text-blue-400">
                              <Truck className="w-6 h-6" />
                            </div>
                            <div>
                              <div className="text-2xl font-bold text-white">12</div>
                              <div className="text-xs text-gray-500">In Transit</div>
                            </div>
                          </div>
                        </div>

                        <div className="flex-1 bg-[#151515] rounded-xl border border-white/5 overflow-hidden flex flex-col">
                          <div className="p-4 border-b border-white/5 flex justify-between items-center">
                            <h4 className="font-semibold text-white">Stock Levels</h4>
                            <button className="text-xs text-orange-400 font-medium hover:text-orange-300">+ Add Item</button>
                          </div>
                          <div className="flex-1 overflow-y-auto">
                            {[
                              { name: 'MacBook Pro M3', sku: 'APP-MBP-16', stock: 45, status: 'In Stock', color: 'text-green-400' },
                              { name: 'Dell XPS 15', sku: 'DEL-XPS-15', stock: 12, status: 'Low Stock', color: 'text-yellow-400' },
                              { name: 'Sony WH-1000XM5', sku: 'SNY-WH-1000', stock: 0, status: 'Out of Stock', color: 'text-red-400' },
                              { name: 'Logitech MX Master', sku: 'LOG-MX-3S', stock: 85, status: 'In Stock', color: 'text-green-400' },
                              { name: 'Keychron Q1 Pro', sku: 'KEY-Q1-PRO', stock: 24, status: 'In Stock', color: 'text-green-400' },
                            ].map((item, i) => (
                              <div key={i} className="p-4 border-b border-white/5 flex items-center justify-between hover:bg-white/5 transition-colors group cursor-pointer">
                                <div className="flex items-center gap-3">
                                  <div className="w-8 h-8 rounded bg-white/10 flex items-center justify-center text-xs font-bold text-gray-500">
                                    {item.name[0]}
                                  </div>
                                  <div>
                                    <div className="text-sm font-medium text-white">{item.name}</div>
                                    <div className="text-[10px] text-gray-500 font-mono">{item.sku}</div>
                                  </div>
                                </div>
                                <div className="text-right">
                                  <div className={`text - xs font - semibold ${item.color} `}>{item.status}</div>
                                  <div className="text-[10px] text-gray-500">{item.stock} units</div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* HR MODULE */}
                    {activeTab === 'hr' && (
                      <motion.div
                        key="hr"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3 }}
                        className="h-full flex flex-col gap-6"
                      >
                        <div className="flex justify-between items-center">
                          <h4 className="font-bold text-xl text-white">Team Directory</h4>
                          <div className="flex gap-2">
                            <button className="px-3 py-1.5 bg-blue-500 text-white text-xs font-medium rounded hover:bg-blue-600 transition-colors">
                              Invite Member
                            </button>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          {[
                            { name: 'Sarah Chen', role: 'Product Designer', status: 'Online', img: 'bg-purple-500' },
                            { name: 'Michael Ross', role: 'Frontend Dev', status: 'In Meeting', img: 'bg-blue-500' },
                            { name: 'Jessica Wu', role: 'Product Manager', status: 'Offline', img: 'bg-orange-500' },
                            { name: 'David Kim', role: 'Backend Lead', status: 'Online', img: 'bg-green-500' },
                          ].map((user, i) => (
                            <div key={i} className="bg-[#151515] p-4 rounded-xl border border-white/5 flex items-center gap-3 hover:border-blue-500/30 transition-colors cursor-pointer group">
                              <div className={`w - 10 h - 10 rounded - full ${user.img} flex items - center justify - center text - white font - bold text - sm relative`}>
                                {user.name[0]}
                                <div className={`absolute bottom - 0 right - 0 w - 3 h - 3 rounded - full border - 2 border - [#151515] ${user.status === 'Online' ? 'bg-green-500' : user.status === 'Offline' ? 'bg-gray-500' : 'bg-yellow-500'} `} />
                              </div>
                              <div>
                                <div className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors">{user.name}</div>
                                <div className="text-xs text-gray-500">{user.role}</div>
                              </div>
                              <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity">
                                <button className="p-1.5 rounded bg-white/10 hover:bg-white/20 text-white">
                                  <MessageSquare className="w-3 h-3" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="mt-auto bg-[#151515] p-4 rounded-xl border border-white/5">
                          <div className="flex items-center gap-3 mb-3">
                            <Activity className="w-4 h-4 text-blue-400" />
                            <span className="text-sm font-semibold text-white">Recent Activity</span>
                          </div>
                          <div className="space-y-3">
                            {[
                              { user: 'Sarah Chen', action: 'updated the design system', time: '2m ago' },
                              { user: 'David Kim', action: 'deployed to production', time: '15m ago' },
                            ].map((act, i) => (
                              <div key={i} className="flex items-center gap-2 text-xs">
                                <span className="font-medium text-gray-300">{act.user}</span>
                                <span className="text-gray-500">{act.action}</span>
                                <span className="text-gray-600 ml-auto">{act.time}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* SATELLITE MODULE */}
                    {activeTab === 'satellite' && (
                      <motion.div
                        key="satellite"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3 }}
                        className="h-full flex flex-col relative"
                      >
                        <div className="absolute top-4 left-4 z-20 bg-black/80 backdrop-blur-md p-4 rounded-xl border border-white/10 shadow-xl">
                          <h4 className="font-bold text-white mb-1">Roof Measurement</h4>
                          <p className="text-xs text-gray-400 mb-3">Click on the map to place points.</p>
                          <div className="flex items-center gap-4 text-sm">
                            <div>
                              <div className="text-gray-500 text-xs">Area</div>
                              <div className="font-mono font-bold text-purple-400">
                                {points.length > 2 ? (() => {
                                  // Map scales: 10 pixels = 1 foot
                                  const PIXELS_PER_FOOT = 10;
                                  const PITCH_MULTIPLIER = 1.118; // 6/12 pitch

                                  const scaledPoints = points.map(p => ({
                                    x: p.x / PIXELS_PER_FOOT,
                                    y: p.y / PIXELS_PER_FOOT
                                  }));

                                  let area = 0;
                                  for (let i = 0; i < scaledPoints.length; i++) {
                                    const j = (i + 1) % scaledPoints.length;
                                    area += scaledPoints[i].x * scaledPoints[j].y;
                                    area -= scaledPoints[j].x * scaledPoints[i].y;
                                  }

                                  return Math.round(Math.abs(area / 2) * PITCH_MULTIPLIER);
                                })() : 0} sq ft
                              </div>
                            </div>
                            <div>
                              <div className="text-gray-500 text-xs">Pitch</div>
                              <div className="font-mono font-bold text-white">6/12</div>
                            </div>
                          </div>
                          <div className="mt-3 flex gap-2">
                            <button
                              onClick={() => setIsDrawing(!isDrawing)}
                              className={`px - 3 py - 1.5 rounded text - xs font - medium transition - colors flex items - center gap - 2 ${isDrawing ? 'bg-purple-500 text-white' : 'bg-white/10 text-gray-300 hover:bg-white/20'} `}
                            >
                              <Ruler className="w-3 h-3" />
                              {isDrawing ? 'Drawing...' : 'Start Measure'}
                            </button>
                            <button
                              onClick={() => setPoints([])}
                              className="px-3 py-1.5 rounded bg-white/10 text-gray-300 text-xs font-medium hover:bg-red-500/20 hover:text-red-400 transition-colors"
                            >
                              Clear
                            </button>
                          </div>
                        </div>

                        <div
                          className="flex-1 bg-[#1a1a1a] relative overflow-hidden cursor-crosshair group"
                          onClick={handleMapClick}
                        >
                          {/* Map Background Pattern */}
                          <div className="absolute inset-0 opacity-20"
                            style={{
                              backgroundImage: 'radial-gradient(#333 1px, transparent 1px)',
                              backgroundSize: '20px 20px'
                            }}
                          />

                          {/* Simulated Map Image (Placeholder) */}
                          <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
                            <Map className="w-64 h-64 text-gray-500" />
                          </div>

                          {/* Drawing Layer */}
                          <svg className="absolute inset-0 w-full h-full pointer-events-none">
                            {points.length > 0 && (
                              <>
                                <path
                                  d={`M ${points.map(p => `${p.x},${p.y}`).join(' L ')} ${points.length > 2 ? 'Z' : ''} `}
                                  fill="rgba(168, 85, 247, 0.2)"
                                  stroke="#a855f7"
                                  strokeWidth="2"
                                />
                                {points.map((p, i) => (
                                  <circle key={i} cx={p.x} cy={p.y} r="4" fill="white" stroke="#a855f7" strokeWidth="2" />
                                ))}
                              </>
                            )}
                          </svg>

                          {/* Instructions Overlay */}
                          {points.length === 0 && (
                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                              <div className="bg-black/50 backdrop-blur px-4 py-2 rounded-full text-sm text-gray-300 flex items-center gap-2">
                                <MousePointer2 className="w-4 h-4 animate-bounce" />
                                Click anywhere to start measuring
                              </div>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}

                    {/* KANBAN MODULE */}
                    {activeTab === 'kanban' && (
                      <motion.div
                        key="kanban"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3 }}
                        className="h-full flex flex-col"
                      >
                        <div className="flex justify-between items-center mb-6">
                          <h4 className="font-bold text-xl text-white">Project Board</h4>
                          <div className="flex -space-x-2">
                            {[1, 2, 3].map(i => (
                              <div key={i} className="w-8 h-8 rounded-full bg-gray-700 border-2 border-[#0c0c0c] flex items-center justify-center text-xs font-bold">
                                U{i}
                              </div>
                            ))}
                            <button className="w-8 h-8 rounded-full bg-pink-500 flex items-center justify-center text-white border-2 border-[#0c0c0c]">
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        <div className="flex-1 grid grid-cols-3 gap-4 overflow-hidden">
                          {['todo', 'progress', 'done'].map((col) => (
                            <div key={col} className="bg-[#151515] rounded-xl border border-white/5 flex flex-col h-full">
                              <div className="p-3 border-b border-white/5 flex justify-between items-center">
                                <span className="text-xs font-bold uppercase text-gray-400 tracking-wider">
                                  {col === 'todo' ? 'To Do' : col === 'progress' ? 'In Progress' : 'Done'}
                                </span>
                                <span className="bg-white/10 text-gray-400 text-[10px] px-1.5 py-0.5 rounded">
                                  {tasks.filter(t => t.col === col).length}
                                </span>
                              </div>
                              <div className="p-3 flex-1 space-y-3 overflow-y-auto">
                                {tasks.filter(t => t.col === col).map((task) => (
                                  <motion.div
                                    layoutId={`task - ${task.id} `}
                                    key={task.id}
                                    onClick={() => moveTask(task.id)}
                                    className="bg-[#1a1a1a] p-3 rounded-lg border border-white/5 hover:border-pink-500/50 cursor-pointer group shadow-sm hover:shadow-md transition-all"
                                    whileHover={{ y: -2 }}
                                  >
                                    <div className="flex justify-between items-start mb-2">
                                      <span className={`text - [10px] px - 2 py - 0.5 rounded font - medium ${task.tag === 'Design' ? 'bg-purple-500/20 text-purple-400' :
                                        task.tag === 'Dev' ? 'bg-blue-500/20 text-blue-400' :
                                          'bg-green-500/20 text-green-400'
                                        } `}>
                                        {task.tag}
                                      </span>
                                      <MoreHorizontal className="w-3 h-3 text-gray-600 group-hover:text-gray-400" />
                                    </div>
                                    <h5 className="text-sm font-medium text-white mb-2">{task.title}</h5>
                                    <div className="flex items-center justify-between text-[10px] text-gray-500">
                                      <span>Due 2 days</span>
                                      <div className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-[8px] text-white">
                                        JD
                                      </div>
                                    </div>
                                  </motion.div>
                                ))}
                                {col === 'todo' && (
                                  <button
                                    onClick={() => setTasks([...tasks, { id: Date.now(), title: 'New Task', tag: 'Design', col: 'todo' }])}
                                    className="w-full py-2 rounded border border-dashed border-white/10 text-xs text-gray-500 hover:text-white hover:border-white/30 transition-colors flex items-center justify-center gap-1"
                                  >
                                    <Plus className="w-3 h-3" /> Add Task
                                  </button>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}

                  </AnimatePresence>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

const ProcessSection = () => {
  const steps = [
    {
      icon: Search,
      title: "Discovery & Strategy",
      desc: "We dive deep into your business logic. No generic solutions—we map out exactly how AI and automation will solve your specific bottlenecks.",
      time: "Week 1"
    },
    {
      icon: PenTool,
      title: "Design & Prototype",
      desc: "See your product before we write a line of code. We build interactive prototypes to validate the UX and ensure it fits your workflow perfectly.",
      time: "Week 2"
    },
    {
      icon: Code2,
      title: "Rapid Development",
      desc: "Our modular architecture allows us to build robust, scalable applications in record time. We integrate with your existing stack (CRM, ERP, etc.).",
      time: "Week 3"
    },
    {
      icon: Rocket,
      title: "Launch & Scale",
      desc: "We deploy to a secure, scalable cloud environment. But we don't just hand it over—we monitor, iterate, and help you scale as you grow.",
      time: "Week 4"
    }
  ];

  return (
    <section className="relative z-30 bg-[#050505] py-32 px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold tracking-tighter mb-6"
          >
            From concept to <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">
              launch in 4 weeks.
            </span>
          </motion.h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Our streamlined process cuts out the fluff. We focus on shipping high-impact software that drives real business results, fast.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-8 relative">
          {/* Connector Line */}
          <div className="hidden md:block absolute top-12 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500/0 via-purple-500/20 to-purple-500/0" />

          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative group"
            >
              <div className="w-24 h-24 mx-auto bg-[#0a0a0a] rounded-full border border-white/10 flex items-center justify-center mb-6 relative z-10 group-hover:border-purple-500/50 transition-colors shadow-lg shadow-black">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-blue-500/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                <step.icon className="w-10 h-10 text-gray-400 group-hover:text-white transition-colors" />
                <div className="absolute -bottom-3 bg-[#111] border border-white/10 px-3 py-1 rounded-full text-xs font-mono text-purple-400">
                  {step.time}
                </div>
              </div>
              <div className="text-center px-4">
                <h3 className="text-xl font-bold mb-3 group-hover:text-purple-400 transition-colors">{step.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const TestimonialsSection = () => {
  const testimonials = [
    {
      quote: "We went live with Limitless this week. 4 days of running, and no issues. We have booked 5 customers this week who were dormant leads. This should pay for itself in 60 days.",
      author: "Frederick Warder",
      role: "Owner, Roof Geeks",
      stat: "+15% Revenue"
    },
    {
      quote: "Marketing Funnel Rockstars! The team has it dialed. From day 1, their professionalism and understanding of our business goals stood out.",
      author: "Jim Kleiser",
      role: "Director, Mr. Electric",
      stat: "40hrs Saved/Wk"
    },
    {
      quote: "I was initially skeptical, but the automation is seamless. It's fully embedded in our CRM and hasn't caused any system issues. Can't recommend them enough.",
      author: "Steve Riley",
      role: "CEO, Reliabuild Construction",
      stat: "3x Bookings"
    }
  ];

  return (
    <section className="relative z-30 bg-[#050505] py-32 px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 text-sm text-green-400 mb-6"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Trusted by Industry Leaders</span>
          </motion.div>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6">
            Real results from <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600">
              real businesses.
            </span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-[#0a0a0a] p-8 rounded-3xl border border-white/5 relative group hover:border-green-500/30 transition-colors"
            >
              <Quote className="w-10 h-10 text-white/5 absolute top-8 right-8" />
              <div className="mb-8">
                <div className="flex gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map(s => (
                    <div key={s} className="w-4 h-4 text-yellow-500 fill-current">★</div>
                  ))}
                </div>
                <p className="text-gray-300 text-lg leading-relaxed">"{t.quote}"</p>
              </div>
              <div className="flex items-center justify-between border-t border-white/5 pt-6">
                <div>
                  <div className="font-bold text-white">{t.author}</div>
                  <div className="text-sm text-gray-500">{t.role}</div>
                </div>
                <div className="px-3 py-1 bg-green-500/10 rounded-full border border-green-500/20 text-xs font-bold text-green-400">
                  {t.stat}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const StarWarsIntroSection = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Start the text offscreen at the bottom and scroll it far into the distance
  const topPosition = useTransform(scrollYProgress, [0, 1], ['100%', '-200%']);

  // Overall fade out at the very end
  const opacity = useTransform(scrollYProgress, [0, 0.1, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section ref={containerRef} className="relative z-30 h-[400vh] pointer-events-none">
      <div
        className="sticky top-0 h-screen w-full overflow-hidden flex justify-center"
      >
        <div
          className="relative w-full max-w-3xl lg:max-w-5xl h-[100vh] flex justify-center"
          style={{ perspective: '400px' }}
        >
          {/* Slanted Container - fixed structure, so tilt remains consistent */}
          <div
            className="absolute inset-0 flex justify-center"
            style={{ transform: 'rotateX(20deg)', transformOrigin: '50% 100%' }}
          >
            <motion.div
              style={{
                top: topPosition,
                opacity
              }}
              className="absolute w-full px-6 text-justify font-semibold text-[#feda4a] tracking-[0.08em] leading-[1.6] text-xl md:text-3xl"
            >
              <div className="text-center mb-16 md:mb-24 space-y-4">
                <h2 className="text-2xl md:text-4xl tracking-widest uppercase">Episode I</h2>
                <h1 className="text-5xl md:text-7xl uppercase scale-y-125 tracking-wider">The AI Revolution</h1>
              </div>

              <div className="space-y-12 md:space-y-16">
                <p className="text-center italic text-lg md:text-2xl">
                  It was a dark time for small business. Custom software was a luxury — reserved only for the elite.
                </p>

                <p>
                  Hundreds of thousands of dollars. Months, even years of development. A barrier only the largest corporations could afford to cross.
                </p>

                <p>
                  Forcing small businesses to settle — paying premium prices for bloated tools that almost fit, using one feature, only to ignore the rest.
                </p>

                <p className="text-center text-3xl md:text-5xl font-bold py-8">
                  That ends today.
                </p>

                <p>
                  What once took a fortune now takes a fraction. The barrier is gone.
                </p>

                <p>
                  We build the software that fits your business — not the other way around. Management systems. Automated workflows. Lead capture and nurturing. Customer portals and so much more. All custom-built. All AI-driven. All yours.
                </p>

                <p className="text-center italic text-xl md:text-4xl font-bold pt-8">
                  The era of settling is over.
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Gradient fade out at the top of the screen */}
        <div className="absolute top-0 left-0 right-0 h-64 bg-gradient-to-b from-[#050505] via-[#050505]/80 to-transparent z-40" />
      </div>
    </section>
  );
};



// ==========================================
// NEW DEALERSHIP SECTIONS
// ==========================================

const ProblemNarrativeSection = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });

  const statements = [
    "No one in the dealership tech industry wants to say this. So we will.",
    "Locked data. Paid integrations. Siloed tools. That's not a limitation. That's leverage.",
    "Dealers spend 5 to 15 thousand dollars a month on fragmented tech that wasn't built for them.",
    "One-size-fits-all tools give every competitor the same playbook. No edge, same ceiling, for everyone.",
    "The future belongs to dealers who operate & innovate on their own terms.",
    "Limitless Tech is here to help build that future. Your data. Your platform. Your rules. Tailored to you.",
  ];

  return (
    <section ref={containerRef} className="relative bg-[#080c14]" style={{ height: `${statements.length * 100}vh` }}>
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
        {statements.map((text, i) => {
          const segStart = i / statements.length;
          const segEnd = (i + 1) / statements.length;
          const mid = (segStart + segEnd) / 2;
          return (
            <motion.p
              key={i}
              className="absolute text-2xl md:text-5xl font-bold text-center max-w-4xl px-8 leading-tight"
              style={{
                opacity: useTransform(scrollYProgress, [segStart, mid - 0.02, mid, mid + 0.02, segEnd], [0, 1, 1, 1, 0]),
                filter: useTransform(scrollYProgress, [segStart, mid - 0.03, mid, mid + 0.03, segEnd], ['blur(10px)', 'blur(0px)', 'blur(0px)', 'blur(0px)', 'blur(10px)']),
                y: useTransform(scrollYProgress, [segStart, mid, segEnd], [40, 0, -40]),
              }}
            >
              {i === statements.length - 1 ? (
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00aaff] to-[#00d4ff]">{text}</span>
              ) : (
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#c8cdd6] via-white to-[#9aa0ab]">{text}</span>
              )}
            </motion.p>
          );
        })}
      </div>
    </section>
  );
};

const PlatformOverviewSection = () => {
  const modules = [
    { name: 'CRM & Deal Pipeline', desc: 'Track every deal from lead to delivery', icon: Users, color: '#00aaff' },
    { name: 'Recon Management', desc: 'Kanban-style vehicle reconditioning flow', icon: CheckSquare, color: '#f59e0b' },
    { name: 'Inventory & Sourcing', desc: 'Live lot data with aging & market alerts', icon: Package, color: '#00aaff' },
    { name: 'Vehicle Appraisals', desc: 'Trade-in valuations with market comparisons', icon: Tag, color: '#f59e0b' },
    { name: 'Equity Mining', desc: 'Identify customers in equity position for outreach', icon: TrendingUp, color: '#a855f7' },
    { name: 'Merchandising', desc: 'Photos, descriptions, and listings automation', icon: ShoppingBag, color: '#00aaff' },
    { name: 'AI Partner CEO', desc: 'Proactive insights that drive action', icon: BrainCircuit, color: '#a855f7' },
    { name: 'DMS Integration', desc: 'Seamless connection with your existing DMS', icon: Database, color: '#c8cdd6' },
    { name: 'Consumer Website', desc: 'Customer-facing inventory and lead capture', icon: Globe, color: '#f59e0b' },
  ];

  return (
    <section id="platform" className="relative bg-[#080c14] py-32 px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4">
            One Platform.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#c8cdd6] via-white to-[#9aa0ab]">Every Tool You Need.</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto" style={{ textTransform: 'none', letterSpacing: 'normal' }}>
            Nine modules. One codebase. Built around how your dealership actually operates.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {modules.map((mod, i) => (
            <motion.div
              key={i}
              className="group relative p-6 rounded-2xl bg-[#0d1117] border border-white/5 hover:border-white/20 transition-all duration-300 cursor-pointer overflow-hidden"
              whileHover={{ y: -4 }}
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: `radial-gradient(circle at 50% 50%, ${mod.color}08, transparent 70%)` }} />
              <div className="relative z-10">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{ backgroundColor: `${mod.color}15` }}>
                  <mod.icon className="w-5 h-5" style={{ color: mod.color }} />
                </div>
                <h3 className="text-white font-bold text-lg mb-1">{mod.name}</h3>
                <p className="text-gray-400 text-sm">{mod.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const TwoTracksSection = () => (
  <section className="relative bg-[#080c14] py-32 px-8">
    <div className="max-w-5xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">Start Where You Are</h2>
        <p className="text-gray-400 text-lg" style={{ textTransform: 'none', letterSpacing: 'normal' }}>Whether you need the full stack or a single tool — we build it, you own it.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Track 1 */}
        <div className="p-8 rounded-2xl bg-gradient-to-br from-[#0d1117] to-[#111827] border border-[#00aaff]/20 relative overflow-hidden group hover:border-[#00aaff]/40 transition-colors">
          <div className="absolute top-0 right-0 w-40 h-40 bg-[#00aaff]/5 rounded-full blur-3xl group-hover:bg-[#00aaff]/10 transition-colors" />
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00aaff]/10 border border-[#00aaff]/20 text-[#00aaff] text-xs font-bold mb-6" style={{ textTransform: 'none', letterSpacing: 'normal' }}>
              Most Popular
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">Full Platform Partnership</h3>
            <p className="text-gray-400 mb-6 leading-relaxed" style={{ textTransform: 'none', letterSpacing: 'normal' }}>
              Replace your entire stack. One price. One team. One source of truth.
            </p>
            <ul className="space-y-2 mb-8">
              {['Dedicated development team', 'All 9 platform modules', 'AI Partner CEO included', 'Unlimited iterations'].map((item, i) => (
                <li key={i} className="flex items-center gap-2 text-sm text-gray-300" style={{ textTransform: 'none', letterSpacing: 'normal' }}>
                  <Check className="w-4 h-4 text-[#00aaff]" /> {item}
                </li>
              ))}
            </ul>
            <button className="px-6 py-3 rounded-full bg-gradient-to-r from-[#00aaff] to-[#00d4ff] text-black font-semibold hover:scale-105 transition-transform" style={{ textTransform: 'none', letterSpacing: 'normal' }}>
              Book a Discovery Call
            </button>
          </div>
        </div>
        {/* Track 2 */}
        <div className="p-8 rounded-2xl bg-[#0d1117] border border-white/10 relative overflow-hidden group hover:border-white/20 transition-colors">
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/3 rounded-full blur-3xl" />
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gray-400 text-xs font-bold mb-6" style={{ textTransform: 'none', letterSpacing: 'normal' }}>
              Start Here
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">One-Off Custom Tool</h3>
            <p className="text-gray-400 mb-6 leading-relaxed" style={{ textTransform: 'none', letterSpacing: 'normal' }}>
              Got a specific bottleneck? We'll solve it — and you'll see what we can do.
            </p>
            <ul className="space-y-2 mb-8">
              {['Scoped project deliverable', 'Fixed price & timeline', 'Full source code ownership', 'Optional maintenance plan'].map((item, i) => (
                <li key={i} className="flex items-center gap-2 text-sm text-gray-300" style={{ textTransform: 'none', letterSpacing: 'normal' }}>
                  <Check className="w-4 h-4 text-gray-500" /> {item}
                </li>
              ))}
            </ul>
            <button className="px-6 py-3 rounded-full bg-white/5 border border-white/10 font-semibold hover:bg-white/10 transition-colors" style={{ textTransform: 'none', letterSpacing: 'normal' }}>
              Tell Us Your Bottleneck
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const AIPartnerCEOSection = () => {
  const insights = [
    { title: '4 units at 60+ days', action: 'Draft price reduction matrix', metric: '$12,400 holding cost', color: '#ef4444' },
    { title: 'Recon avg 9.2 days', action: 'View stage bottlenecks', metric: '2.7 days above target', color: '#f59e0b' },
    { title: '3 leads went cold', action: 'Trigger re-engagement', metric: '72hr no-contact', color: '#00aaff' },
    { title: 'F&I penetration down', action: 'Review product menu', metric: '38% → 31% this week', color: '#a855f7' },
  ];

  return (
    <section id="ai-partner" className="relative bg-[#080c14] py-32 px-8 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-500/3 to-transparent" />
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm font-bold mb-6">
            <BrainCircuit className="w-4 h-4" /> AI-Powered
          </div>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4">
            Meet your AI{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">Partner CEO.</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Not a chatbot. A proactive intelligence layer that monitors every department and surfaces the actions that matter — before you think to ask.
          </p>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory">
          {insights.map((item, i) => (
            <motion.div
              key={i}
              className="min-w-[300px] p-6 rounded-2xl bg-[#0d1117] border border-white/5 snap-start flex-shrink-0"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: item.color }} />
                <span className="text-xs font-mono text-gray-500">Live Alert</span>
              </div>
              <h3 className="text-white font-bold text-lg mb-2">{item.title}</h3>
              <p className="text-gray-500 text-sm font-mono mb-4">{item.metric}</p>
              <button className="px-4 py-2 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm font-bold hover:bg-purple-500/20 transition-colors w-full">
                {item.action}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const AIAutomationsSection = () => {
  const automations = [
    { title: 'AI Lead Follow-Up', desc: 'Automatically follows up with leads via SMS/email based on behavior and timing — no manual effort', icon: MessageSquare },
    { title: 'Appointment Booking', desc: 'AI schedules test drives, service appointments, and discovery calls without staff intervention', icon: CalendarCheck },
    { title: 'Recon Status Notifications', desc: 'Auto-notifies used car managers when vehicles hit stage thresholds or fall behind SLA', icon: Bell },
    { title: 'Equity Mining Outreach', desc: 'When a customer enters equity position, AI triggers an outreach sequence automatically', icon: TrendingUp },
    { title: 'Inventory Buy Signals', desc: 'AI monitors market data and notifies buyers when target vehicles hit the right price/market window', icon: Package },
    { title: 'Workflow Triggers', desc: 'Any event in the platform can trigger a custom workflow — built once, runs forever', icon: RefreshCw },
  ];

  return (
    <section className="relative bg-[#080c14] py-32 px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">
            Your Dealership Runs.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f59e0b] to-[#fb923c]">Even When You Don't.</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto" style={{ textTransform: 'none', letterSpacing: 'normal' }}>Six AI-powered workflows that eliminate busywork across your dealership.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {automations.map((auto, i) => (
            <motion.div
              key={i}
              className="p-6 rounded-2xl bg-[#0d1117] border border-white/5 hover:border-amber-500/20 transition-all group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              viewport={{ once: true }}
            >
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center mb-4 group-hover:bg-amber-500/20 transition-colors">
                <auto.icon className="w-5 h-5 text-amber-400" />
              </div>
              <h3 className="text-white font-bold text-lg mb-1">{auto.title}</h3>
              <p className="text-gray-400 text-sm">{auto.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const HowItWorksSection = () => {
  const steps = [
    { num: '01', title: 'Discovery Consultation', desc: 'We interview your team, map your current tech stack, and identify your #1 bottleneck.' },
    { num: '02', title: 'We Build', desc: 'Within 30 days, your first module is live, replacing your biggest pain point.' },
    { num: '03', title: 'You Own It', desc: 'We progressively consolidate your entire stack. Your data. Your platform. Your rules.' },
  ];

  return (
    <section id="how-it-works" className="relative bg-[#080c14] py-32 px-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">From Discovery to Full Ownership</h2>
          <p className="text-gray-400 text-lg" style={{ textTransform: 'none', letterSpacing: 'normal' }}>Three steps. No surprises.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              className="relative"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15 }}
              viewport={{ once: true }}
            >
              <div className="text-6xl font-bold text-white/5 mb-4">{step.num}</div>
              <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
              <p className="text-gray-400 leading-relaxed">{step.desc}</p>
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 -right-4 w-8">
                  <ArrowRight className="w-6 h-6 text-white/10" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const DemoCTASection = () => (
  <section className="relative bg-[#080c14] py-32 px-8 overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-t from-[#00aaff]/5 via-transparent to-transparent" />
    <div className="max-w-4xl mx-auto text-center relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6">
          See It Before{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00aaff] to-[#00d4ff]">You Commit.</span>
        </h2>
        <p className="text-gray-400 text-lg max-w-xl mx-auto mb-8" style={{ textTransform: 'none', letterSpacing: 'normal' }}>
          No sales pitch. No sign-up required. Just the platform, running live with real dealership data scenarios.
        </p>
        <div className="flex items-center justify-center gap-4">
          <button className="px-8 py-4 rounded-full bg-gradient-to-r from-[#00aaff] to-[#00d4ff] text-black font-bold text-lg hover:scale-105 transition-transform" style={{ textTransform: 'none', letterSpacing: 'normal' }}>
            Explore the Live Demo
          </button>
          <button className="px-8 py-4 rounded-full bg-white/5 border border-white/10 font-semibold hover:bg-white/10 transition-colors" style={{ textTransform: 'none', letterSpacing: 'normal' }}>
            Book a Discovery Call
          </button>
        </div>
      </motion.div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-[#050a10] border-t border-white/5 py-16 px-8">
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-12">
        <div>
          <img
            src="https://image2url.com/r2/default/images/1772734583041-e7b393e4-1465-4e51-b2a8-723e1fc4d89f.blob"
            alt="Limitless Tech Solutions"
            className="h-10 object-contain mb-4"
            referrerPolicy="no-referrer"
          />
          <p className="text-gray-500 text-sm max-w-xs">
            Your dealership's in-house dev team. Custom software, AI intelligence, and platform ownership.
          </p>
        </div>
        <div className="flex gap-16">
          <div>
            <h4 className="text-white font-bold text-sm mb-4">Platform</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#platform" className="hover:text-white transition-colors">Modules</a></li>
              <li><a href="#ai-partner" className="hover:text-white transition-colors">AI Partner</a></li>
              <li><a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold text-sm mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">About</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-gray-600 text-sm">&copy; 2026 Limitless Tech Solutions. All rights reserved.</p>
        <div className="flex gap-6 text-sm text-gray-500">
          <a href="#" className="hover:text-white transition-colors">Privacy</a>
          <a href="#" className="hover:text-white transition-colors">Terms</a>
        </div>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen text-white relative font-sans flex flex-col">
      {/* Hero Section Wrapper */}
      <div className="relative h-screen">
        <HyperspaceStarfield />

        {/* Navbar */}
        <nav className="relative z-30 flex items-center justify-between px-8 py-4 max-w-7xl w-full mx-auto">
          <div className="flex items-center gap-3">
            <img
              src="https://image2url.com/r2/default/images/1772734583041-e7b393e4-1465-4e51-b2a8-723e1fc4d89f.blob"
              alt="Limitless Tech Solutions"
              className="h-12 object-contain"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
            <a href="#platform" className="hover:text-white transition-colors">Platform</a>
            <a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a>
            <a href="#ai-partner" className="hover:text-white transition-colors">AI Partner</a>
            <button className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#00aaff] to-[#00d4ff] text-black font-semibold hover:scale-105 transition-transform flex items-center gap-2">
              Book a Demo <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </nav>

        {/* Hero Content - positioned in upper portion */}
        <main className="relative z-30 max-w-7xl w-full mx-auto px-8 flex flex-col items-center text-center" style={{ paddingTop: '8vh' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl space-y-4"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300 mb-2">
              <Sparkles className="w-4 h-4 text-[#00aaff]" />
              <span>Built exclusively for dealerships</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-[1.1]">
              Your Dealership's <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#c8cdd6] via-white to-[#9aa0ab]">
                In-House
              </span> Dev Team.
            </h1>

            <p className="text-base md:text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed" style={{ fontFamily: "'Inter', sans-serif", textTransform: 'none', letterSpacing: 'normal' }}>
              We rebuild your entire tech stack into one consolidated, AI-powered platform — custom-built for the way you operate.
            </p>

            <div className="pt-4 flex items-center justify-center gap-4">
              <button className="px-7 py-3.5 rounded-full bg-gradient-to-r from-[#00aaff] to-[#00d4ff] text-black font-semibold hover:scale-105 transition-transform" style={{ textTransform: 'none', letterSpacing: 'normal' }}>
                See the Platform
              </button>
              <button className="px-7 py-3.5 rounded-full bg-white/5 border border-white/10 font-semibold hover:bg-white/10 transition-colors" style={{ textTransform: 'none', letterSpacing: 'normal' }}>
                Book a Discovery Call
              </button>
            </div>
          </motion.div>
        </main>

        {/* Animation Section - absolutely positioned at bottom */}
        <HeroAnimation />

        {/* Bottom fade to seamlessly blend into next section — below cards (z-5) */}
        <div className="absolute bottom-0 left-0 right-0 h-[120px] z-5 pointer-events-none"
          style={{ background: 'linear-gradient(to bottom, transparent, black)' }} />
      </div>

      {/* Scroll-Driven Pain Point Narrative */}
      <ProblemNarrativeSection />

      {/* Platform Overview Grid */}
      <PlatformOverviewSection />

      {/* Two Tracks: Full Platform vs One-Off */}
      <TwoTracksSection />

      {/* AI Partner CEO Section */}
      <AIPartnerCEOSection />

      {/* AI Automations Grid */}
      <AIAutomationsSection />

      {/* How It Works Timeline */}
      <HowItWorksSection />

      {/* Demo CTA Section */}
      <DemoCTASection />

      {/* Footer */}
      <Footer />



    </div>
  );
}


