import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { Code2, Cpu, Globe, Sparkles, ChevronRight, Zap, Shield, Database, LayoutTemplate, Bot, MessageSquare, GitBranch, Share2, CheckCircle2, Smartphone, Layers, Users, Calendar, Map, BarChart3, CheckSquare, Ruler, ArrowRight, Play, CreditCard, TrendingUp, DollarSign, Package, Truck, Activity, Box, MousePointer2, Plus, MoreHorizontal, Rocket, Search, PenTool, Server, Quote, MessageCircle, BrainCircuit, CalendarCheck, ArrowDown, Check, Sun, Home, Fan, Shovel, Loader2, Magnet, LayoutDashboard, ArrowUpRight, Bell, Menu, SlidersHorizontal, ArrowUp, MoreVertical, LayoutGrid, ShoppingBag, MessageSquareText, Satellite, RotateCcw, Undo2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const HyperspaceStarfield = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { scrollY } = useScroll();
  const [velocity, setVelocity] = useState(0);
  const lastScrollY = useRef(0);
  const lastTime = useRef(0);
  
  // Calculate scroll velocity
  useEffect(() => {
    const updateVelocity = () => {
      const currentScrollY = scrollY.get();
      const currentTime = Date.now();
      const dt = currentTime - lastTime.current;
      
      if (dt > 0) {
        const dy = Math.abs(currentScrollY - lastScrollY.current);
        // Calculate speed (pixels per ms), smooth it out
        const currentSpeed = dy / dt;
        
        // Decay velocity if not scrolling
        if (dy === 0) {
            setVelocity(v => Math.max(0, v * 0.95));
        } else {
            // Target velocity based on scroll speed
            // Cap max speed to prevent "infinite lines" visual glitch
            const targetSpeed = Math.min(currentSpeed * 20, 20); 
            setVelocity(v => v + (targetSpeed - v) * 0.1);
        }
      }
      
      lastScrollY.current = currentScrollY;
      lastTime.current = currentTime;
      requestAnimationFrame(updateVelocity);
    };
    
    const frameId = requestAnimationFrame(updateVelocity);
    return () => cancelAnimationFrame(frameId);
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
      
      // Calculate transition factor based on scroll position
      // 0 = full hyperspace effect, 1 = full twinkling stars
      // Start fading out after 1 viewport height, complete fade by 2 viewport heights
      const transitionStart = windowHeight * 0.8;
      const transitionEnd = windowHeight * 1.8;
      const transitionFactor = Math.min(Math.max((scrollYValue - transitionStart) / (transitionEnd - transitionStart), 0), 1);
      
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }

      // Base drift speed + scroll velocity
      // Reduce speed as we transition to static stars, but keep a minimum drift
      // We want scroll velocity to still feel impactful but much calmer in the text section
      const baseSpeed = 0.2 + velocity;
      const speed = Math.max(baseSpeed * (1 - transitionFactor * 0.7), 0.1); 
      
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
        
        // Calculate trail length based on velocity
        // When stationary (velocity near 0), trail is minimal (dot)
        // When scrolling fast, trail elongates
        // Maintain a bit of trailing even in the text section for better feedback
        const trailFactor = Math.max(1, velocity * 2 * (1 - transitionFactor * 0.8));
        const tailZ = star.z + (speed * trailFactor); 
        const tx = cx + (star.x / tailZ) * width;
        const ty = cy + (star.y / tailZ) * height;
        
        const depthAlpha = (1 - star.z / width);
        
        // Twinkle effect when moving slow
        // As velocity increases, twinkle stabilizes to full brightness
        // As we transition, force twinkle behavior
        const twinkle = Math.sin(time * 2 + star.phase) * 0.5 + 0.5;
        const brightness = (velocity > 2 && transitionFactor < 0.5) ? 1 : (0.5 + twinkle * 0.5);
        
        ctx.beginPath();
        ctx.strokeStyle = `rgba(255, 255, 255, ${depthAlpha * brightness})`;
        ctx.lineWidth = (1 - star.z / width) * 2;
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
  }, [velocity, scrollY]); // Re-bind render loop when velocity state logic changes isn't strictly necessary if ref is used, but here we use state for trigger

  return <canvas ref={canvasRef} className="fixed inset-0 z-0 pointer-events-none" />;
};

const Beam = () => {
  // Timing array perfectly synced with the 8s card animation
  // 0.33 = Card hits the beam
  // 0.35 - 0.55 = Card is passing through (feeding energy)
  // 0.58 = Card leaves
  const flareTimes = [0, 0.33, 0.35, 0.4, 0.45, 0.5, 0.55, 0.58, 1];
  
  return (
    <div 
      className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-full max-w-[1000px] pointer-events-none z-20 flex justify-center items-center"
      style={{ maskImage: 'linear-gradient(to bottom, transparent, black 20%)', WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 20%)' }}
    >
      {/* Horizontal Anamorphic Flare (Energy Burst) */}
      <motion.div
        className="absolute w-full h-2 bg-blue-400/80 blur-md rounded-[100%] z-30 will-change-transform"
        animate={{
          scaleX: [0, 0, 1, 0.8, 1.1, 0.9, 1, 0, 0],
          scaleY: [0, 0, 2, 1.5, 2.5, 1.8, 2, 0, 0],
          opacity: [0, 0, 1, 0.7, 0.9, 0.8, 1, 0, 0]
        }}
        transition={{ duration: 8, repeat: Infinity, times: flareTimes, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute w-[120%] h-6 bg-purple-500/40 blur-xl rounded-[100%] mix-blend-screen z-30 will-change-transform"
        animate={{
          scaleX: [0, 0, 1, 0.9, 1.05, 0.95, 1, 0, 0],
          opacity: [0, 0, 1, 0.6, 0.8, 0.7, 0.9, 0, 0]
        }}
        transition={{ duration: 8, repeat: Infinity, times: flareTimes, ease: "easeInOut" }}
      />

      {/* Core beam - Using opacity instead of boxShadow for performance */}
      <div className="absolute h-full w-1 bg-white z-20 shadow-[0_0_10px_2px_rgba(255,255,255,0.3)]" />
      <motion.div 
        className="absolute h-full w-2 bg-white z-20 blur-[4px] will-change-opacity"
        animate={{ opacity: [0, 0, 1, 0.8, 0.9, 0.8, 1, 0, 0] }}
        transition={{ duration: 8, repeat: Infinity, times: flareTimes, ease: "easeInOut" }}
      />
      <motion.div 
        className="absolute h-full w-8 bg-white z-20 blur-[12px] will-change-opacity"
        animate={{ opacity: [0, 0, 1, 0.8, 0.9, 0.8, 1, 0, 0] }}
        transition={{ duration: 8, repeat: Infinity, times: flareTimes, ease: "easeInOut" }}
      />
      
      {/* Inner glow - Using scaleX instead of width */}
      <motion.div 
        className="absolute h-full w-4 bg-blue-400/50 blur-md z-10 origin-center will-change-transform"
        animate={{ 
          scaleX: [1, 1, 4, 2.5, 3.5, 2.5, 3, 1, 1],
          opacity: [0.4, 0.4, 1, 0.7, 1, 0.8, 1, 0.4, 0.4]
        }}
        transition={{ duration: 8, repeat: Infinity, times: flareTimes, ease: "easeInOut" }}
      />
      
      {/* Outer prismatic glow - Using scaleX instead of width */}
      <motion.div 
        className="absolute h-full w-16 bg-gradient-to-r from-transparent via-purple-500/30 to-transparent blur-xl mix-blend-screen z-10 origin-center will-change-transform"
        animate={{ 
          scaleX: [1, 1, 3, 2, 2.5, 2.25, 2.75, 1, 1],
          opacity: [0.2, 0.2, 1, 0.6, 0.9, 0.7, 0.9, 0.2, 0.2]
        }}
        transition={{ duration: 8, repeat: Infinity, times: flareTimes, ease: "easeInOut" }}
      />
      <motion.div 
        className="absolute h-full w-24 bg-gradient-to-r from-transparent via-orange-500/20 to-transparent blur-2xl mix-blend-screen z-10 origin-center will-change-transform"
        animate={{ 
          scaleX: [1, 1, 3.3, 2.3, 3, 2.5, 3.1, 1, 1],
          opacity: [0.1, 0.1, 0.8, 0.5, 0.7, 0.6, 0.8, 0.1, 0.1]
        }}
        transition={{ duration: 8, repeat: Infinity, times: flareTimes, ease: "easeInOut" }}
      />
      
      {/* Ambient Particles - CSS animation for performance */}
      <div className="absolute inset-0 overflow-hidden">
        <style>{`
          @keyframes floatParticle {
            0% { transform: translate(0, 0) scale(1); opacity: 1; }
            100% { transform: translate(var(--tx), var(--ty)) scale(0); opacity: 0; }
          }
          .ambient-particle {
            animation: floatParticle var(--duration) ease-out infinite;
            will-change: transform, opacity;
          }
        `}</style>
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="ambient-particle absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: '50%',
              top: `${Math.random() * 100}%`,
              '--tx': `${(Math.random() - 0.5) * 200}px`,
              '--ty': `${(Math.random() - 0.5) * 200}px`,
              '--duration': `${Math.random() * 2 + 1}s`,
            } as React.CSSProperties}
          />
        ))}
      </div>

      {/* Energy Sparks */}
      <div className="absolute inset-0 overflow-visible flex items-center justify-center">
        {[...Array(12)].map((_, i) => {
          const direction = Math.random() > 0.5 ? 1 : -1;
          const distance = Math.random() * 400 + 100;
          return (
            <motion.div
              key={`spark-${i}`}
              className="absolute h-[2px] bg-gradient-to-r from-transparent via-white to-transparent will-change-transform"
              style={{
                width: Math.random() * 60 + 20,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                x: [0, 0, direction * distance, direction * (distance + 50), 0, 0],
                opacity: [0, 0, 1, 0, 0, 0],
                scaleX: [0, 0, 1, 0, 0, 0]
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                times: [0, 0.33, 0.35 + Math.random() * 0.1, 0.55, 0.58, 1],
                ease: "easeOut"
              }}
            />
          );
        })}
      </div>
    </div>
  );
};

const UICard = () => (
  <div className="w-[400px] h-[250px] bg-white rounded-2xl shadow-2xl p-6 flex flex-col justify-between relative overflow-hidden border border-white/20">
    {/* Abstract background gradient */}
    <div className="absolute inset-0 bg-gradient-to-br from-purple-100 via-white to-orange-50 opacity-50" />
    
    <div className="relative z-10 flex justify-between items-start">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center">
          <Sparkles className="w-4 h-4 text-white" />
        </div>
        <span className="font-bold text-xl text-black tracking-tight">Limitless</span>
      </div>
      <div className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center">
        <Globe className="w-5 h-5 text-gray-600" />
      </div>
    </div>

    <div className="relative z-10 space-y-4">
      <div className="space-y-2">
        <div className="h-4 w-24 bg-gray-200 rounded-full" />
        <div className="h-8 w-48 bg-gradient-to-r from-purple-600 to-orange-500 bg-clip-text text-transparent font-bold text-2xl">
          AI Solutions
        </div>
      </div>
      
      <div className="flex gap-2">
        <div className="h-8 w-20 bg-black rounded-full flex items-center justify-center">
          <div className="h-2 w-10 bg-white/20 rounded-full" />
        </div>
        <div className="h-8 w-20 bg-gray-100 rounded-full flex items-center justify-center">
          <div className="h-2 w-10 bg-gray-300 rounded-full" />
        </div>
      </div>
    </div>
    
    {/* Decorative elements */}
    <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-gradient-to-br from-orange-400/20 to-purple-600/20 rounded-full blur-2xl" />
  </div>
);

const CodeCard = () => (
  <div className="w-[400px] h-[250px] bg-[#0a0a0a] rounded-2xl shadow-[0_0_30px_rgba(0,255,100,0.1)] p-6 flex flex-col relative overflow-hidden border border-green-500/30 font-mono text-xs">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,255,100,0.05)_0%,transparent_100%)]" />
    
    <div className="flex items-center gap-2 mb-4 border-b border-green-500/20 pb-2">
      <div className="w-3 h-3 rounded-full bg-red-500/50" />
      <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
      <div className="w-3 h-3 rounded-full bg-green-500/50" />
      <span className="text-green-500/50 ml-2">app.tsx</span>
    </div>

    <div className="text-green-400/80 space-y-1.5 relative z-10">
      <p><span className="text-purple-400">import</span> {'{'} Sparkles {'}'} <span className="text-purple-400">from</span> <span className="text-orange-300">'lucide-react'</span>;</p>
      <p><span className="text-purple-400">const</span> <span className="text-blue-400">Card</span> = () =&gt; (</p>
      <p className="pl-4">&lt;<span className="text-red-400">div</span> <span className="text-yellow-300">className</span>=<span className="text-orange-300">"w-[400px] bg-white..."</span>&gt;</p>
      <p className="pl-8">&lt;<span className="text-red-400">div</span> <span className="text-yellow-300">className</span>=<span className="text-orange-300">"flex gap-2"</span>&gt;</p>
      <p className="pl-12">&lt;<span className="text-red-400">Sparkles</span> /&gt;</p>
      <p className="pl-12">&lt;<span className="text-red-400">span</span>&gt;Limitless&lt;/<span className="text-red-400">span</span>&gt;</p>
      <p className="pl-8">&lt;/<span className="text-red-400">div</span>&gt;</p>
      <p className="pl-8">&lt;<span className="text-red-400">h1</span>&gt;AI Solutions&lt;/<span className="text-red-400">h1</span>&gt;</p>
      <p className="pl-4">&lt;/<span className="text-red-400">div</span>&gt;</p>
      <p>);</p>
    </div>
    
    {/* Scanning line effect */}
    <motion.div 
      className="absolute left-0 right-0 top-0 h-0.5 bg-green-500/50 shadow-[0_0_10px_rgba(0,255,100,0.8)] z-20 will-change-transform"
      animate={{ translateY: [0, 250, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
    />
  </div>
);

const AnimatedCards = () => {
  return (
    <div className="absolute inset-0 pointer-events-none">
      {/* Code Layer (Left side) */}
      <div className="absolute inset-0" style={{ clipPath: 'polygon(0 0, 50% 0, 50% 100%, 0 100%)' }}>
        <motion.div
          className="absolute top-1/2 -translate-y-1/2 will-change-transform"
          initial={{ x: '100vw' }}
          animate={{ x: '-50vw' }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        >
          <CodeCard />
        </motion.div>
      </div>

      {/* UI Layer (Right side) */}
      <div className="absolute inset-0" style={{ clipPath: 'polygon(50% 0, 100% 0, 100% 100%, 50% 100%)' }}>
        <motion.div
          className="absolute top-1/2 -translate-y-1/2 will-change-transform"
          initial={{ x: '100vw' }}
          animate={{ x: '-50vw' }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        >
          <UICard />
        </motion.div>
      </div>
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
            Everything you need to <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-purple-500">
              scale infinitely.
            </span>
          </h2>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">
            We combine cutting-edge AI with robust engineering to deliver 
            applications that don't just work—they dominate.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
          
          {/* Large Card 1 - Spans 2 columns */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="md:col-span-2 bg-[#0a0a0a] rounded-3xl p-8 border border-white/10 relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6">
                  <Code2 className="w-6 h-6 text-purple-400" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Intelligent Architecture</h3>
                <p className="text-gray-400 max-w-md">
                  Self-healing, auto-scaling infrastructure that adapts to your traffic patterns in real-time.
                </p>
              </div>
              
              {/* Decorative Code Block */}
              <div className="w-full h-32 bg-black/50 rounded-xl border border-white/5 p-4 font-mono text-sm text-gray-500 overflow-hidden relative">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-transparent opacity-50" />
                <p><span className="text-purple-400">const</span> <span className="text-blue-400">system</span> = <span className="text-yellow-300">new</span> <span className="text-green-400">LimitlessCore</span>();</p>
                <p>system.<span className="text-blue-300">deploy</span>({'{'}</p>
                <p className="pl-4">scale: <span className="text-orange-300">'infinite'</span>,</p>
                <p className="pl-4">latency: <span className="text-orange-300">'zero'</span>,</p>
                <p className="pl-4">security: <span className="text-orange-300">'maximum'</span></p>
                <p>{'}'});</p>
              </div>
            </div>
          </motion.div>

          {/* Medium Card 1 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-[#0a0a0a] rounded-3xl p-8 border border-white/10 relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10 h-full flex flex-col">
              <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6">
                <Zap className="w-6 h-6 text-orange-400" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Edge Speed</h3>
              <p className="text-gray-400">
                Sub-50ms latency globally. Your app runs where your users are.
              </p>
              
              <div className="mt-auto flex items-end gap-2 h-24">
                {[40, 70, 45, 90, 65, 100, 80].map((height, i) => (
                  <motion.div 
                    key={i}
                    className="flex-1 bg-orange-500/20 rounded-t-sm"
                    initial={{ height: 0 }}
                    whileInView={{ height: `${height}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.3 + (i * 0.1) }}
                  />
                ))}
              </div>
            </div>
          </motion.div>

          {/* Medium Card 2 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-[#0a0a0a] rounded-3xl p-8 border border-white/10 relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10 h-full flex flex-col">
              <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6">
                <Shield className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Bank-Grade Security</h3>
              <p className="text-gray-400">
                End-to-end encryption, automated threat detection, and compliance built-in.
              </p>
              
              <div className="mt-auto relative h-24 flex items-center justify-center">
                <div className="absolute inset-0 border border-blue-500/20 rounded-full animate-[ping_3s_cubic-bezier(0,0,0.2,1)_infinite]" />
                <div className="absolute inset-4 border border-blue-500/40 rounded-full animate-[ping_3s_cubic-bezier(0,0,0.2,1)_infinite_1s]" />
                <div className="w-8 h-8 bg-blue-500/20 rounded-full border border-blue-500/50 flex items-center justify-center">
                  <div className="w-2 h-2 bg-blue-400 rounded-full" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Large Card 2 - Spans 2 columns */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="md:col-span-2 bg-[#0a0a0a] rounded-3xl p-8 border border-white/10 relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10 h-full flex flex-col md:flex-row gap-8 items-center">
              <div className="flex-1">
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6">
                  <LayoutTemplate className="w-6 h-6 text-green-400" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Pixel-Perfect UI</h3>
                <p className="text-gray-400">
                  We don't just write code; we craft experiences. Every animation, transition, and interaction is meticulously designed.
                </p>
              </div>
              
              <div className="flex-1 w-full flex gap-4 justify-center items-center">
                <div className="w-32 h-40 bg-white/5 rounded-2xl border border-white/10 p-4 flex flex-col gap-2 -rotate-6 hover:rotate-0 transition-transform duration-500">
                  <div className="w-full h-16 bg-white/10 rounded-lg" />
                  <div className="w-3/4 h-4 bg-white/10 rounded-full" />
                  <div className="w-1/2 h-4 bg-white/10 rounded-full" />
                </div>
                <div className="w-32 h-48 bg-white/10 rounded-2xl border border-white/20 p-4 flex flex-col gap-2 z-10 shadow-2xl shadow-black">
                  <div className="w-full h-20 bg-green-500/20 rounded-lg" />
                  <div className="w-full h-4 bg-white/20 rounded-full" />
                  <div className="w-4/5 h-4 bg-white/20 rounded-full" />
                  <div className="w-full h-8 bg-white/10 rounded-lg mt-auto" />
                </div>
                <div className="w-32 h-40 bg-white/5 rounded-2xl border border-white/10 p-4 flex flex-col gap-2 rotate-6 hover:rotate-0 transition-transform duration-500">
                  <div className="w-full h-16 bg-white/10 rounded-lg" />
                  <div className="w-full h-4 bg-white/10 rounded-full" />
                  <div className="w-2/3 h-4 bg-white/10 rounded-full" />
                </div>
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
  const [messages, setMessages] = useState<{role: 'user' | 'ai' | 'system', text: string}[]>([]);
  const [selectedIndustry, setSelectedIndustry] = useState('solar');

  const industries = {
    solar: {
      name: 'Solar',
      icon: Sun,
      color: 'text-orange-400',
      bg: 'bg-orange-500/10',
      border: 'border-orange-500/20',
      steps: ['Facebook Lead', 'Qualifying...', 'High Intent', 'Appointment Set', 'Deal Created'],
      events: [
        { type: 'step', value: 0, delay: 0 },
        { type: 'message', value: { role: 'system', text: 'New Lead: John D. (Facebook Form: "Bill $250+")' }, delay: 800 },
        { type: 'step', value: 1, delay: 2000 },
        { type: 'process', value: 1, delay: 2000 },
        { type: 'message', value: { role: 'ai', text: 'Hi John! I see your average bill is $250+. Does your roof get full sun?' }, delay: 3500 },
        { type: 'process', value: null, delay: 3500 },
        { type: 'message', value: { role: 'user', text: 'Yes, mostly south facing.' }, delay: 5000 },
        { type: 'process', value: 1, delay: 6000 },
        { type: 'message', value: { role: 'ai', text: 'Perfect. You\'re a great candidate. Shall I have an analyst run the numbers?' }, delay: 7500 },
        { type: 'process', value: null, delay: 7500 },
        { type: 'message', value: { role: 'user', text: 'Yes please.' }, delay: 9000 },
        { type: 'step', value: 2, delay: 10000 },
        { type: 'process', value: 2, delay: 10000 },
        { type: 'step', value: 3, delay: 12000 },
        { type: 'process', value: 3, delay: 12000 },
        { type: 'message', value: { role: 'ai', text: 'I have an opening Tuesday at 2pm. Does that work for you?' }, delay: 13500 },
        { type: 'process', value: null, delay: 13500 },
        { type: 'message', value: { role: 'user', text: 'That works perfectly.' }, delay: 15000 },
        { type: 'message', value: { role: 'system', text: 'Appointment Scheduled: Tuesday, 2pm' }, delay: 16500 },
        { type: 'step', value: 4, delay: 18000 },
        { type: 'process', value: 4, delay: 18000 },
        { type: 'message', value: { role: 'system', text: 'Deal Created: $5,000 value' }, delay: 19500 },
        { type: 'process', value: null, delay: 19500 },
        { type: 'conversion', value: 1, delay: 19500 }
      ]
    },
    roofing: {
      name: 'Roofing',
      icon: Home,
      color: 'text-red-400',
      bg: 'bg-red-500/10',
      border: 'border-red-500/20',
      steps: ['Google Ads', 'Qualifying...', 'Urgent Repair', 'Appointment Set', 'Deal Created'],
      events: [
        { type: 'step', value: 0, delay: 0 },
        { type: 'message', value: { role: 'system', text: 'New Lead: Sarah M. (Google Ads: "Leaking roof")' }, delay: 800 },
        { type: 'step', value: 1, delay: 2000 },
        { type: 'process', value: 1, delay: 2000 },
        { type: 'message', value: { role: 'ai', text: 'Hi Sarah, I received your inquiry about the leak. Is it an active emergency?' }, delay: 3500 },
        { type: 'process', value: null, delay: 3500 },
        { type: 'message', value: { role: 'user', text: 'Yes, water is coming into the attic.' }, delay: 5000 },
        { type: 'process', value: 1, delay: 6000 },
        { type: 'message', value: { role: 'ai', text: 'Understood. I\'ve flagged this as urgent. How old is the roof?' }, delay: 7500 },
        { type: 'process', value: null, delay: 7500 },
        { type: 'message', value: { role: 'user', text: 'About 20 years old.' }, delay: 9000 },
        { type: 'step', value: 2, delay: 10000 },
        { type: 'process', value: 2, delay: 10000 },
        { type: 'step', value: 3, delay: 12000 },
        { type: 'process', value: 3, delay: 12000 },
        { type: 'message', value: { role: 'ai', text: 'I have a repair crew available tomorrow morning at 8am. Shall I book them?' }, delay: 13500 },
        { type: 'process', value: null, delay: 13500 },
        { type: 'message', value: { role: 'user', text: 'Yes, please do.' }, delay: 15000 },
        { type: 'message', value: { role: 'system', text: 'Appointment Scheduled: Tomorrow, 8am' }, delay: 16500 },
        { type: 'step', value: 4, delay: 18000 },
        { type: 'process', value: 4, delay: 18000 },
        { type: 'message', value: { role: 'system', text: 'Deal Created: $15,000 value' }, delay: 19500 },
        { type: 'process', value: null, delay: 19500 },
        { type: 'conversion', value: 1, delay: 19500 }
      ]
    },
    hvac: {
      name: 'HVAC',
      icon: Fan,
      color: 'text-cyan-400',
      bg: 'bg-cyan-500/10',
      border: 'border-cyan-500/20',
      steps: ['Emergency Call', 'Qualifying...', 'High Priority', 'Appointment Set', 'Deal Created'],
      events: [
        { type: 'step', value: 0, delay: 0 },
        { type: 'message', value: { role: 'system', text: 'New Lead: Mike T. (Emergency: "AC Down, 85°F")' }, delay: 800 },
        { type: 'step', value: 1, delay: 2000 },
        { type: 'process', value: 1, delay: 2000 },
        { type: 'message', value: { role: 'ai', text: 'Hello Mike, I see your AC is down and temps are rising. Is the unit making noise?' }, delay: 3500 },
        { type: 'process', value: null, delay: 3500 },
        { type: 'message', value: { role: 'user', text: 'It\'s buzzing loudly.' }, delay: 5000 },
        { type: 'process', value: 1, delay: 6000 },
        { type: 'message', value: { role: 'ai', text: 'That sounds like a capacitor failure. I have a tech nearby. Confirm booking?' }, delay: 7500 },
        { type: 'process', value: null, delay: 7500 },
        { type: 'message', value: { role: 'user', text: 'Yes, please hurry!' }, delay: 9000 },
        { type: 'step', value: 2, delay: 10000 },
        { type: 'process', value: 2, delay: 10000 },
        { type: 'step', value: 3, delay: 12000 },
        { type: 'process', value: 3, delay: 12000 },
        { type: 'message', value: { role: 'ai', text: 'Tech dispatched. ETA 45 minutes.' }, delay: 13500 },
        { type: 'process', value: null, delay: 13500 },
        { type: 'message', value: { role: 'system', text: 'Appointment Scheduled: Today, 4pm' }, delay: 15000 },
        { type: 'step', value: 4, delay: 16500 },
        { type: 'process', value: 4, delay: 16500 },
        { type: 'message', value: { role: 'system', text: 'Deal Created: $850 value' }, delay: 18000 },
        { type: 'process', value: null, delay: 18000 },
        { type: 'conversion', value: 1, delay: 18000 }
      ]
    },
    landscaping: {
      name: 'Landscaping',
      icon: Shovel,
      color: 'text-green-400',
      bg: 'bg-green-500/10',
      border: 'border-green-500/20',
      steps: ['Instagram DM', 'Qualifying...', 'High Intent', 'Appointment Set', 'Deal Created'],
      events: [
        { type: 'step', value: 0, delay: 0 },
        { type: 'message', value: { role: 'system', text: 'New Lead: Emily R. (Instagram DM: "Love the patio")' }, delay: 800 },
        { type: 'step', value: 1, delay: 2000 },
        { type: 'process', value: 1, delay: 2000 },
        { type: 'message', value: { role: 'ai', text: 'Hi Emily! Thanks for the message. Are you looking to install a similar patio?' }, delay: 3500 },
        { type: 'process', value: null, delay: 3500 },
        { type: 'message', value: { role: 'user', text: 'Yes, exactly like that.' }, delay: 5000 },
        { type: 'process', value: 1, delay: 6000 },
        { type: 'message', value: { role: 'ai', text: 'We offer free 3D mockups. Can I schedule a designer to measure this Friday?' }, delay: 7500 },
        { type: 'process', value: null, delay: 7500 },
        { type: 'message', value: { role: 'user', text: 'Friday works.' }, delay: 9000 },
        { type: 'step', value: 2, delay: 10000 },
        { type: 'process', value: 2, delay: 10000 },
        { type: 'step', value: 3, delay: 12000 },
        { type: 'process', value: 3, delay: 12000 },
        { type: 'message', value: { role: 'ai', text: 'Great. Does 1pm work for you?' }, delay: 13500 },
        { type: 'process', value: null, delay: 13500 },
        { type: 'message', value: { role: 'user', text: 'Yes, see you then.' }, delay: 15000 },
        { type: 'message', value: { role: 'system', text: 'Appointment Scheduled: Friday, 1pm' }, delay: 16500 },
        { type: 'step', value: 4, delay: 18000 },
        { type: 'process', value: 4, delay: 18000 },
        { type: 'message', value: { role: 'system', text: 'Deal Created: $12,000 value' }, delay: 19500 },
        { type: 'process', value: null, delay: 19500 },
        { type: 'conversion', value: 1, delay: 19500 }
      ]
    }
  };

  useEffect(() => {
    let timeouts: NodeJS.Timeout[] = [];
    const currentEvents = industries[selectedIndustry as keyof typeof industries].events;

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
  }, [selectedIndustry]);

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
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-sm text-blue-400 mb-6">
            <Bot className="w-4 h-4" />
            <span>24/7 AI Workforce</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-6 leading-tight">
            The employee that <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-orange-400">
              never sleeps.
            </span>
          </h2>
          
          <p className="text-gray-400 text-lg mb-8 leading-relaxed">
            Stop losing leads to slow response times. Our AI Chat Bots engage customers instantly, 
            qualify prospects, and book appointments around the clock. It's like having a 
            world-class sales team that works 24/7, never complains, and never misses a beat.
          </p>
          
          <div className="space-y-4">
            {[
              { icon: MessageSquare, title: "Instant Lead Capture", desc: "Engage prospects the second they show interest." },
              { icon: Bot, title: "24/7 Customer Support", desc: "Resolve issues instantly, day or night." },
              { icon: CalendarCheck, title: "Automated Booking", desc: "Turn conversations into appointments automatically." }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + (i * 0.1) }}
                className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors"
              >
                <div className="p-2 rounded-lg bg-blue-500/20 text-blue-400">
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
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 via-purple-500/20 to-orange-500/20 blur-3xl rounded-full opacity-30" />
          
          {/* Diagram Container */}
          <div className="relative bg-[#0a0a0a] border border-white/10 rounded-2xl shadow-2xl overflow-hidden min-h-[600px] flex flex-col md:flex-row">
            {/* Grid Pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:24px_24px]" />
            
            {/* Industry Selector */}
            <div className="absolute top-4 left-4 right-4 z-20 flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
              {Object.entries(industries).map(([key, data]) => (
                <button
                  key={key}
                  onClick={() => setSelectedIndustry(key)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-all whitespace-nowrap ${
                    selectedIndustry === key 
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
                      className={`flex flex-col ${
                        msg.role === 'user' ? 'items-end' : 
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
                        <div className={`max-w-[85%] p-3 rounded-xl text-xs leading-relaxed ${
                          msg.role === 'user' 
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
    { name: 'Harbor Blue', color: '#3b526b', image: 'https://image2url.com/r2/default/images/1772636129988-0f8acdee-fb61-4210-8055-3ec414cf1107.blob' },
    { name: 'Onyx Black', color: '#1a1a1a', image: 'https://image2url.com/r2/default/images/1772636123279-732372ad-f956-4e46-86d5-277be74491a2.blob' },
    { name: 'Estate Grey', color: '#9ca3af', image: 'https://image2url.com/r2/default/images/1772636857368-ba160338-c148-4870-83c6-e8f8c4094b82.blob' },
    { name: 'Teak Brown', color: '#5d4b3e', image: 'https://image2url.com/r2/default/images/1772636154747-5834e8fb-ebe8-42ba-b6fb-823d2b04eee7.blob' }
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
            <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full text-[10px] font-medium text-white flex items-center gap-1.5 border border-white/10">
              <Ruler className="w-3 h-3 text-green-400" />
              2,450 sq ft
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
                      className={`w-12 h-12 rounded-xl border-2 shadow-lg transition-all ${selectedRoofColor === i ? 'border-green-500 scale-110' : 'border-white/10 group-hover:border-white/30'}`}
                      style={{ backgroundColor: c.color }}
                    />
                    <span className={`text-[10px] ${selectedRoofColor === i ? 'text-white font-medium' : 'text-gray-500'}`}>{c.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-300">Estimated Quote</span>
                <span className="text-lg font-bold text-white">$12,450</span>
              </div>
              <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full w-3/4 bg-gradient-to-r from-green-500 to-emerald-400 rounded-full" />
              </div>
              <div className="flex justify-between text-[10px] text-gray-500">
                <span>Materials: $8.2k</span>
                <span>Labor: $4.2k</span>
              </div>
            </div>

            <button className="w-full py-3.5 rounded-xl bg-green-500 hover:bg-green-400 text-black font-bold text-sm shadow-lg shadow-green-500/20 transition-all active:scale-95 flex items-center justify-center gap-2">
              <CalendarCheck className="w-4 h-4" />
              Book Installation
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
                        cursor={{fill: 'transparent'}}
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
          
          {/* Floating Mode Switchers */}
          <div className="absolute -right-16 top-1/2 -translate-y-1/2 flex flex-col gap-4 z-20">
            {(Object.keys(modes) as Array<keyof typeof modes>).map((mode) => (
              <button
                key={mode}
                onClick={() => setActiveMode(mode)}
                className={`w-12 h-12 rounded-full flex items-center justify-center border transition-all duration-300 ${
                  activeMode === mode 
                    ? `bg-white text-black scale-110 shadow-lg` 
                    : 'bg-[#1a1a1a] border-white/10 text-gray-400 hover:bg-white/10'
                }`}
              >
                {React.createElement(modes[mode].icon, { className: "w-5 h-5" })}
              </button>
            ))}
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
          
          <div className="space-y-6 mb-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeMode}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="p-6 rounded-2xl bg-white/5 border border-white/10"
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
                <CheckCircle2 className="w-5 h-5 text-purple-500 shrink-0 mt-0.5" />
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

const findPathAlongExistingEdges = (startPt: Point, endPt: Point, existingPolygons: Point[][]) => {
  const adj = new globalThis.Map<string, Point[]>();
  const getPtKey = (p: Point) => `${Math.round(p.x)},${Math.round(p.y)}`;
  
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
  const pq: {key: string, pt: Point, d: number}[] = [{key: startKey, pt: startPt, d: 0}];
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
        pq.push({key: nKey, pt: n, d: alt});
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
  const [polygons, setPolygons] = useState<{x: number, y: number}[][]>([]);
  const [currentPoints, setCurrentPoints] = useState<{x: number, y: number}[]>([]);
  const [mousePos, setMousePos] = useState({x: 0, y: 0});
  const [isHovering, setIsHovering] = useState(false);

  // Dragging state
  const [draggingPoint, setDraggingPoint] = useState<{ type: 'current' | 'polygon', polyIndex?: number, pointIndex: number } | null>(null);
  const [mouseDownPos, setMouseDownPos] = useState<{x: number, y: number} | null>(null);
  const dragTimerRef = useRef<NodeJS.Timeout | null>(null);
  const justDraggedRef = useRef(false);

  // Scale: 10 pixels = 1 foot
  const PIXELS_PER_FOOT = 10;
  const SNAP_RADIUS = 8; // Slightly increased from 6 for better usability

  const [snapInfo, setSnapInfo] = useState<{snapped: boolean, isStart: boolean, x: number, y: number} | null>(null);

  const [confirmationPos, setConfirmationPos] = useState<{x: number, y: number} | null>(null);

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
    
    setMouseDownPos({x: rawX, y: rawY});
    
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
        setConfirmationPos({x, y});
      } else if (currentPoints.length === 2) {
        const path = findPathAlongExistingEdges(currentPoints[1], currentPoints[0], polygons);
        if (path) setConfirmationPos({x, y});
      }
    } else {
      // Add point
      const newPoints = [...currentPoints, {x, y}];
      setCurrentPoints(newPoints);
      
      // If they snapped to ANY point (like an existing polygon) and we have enough points to form a shape
      if (snappedToAny) {
        if (newPoints.length >= 3) {
          setConfirmationPos({x, y});
        } else if (newPoints.length === 2) {
          const path = findPathAlongExistingEdges(newPoints[1], newPoints[0], polygons);
          if (path) setConfirmationPos({x, y});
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
      setMousePos({x: rawX, y: rawY});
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
    
    setMousePos({x, y});
    setSnapInfo(snapped ? {snapped, isStart, x, y} : null);
  };

  const calculateDistance = (p1: {x: number, y: number}, p2: {x: number, y: number}) => {
    const dist = Math.hypot(p2.x - p1.x, p2.y - p1.y);
    return (dist / PIXELS_PER_FOOT).toFixed(1);
  };

  const calculatePolygonArea = (poly: {x: number, y: number}[]) => {
    if (poly.length < 3) return 0;
    let area = 0;
    for (let i = 0; i < poly.length; i++) {
      const j = (i + 1) % poly.length;
      area += poly[i].x * poly[j].y;
      area -= poly[j].x * poly[i].y;
    }
    return Math.abs(area / 2) / (PIXELS_PER_FOOT * PIXELS_PER_FOOT);
  };

  const calculateTotalArea = () => {
    let total = 0;
    polygons.forEach(p => total += calculatePolygonArea(p));
    if (currentPoints.length > 2) total += calculatePolygonArea(currentPoints);
    return total.toFixed(0);
  };

  const renderPoly = (points: {x: number, y: number}[], isCompleted: boolean, keyPrefix: string) => (
    <g key={keyPrefix}>
      {/* Fill */}
      {points.length > 2 && (
        <path 
          d={`M ${points.map(p => `${p.x} ${p.y}`).join(' L ')} ${isCompleted ? 'Z' : ''}`}
          fill={isCompleted ? "rgba(249, 115, 22, 0.3)" : "rgba(249, 115, 22, 0.1)"}
          stroke="none"
        />
      )}

      {/* Lines */}
      {points.map((point, i) => {
        if (i === 0) {
            // If completed, draw line from last to first
            if (isCompleted) {
                const prev = points[points.length - 1];
                return (
                    <g key={`${keyPrefix}-line-close`}>
                         <line 
                           x1={prev.x} y1={prev.y} 
                           x2={point.x} y2={point.y} 
                           stroke="#F97316" 
                           strokeWidth="2"
                           strokeDasharray={isCompleted ? undefined : "4 2"}
                         />
                         <rect 
                           x={(prev.x + point.x)/2 - 20} 
                           y={(prev.y + point.y)/2 - 10} 
                           width="40" height="20" 
                           rx="4" 
                           fill="rgba(0,0,0,0.7)" 
                         />
                         <text 
                           x={(prev.x + point.x)/2} 
                           y={(prev.y + point.y)/2 + 4} 
                           fill="white" 
                           fontSize="10" 
                           fontFamily="monospace" 
                           textAnchor="middle"
                         >
                           {calculateDistance(prev, point)}ft
                         </text>
                    </g>
                );
            }
            return null;
        }
        const prev = points[i-1];
        return (
          <g key={`${keyPrefix}-line-${i}`}>
            <line 
              x1={prev.x} y1={prev.y} 
              x2={point.x} y2={point.y} 
              stroke="#F97316" 
              strokeWidth="2"
              strokeDasharray={isCompleted ? undefined : "4 2"}
            />
            {/* Distance Label */}
            <rect 
              x={(prev.x + point.x)/2 - 20} 
              y={(prev.y + point.y)/2 - 10} 
              width="40" height="20" 
              rx="4" 
              fill="rgba(0,0,0,0.7)" 
            />
            <text 
              x={(prev.x + point.x)/2} 
              y={(prev.y + point.y)/2 + 4} 
              fill="white" 
              fontSize="10" 
              fontFamily="monospace" 
              textAnchor="middle"
            >
              {calculateDistance(prev, point)}ft
            </text>
          </g>
        );
      })}

      {/* Points */}
      {points.map((point, i) => {
        // Check if this point is the one currently snapped to
        const isSnapped = snapInfo?.snapped && snapInfo.x === point.x && snapInfo.y === point.y;
        const isStartPoint = i === 0 && !isCompleted && points.length > 2;
        
        return (
          <g key={`${keyPrefix}-point-${i}`}>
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
         className="absolute inset-0 cursor-crosshair"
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
           className="w-full h-full object-cover opacity-80"
           draggable={false}
         />
         
         {/* Grid Overlay for "Technical" feel */}
         <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none" />

         {/* SVG Layer */}
         <svg className="absolute inset-0 w-full h-full pointer-events-none">
           {polygons.map((poly, i) => renderPoly(poly, true, `poly-${i}`))}
           {renderPoly(currentPoints, false, 'current')}



           {/* Active "Rubber Band" Line */}
           {currentPoints.length > 0 && isHovering && !confirmationPos && (
             <line 
               x1={currentPoints[currentPoints.length-1].x} 
               y1={currentPoints[currentPoints.length-1].y} 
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

       {/* Controls / Info */}
       <div className="absolute top-4 left-4 bg-black/60 backdrop-blur border border-white/10 rounded-lg p-3 text-xs space-y-1 pointer-events-none max-w-[200px]">
          <div className="font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Satellite className="w-3 h-3 text-orange-400" />
            Measure
          </div>
          <div className="text-gray-400 text-[10px] leading-tight">Click points to measure. Click start to close.</div>
          {(currentPoints.length > 0 || polygons.length > 0) && (
            <div className="pt-2 mt-1 border-t border-white/10 space-y-1">
              <div className="flex justify-between gap-4">
                <span>Points:</span>
                <span className="text-white font-mono">{currentPoints.length + polygons.reduce((acc, p) => acc + p.length, 0)}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span>Total Area:</span>
                <span className="text-orange-400 font-mono font-bold">{calculateTotalArea()} sq ft</span>
              </div>
            </div>
          )}
       </div>

       {/* Controls / Buttons */}
       {(currentPoints.length > 0 || polygons.length > 0) && (
         <>
           {/* Top Right Controls */}
           <div className="absolute top-4 right-4 flex gap-2">
             {currentPoints.length > 2 && (
                 <button 
                   onClick={(e) => { 
                     e.stopPropagation(); 
                     setPolygons([...polygons, currentPoints]);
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
               onClick={(e) => { e.stopPropagation(); setPolygons([]); setCurrentPoints([]); }}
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

const ToolsSection = () => {
  return (
    <section className="relative z-30 bg-[#050505] py-32 px-8 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 text-sm text-green-400 mb-6">
            <Layers className="w-4 h-4" />
            <span>Business OS</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6">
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

        <div className="space-y-32">
          
          {/* Feature 1: Satellite Measurement Tool */}
          <div className="grid lg:grid-cols-2 gap-16 items-center group">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-2 lg:order-1 relative"
            >
              {/* Browser Window Mockup */}
              <div className="rounded-xl bg-[#111] border border-white/10 overflow-hidden shadow-2xl">
                {/* Window Header */}
                <div className="h-10 bg-[#1a1a1a] border-b border-white/5 flex items-center px-4 gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/20" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/20" />
                    <div className="w-3 h-3 rounded-full bg-green-500/20" />
                  </div>
                  <div className="ml-4 px-3 py-1 bg-[#0a0a0a] rounded text-[10px] text-gray-500 font-mono flex-1 text-center">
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
              <div className="w-12 h-12 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center mb-6">
                <Map className="w-6 h-6 text-orange-400" />
              </div>
              <h3 className="text-3xl font-bold mb-4">Precision Geo-Spatial Tools</h3>
              <p className="text-gray-400 text-lg leading-relaxed mb-6">
                Eliminate site visits with satellite-powered measurement tools. 
                Perfect for roofing, solar, and landscaping businesses. We integrate 
                high-res imagery APIs to give you sub-inch accuracy from space.
              </p>
              <ul className="space-y-3">
                {["Automated square footage calculation", "Material cost estimation", "PDF report generation"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-300">
                    <div className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Feature 2: Kanban / Project Management */}
          <div className="grid lg:grid-cols-2 gap-16 items-center group">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center mb-6">
                <CheckSquare className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="text-3xl font-bold mb-4">Enterprise Workflow Engines</h3>
              <p className="text-gray-400 text-lg leading-relaxed mb-6">
                Stop forcing your team into rigid, off-the-shelf project tools. 
                We build custom Kanban boards, Gantt charts, and resource planners 
                that map 1:1 to your actual business processes.
              </p>
              <ul className="space-y-3">
                {["Drag-and-drop interface", "Automated status triggers", "Role-based access control"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-300">
                    <div className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="rounded-xl bg-[#111] border border-white/10 overflow-hidden shadow-2xl p-6">
                {/* Board Header */}
                <div className="flex justify-between items-center mb-6">
                  <div className="flex items-center gap-3">
                    <h4 className="font-bold text-lg">Product Roadmap</h4>
                    <span className="px-2 py-0.5 rounded text-xs bg-purple-500/20 text-purple-400">Q3 2024</span>
                  </div>
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="w-8 h-8 rounded-full bg-gray-800 border-2 border-[#111] flex items-center justify-center text-xs font-medium">
                        U{i}
                      </div>
                    ))}
                    <div className="w-8 h-8 rounded-full bg-gray-800 border-2 border-[#111] flex items-center justify-center text-xs text-gray-400">+5</div>
                  </div>
                </div>

                {/* Columns */}
                <div className="grid grid-cols-3 gap-4">
                  {/* Column 1: To Do */}
                  <div className="bg-[#1a1a1a] rounded-lg p-3">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-xs font-semibold text-gray-400 uppercase">To Do</span>
                      <span className="text-xs text-gray-600">3</span>
                    </div>
                    <div className="space-y-3">
                      <div className="bg-[#222] p-3 rounded border border-white/5 hover:border-purple-500/50 cursor-grab active:cursor-grabbing transition-colors">
                        <div className="flex gap-2 mb-2">
                          <span className="w-8 h-1 rounded-full bg-red-500" />
                          <span className="w-4 h-1 rounded-full bg-blue-500" />
                        </div>
                        <p className="text-sm font-medium mb-2">Auth System Migration</p>
                        <div className="flex justify-between items-center">
                          <div className="w-5 h-5 rounded-full bg-gray-700" />
                          <MessageSquare className="w-3 h-3 text-gray-600" />
                        </div>
                      </div>
                      <div className="bg-[#222] p-3 rounded border border-white/5 hover:border-purple-500/50 cursor-grab active:cursor-grabbing transition-colors">
                        <p className="text-sm font-medium mb-2">Update API Docs</p>
                        <div className="w-5 h-5 rounded-full bg-gray-700" />
                      </div>
                    </div>
                  </div>

                  {/* Column 2: In Progress */}
                  <div className="bg-[#1a1a1a] rounded-lg p-3">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-xs font-semibold text-purple-400 uppercase">In Progress</span>
                      <span className="text-xs text-gray-600">1</span>
                    </div>
                    <div className="bg-[#222] p-3 rounded border border-purple-500/30 shadow-[0_0_15px_rgba(168,85,247,0.1)]">
                      <div className="flex gap-2 mb-2">
                        <span className="w-12 h-1 rounded-full bg-green-500" />
                      </div>
                      <p className="text-sm font-medium mb-2">Stripe Integration</p>
                      <div className="w-full bg-gray-800 h-1.5 rounded-full mb-2 overflow-hidden">
                        <div className="bg-purple-500 h-full w-2/3" />
                      </div>
                      <div className="flex justify-between items-center text-xs text-gray-500">
                        <span>Due Tomorrow</span>
                        <div className="w-5 h-5 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center">JD</div>
                      </div>
                    </div>
                  </div>

                  {/* Column 3: Done */}
                  <div className="bg-[#1a1a1a] rounded-lg p-3 opacity-50">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-xs font-semibold text-gray-400 uppercase">Done</span>
                      <span className="text-xs text-gray-600">5</span>
                    </div>
                    <div className="bg-[#222] p-3 rounded border border-white/5">
                      <p className="text-sm font-medium text-gray-500 line-through">Q2 Planning</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Feature 3: CRM & Analytics */}
          <div className="grid lg:grid-cols-2 gap-16 items-center group">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-2 lg:order-1 relative"
            >
              <div className="rounded-xl bg-[#111] border border-white/10 overflow-hidden shadow-2xl flex h-[400px]">
                {/* Sidebar */}
                <div className="w-16 bg-[#1a1a1a] border-r border-white/5 flex flex-col items-center py-6 gap-6">
                  <div className="w-8 h-8 rounded bg-blue-500 flex items-center justify-center text-white font-bold">L</div>
                  <div className="flex flex-col gap-4 w-full px-2">
                    {[LayoutTemplate, Users, BarChart3, Calendar].map((Icon, i) => (
                      <div key={i} className={`p-2 rounded-lg flex justify-center ${i === 1 ? 'bg-blue-500/20 text-blue-400' : 'text-gray-500 hover:text-gray-300'}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                    ))}
                  </div>
                  <div className="mt-auto">
                    <div className="w-8 h-8 rounded-full bg-gray-700" />
                  </div>
                </div>

                {/* Main Content */}
                <div className="flex-1 p-6 overflow-hidden flex flex-col">
                  <div className="flex justify-between items-center mb-8">
                    <div>
                      <h4 className="text-xl font-bold">Sales Pipeline</h4>
                      <p className="text-xs text-gray-500">Last updated: Just now</p>
                    </div>
                    <button className="px-3 py-1.5 bg-blue-500 text-white text-xs font-medium rounded hover:bg-blue-600 transition-colors">
                      + Add Deal
                    </button>
                  </div>

                  {/* Stats Row */}
                  <div className="grid grid-cols-3 gap-4 mb-8">
                    {[
                      { label: "Total Revenue", val: "$1.2M", change: "+12%", color: "text-green-400" },
                      { label: "Active Deals", val: "45", change: "+5", color: "text-blue-400" },
                      { label: "Win Rate", val: "68%", change: "+2.4%", color: "text-purple-400" }
                    ].map((stat, i) => (
                      <div key={i} className="bg-[#1a1a1a] p-3 rounded-lg border border-white/5">
                        <div className="text-xs text-gray-500 mb-1">{stat.label}</div>
                        <div className="text-lg font-bold">{stat.val}</div>
                        <div className={`text-xs ${stat.color}`}>{stat.change}</div>
                      </div>
                    ))}
                  </div>

                  {/* Table */}
                  <div className="bg-[#1a1a1a] rounded-lg border border-white/5 flex-1 overflow-hidden">
                    <div className="grid grid-cols-4 gap-4 p-3 border-b border-white/5 text-xs font-medium text-gray-500">
                      <div className="col-span-2">Client</div>
                      <div>Stage</div>
                      <div className="text-right">Value</div>
                    </div>
                    <div className="divide-y divide-white/5">
                      {[
                        { name: "Acme Corp", stage: "Negotiation", val: "$45,000", status: "bg-yellow-500" },
                        { name: "Global Tech", stage: "Closed Won", val: "$120,000", status: "bg-green-500" },
                        { name: "Stark Ind", stage: "Discovery", val: "$85,000", status: "bg-blue-500" },
                        { name: "Wayne Ent", stage: "Proposal", val: "$210,000", status: "bg-purple-500" },
                      ].map((row, i) => (
                        <div key={i} className="grid grid-cols-4 gap-4 p-3 items-center hover:bg-white/5 transition-colors cursor-pointer">
                          <div className="col-span-2 flex items-center gap-3">
                            <div className="w-6 h-6 rounded-full bg-gray-700 flex items-center justify-center text-[10px]">{row.name[0]}</div>
                            <span className="text-sm font-medium">{row.name}</span>
                          </div>
                          <div>
                            <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] bg-white/5 border border-white/10`}>
                              <span className={`w-1.5 h-1.5 rounded-full ${row.status}`} />
                              {row.stage}
                            </span>
                          </div>
                          <div className="text-right text-sm font-mono text-gray-400">{row.val}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2"
            >
              <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-6">
                <BarChart3 className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-3xl font-bold mb-4">Custom CRM & Analytics</h3>
              <p className="text-gray-400 text-lg leading-relaxed mb-6">
                Your data is your most valuable asset. We build bespoke CRMs and 
                analytics dashboards that give you a 360° view of your business, 
                without the bloat of generic software.
              </p>
              <ul className="space-y-3">
                {["Real-time financial reporting", "Automated lead scoring", "Custom pipeline stages"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-300">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                    {item}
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
  const [points, setPoints] = useState<{x: number, y: number}[]>([]);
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
                  className={`p-4 rounded-xl border text-left transition-all duration-300 flex items-center gap-4 group ${
                    activeTab === tab.id 
                      ? `${tab.bg} ${tab.border} ring-1 ring-white/10` 
                      : 'bg-[#0a0a0a] border-white/5 hover:bg-white/5'
                  }`}
                >
                  <div className={`p-2 rounded-lg ${activeTab === tab.id ? 'bg-black/20' : 'bg-white/5'} ${tab.color}`}>
                    <tab.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className={`font-semibold ${activeTab === tab.id ? 'text-white' : 'text-gray-400 group-hover:text-white'}`}>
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
                      <ChevronRight className={`w-5 h-5 ${tab.color}`} />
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
                                <div className={`p-2 rounded-lg bg-white/5 ${stat.color}`}>
                                  <stat.icon className="w-4 h-4" />
                                </div>
                                <span className={`text-xs font-medium ${stat.color}`}>{stat.change}</span>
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
                                <button key={period} className={`px-3 py-1 rounded text-xs font-medium ${period === '1M' ? 'bg-white/10 text-white' : 'text-gray-500 hover:text-white'}`}>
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
                                animate={{ height: `${h}%` }}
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
                                  <div className={`text-xs font-semibold ${item.color}`}>{item.status}</div>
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
                              <div className={`w-10 h-10 rounded-full ${user.img} flex items-center justify-center text-white font-bold text-sm relative`}>
                                {user.name[0]}
                                <div className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-[#151515] ${user.status === 'Online' ? 'bg-green-500' : user.status === 'Offline' ? 'bg-gray-500' : 'bg-yellow-500'}`} />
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
                                {points.length > 2 ? Math.round(points.length * 124.5) : 0} sq ft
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
                              className={`px-3 py-1.5 rounded text-xs font-medium transition-colors flex items-center gap-2 ${isDrawing ? 'bg-purple-500 text-white' : 'bg-white/10 text-gray-300 hover:bg-white/20'}`}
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
                                  d={`M ${points.map(p => `${p.x},${p.y}`).join(' L ')} ${points.length > 2 ? 'Z' : ''}`}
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
                            {[1,2,3].map(i => (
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
                                    layoutId={`task-${task.id}`}
                                    key={task.id}
                                    onClick={() => moveTask(task.id)}
                                    className="bg-[#1a1a1a] p-3 rounded-lg border border-white/5 hover:border-pink-500/50 cursor-pointer group shadow-sm hover:shadow-md transition-all"
                                    whileHover={{ y: -2 }}
                                  >
                                    <div className="flex justify-between items-start mb-2">
                                      <span className={`text-[10px] px-2 py-0.5 rounded font-medium ${
                                        task.tag === 'Design' ? 'bg-purple-500/20 text-purple-400' :
                                        task.tag === 'Dev' ? 'bg-blue-500/20 text-blue-400' :
                                        'bg-green-500/20 text-green-400'
                                      }`}>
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
                  {[1,2,3,4,5].map(s => (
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

  // Start further below the viewport (180%) so it enters later
  // Scroll far up into the distance (-200%)
  const top = useTransform(scrollYProgress, [0, 1], ['180%', '-200%']);
  
  // Fade in quickly at start, fade out at the very end
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.9, 1], [0, 1, 1, 0]);

  return (
    <section ref={containerRef} className="relative z-30 h-[500vh] pointer-events-none">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex justify-center">
        {/* Perspective container - Wider now */}
        <div className="relative w-full max-w-[90vw] md:max-w-6xl h-full" style={{ perspective: '400px' }}>
          {/* The crawling text plane */}
          <motion.div 
            style={{ 
              top,
              opacity,
              rotateX: '25deg',
              position: 'absolute',
              width: '100%',
              transformOrigin: '50% 100%', // Rotate from bottom
              x: '-50%', // Center horizontally
              left: '50%'
            }}
            className="text-justify font-bold text-[#ffc500] tracking-[0.15em] leading-[2] text-3xl md:text-5xl"
          >
            <div className="text-center mb-32 space-y-6">
              <h2 className="text-4xl md:text-6xl tracking-widest">Episode IV</h2>
              <h1 className="text-6xl md:text-8xl uppercase scale-y-125">A NEW HOPE</h1>
            </div>

            <p className="mb-32">
              It is a period of digital chaos. Companies have spent millions on AI tools, hoping for a miracle.
            </p>
            <p className="mb-32">
              But the tools sit unused. The pilots never scaled. Data silos remain locked. And nobody can explain what ROI actually looks like.
            </p>
            <p className="mb-32">
              In this landscape of confusion, a new solution emerges. One that doesn't just promise, but delivers. One that scales infinitely.
            </p>
            <p className="mb-32">
              Limitless Software has dispatched its elite engineers to restore order to the galaxy. Armed with self-healing infrastructure and edge-speed deployment, they fight to liberate businesses from the tyranny of legacy code...
            </p>
          </motion.div>
        </div>
        
        {/* Gradient to fade out text at the top as it goes into the distance */}
        <div className="absolute top-0 left-0 right-0 h-64 bg-gradient-to-b from-[#050505] via-[#050505]/80 to-transparent z-40" />
      </div>
    </section>
  );
};

export default function App() {
  return (
    <div className="min-h-screen text-white relative font-sans flex flex-col">
      {/* Hero Section Wrapper */}
      <div className="relative min-h-screen flex flex-col">
        <HyperspaceStarfield />
        
        {/* Navbar */}
        <nav className="relative z-30 flex items-center justify-between px-8 py-6 max-w-7xl w-full mx-auto">
          <div className="flex items-center gap-3">
            <img 
              src="https://image2url.com/r2/default/images/1772734583041-e7b393e4-1465-4e51-b2a8-723e1fc4d89f.blob" 
              alt="Limitless Tech Solutions" 
              className="h-24 object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
            <a href="#" className="hover:text-white transition-colors">Services</a>
            <a href="#" className="hover:text-white transition-colors">Work</a>
            <a href="#" className="hover:text-white transition-colors">About</a>
            <button className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 transition-all flex items-center gap-2">
              Start Project <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </nav>

        {/* Hero Content */}
        <main className="relative z-30 max-w-7xl w-full mx-auto px-8 pt-12 pb-12 flex flex-col items-center text-center flex-1">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300 mb-4">
              <Sparkles className="w-4 h-4 text-orange-400" />
              <span>The future of digital experiences</span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-bold tracking-tighter leading-[1.1]">
              We build <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-purple-400 to-blue-400">
                limitless
              </span> software.
            </h1>
            
            <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
              Transforming complex ideas into elegant, high-performance applications. 
              We strip away the noise to reveal the pure potential of your product.
            </p>
            
            <div className="pt-8 flex items-center justify-center gap-4">
              <button className="px-8 py-4 rounded-full bg-white text-black font-semibold hover:scale-105 transition-transform">
                Explore Our Work
              </button>
              <button className="px-8 py-4 rounded-full bg-white/5 border border-white/10 font-semibold hover:bg-white/10 transition-colors">
                Book a Discovery Call
              </button>
            </div>
          </motion.div>
        </main>

        {/* Animation Section */}
        <div className="relative w-full h-[350px] z-10 pointer-events-none mt-auto shrink-0">
          <Beam />
          <AnimatedCards />
        </div>
        
        {/* Bottom gradient fade for Hero */}
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#050505] to-transparent z-20 pointer-events-none" />
      </div>

      {/* Star Wars Intro Text Section */}
      <StarWarsIntroSection />

      {/* Features Section */}
      <FeatureSection />
      
      {/* Automation Section */}
      <AutomationSection />

      {/* Mobile App Section */}
      <MobileAppSection />

      {/* Tools Section */}
      <ToolsSection />

      {/* Demo Studio Section */}
      <DemoStudioSection />

      {/* Process Section */}
      <ProcessSection />

      {/* Testimonials Section */}
      <TestimonialsSection />
    </div>
  );
}

