import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Brain, Phone, MessageSquare, Zap, GitBranch, ArrowRight,
  CheckCircle2
} from 'lucide-react';
import {
  campaigns, nodeStyles, nodeGlowColors, stats, getNode,
  type WorkflowNode, type WorkflowEdge, type Campaign,
} from '../data/campaignData';

// ─── Campaign data, stats, getNode imported from ../data/campaignData ────────
// (removed ~530 lines of inline data — now in src/data/campaignData.ts)

// ─── SVG Edge Component ──────────────────────────────────────────────────────

const WorkflowEdgeRenderer: React.FC<{
  edge: WorkflowEdge;
  nodes: WorkflowNode[];
  isLit: boolean;
  containerWidth: number;
}> = ({ edge, nodes, isLit, containerWidth }) => {
  const from = getNode(nodes, edge.from);
  const to = getNode(nodes, edge.to);
  if (!from || !to) return null;

  const x1 = (from.x / 100) * containerWidth;
  const y1 = from.y + 28;
  const x2 = (to.x / 100) * containerWidth;
  const y2 = to.y;

  const midY = (y1 + y2) / 2;
  const path = x1 === x2
    ? `M ${x1} ${y1} L ${x2} ${y2}`
    : `M ${x1} ${y1} C ${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}`;

  const labelX = (x1 + x2) / 2;
  const labelY = midY - 4;

  return (
    <g>
      <path
        d={path}
        fill="none"
        stroke={isLit ? '#a78bfa' : '#334155'}
        strokeWidth={isLit ? 2.5 : 1.5}
        strokeOpacity={isLit ? 0.9 : 0.3}
        style={{ transition: 'all 0.5s ease' }}
      />
      {isLit && (
        <circle r="3" fill="#a78bfa" opacity="0.9">
          <animateMotion dur="1.5s" repeatCount="indefinite" path={path} />
        </circle>
      )}
      {edge.label && (
        <text
          x={labelX}
          y={labelY}
          textAnchor="middle"
          fill={isLit ? '#c4b5fd' : '#64748b'}
          fontSize="10"
          fontWeight="600"
          style={{ transition: 'fill 0.5s ease' }}
        >
          {edge.label}
        </text>
      )}
    </g>
  );
};

// ─── Workflow Node Component ─────────────────────────────────────────────────

const WorkflowNodeRenderer: React.FC<{
  node: WorkflowNode;
  isActive: boolean;
  onClick: () => void;
  containerWidth: number;
}> = ({ node, isActive, onClick, containerWidth }) => {
  const style = nodeStyles[node.type];
  const Icon = style.icon;
  const isDiamond = node.type === 'decision';
  const isOutcome = node.type === 'outcome';

  const left = (node.x / 100) * containerWidth;

  return (
    <motion.div
      className="absolute flex flex-col items-center"
      style={{
        left: `${left}px`,
        top: `${node.y}px`,
        transform: 'translateX(-50%)',
        zIndex: isActive ? 20 : 10,
      }}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
    >
      {/* Node body */}
      <motion.button
        onClick={onClick}
        className={`
          relative flex items-center gap-1.5 px-3 py-1.5 rounded-lg
          border backdrop-blur-sm cursor-pointer select-none
          bg-gradient-to-br ${style.bg} ${style.border}
          ${isDiamond ? 'rotate-0 rounded-lg' : ''}
          ${isOutcome ? 'text-xs px-2 py-1' : 'text-xs'}
        `}
        style={{
          minWidth: isDiamond ? 80 : isOutcome ? 90 : 110,
          maxWidth: 140,
          boxShadow: isActive
            ? `0 0 20px 4px ${node.type === 'voice' ? 'rgba(34,197,94,0.3)' :
              node.type === 'sms' ? 'rgba(59,130,246,0.3)' :
                node.type === 'trigger' ? 'rgba(239,68,68,0.3)' :
                  node.type === 'decision' ? 'rgba(139,92,246,0.3)' :
                    node.type === 'system' ? 'rgba(245,158,11,0.3)' :
                      'rgba(236,72,153,0.3)'}`
            : 'none',
        }}
        animate={isActive ? {
          scale: [1, 1.05, 1],
          transition: { duration: 1.5, repeat: Infinity },
        } : {}}
      >
        <Icon className="w-3 h-3 shrink-0 opacity-70" />
        <div className="flex flex-col items-start leading-tight">
          <span className="text-white/90 font-medium whitespace-nowrap text-[10px]">{node.label}</span>
          {node.timing && (
            <span className="text-white/40 text-[8px]">{node.timing}</span>
          )}
        </div>
        {/* Active pulse ring */}
        {isActive && (
          <motion.div
            className="absolute inset-0 rounded-lg border-2 border-white/20"
            animate={{ scale: [1, 1.3, 1.3], opacity: [0.5, 0, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        )}
      </motion.button>
    </motion.div>
  );
};

// ─── Message Preview Card ────────────────────────────────────────────────────

const MessagePreview: React.FC<{
  node: WorkflowNode;
  containerWidth: number;
}> = ({ node, containerWidth }) => {
  if (!node.preview) return null;

  const nodeLeft = (node.x / 100) * containerWidth;
  const showOnRight = node.x <= 60;
  const previewLeft = showOnRight ? nodeLeft + 80 : nodeLeft - 230;

  return (
    <motion.div
      className="absolute z-30 w-[200px]"
      style={{ left: `${previewLeft}px`, top: `${node.y - 5}px` }}
      initial={{ opacity: 0, x: showOnRight ? -10 : 10, scale: 0.95 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: showOnRight ? -10 : 10, scale: 0.95 }}
      transition={{ duration: 0.3 }}
    >
      <div className="bg-slate-800/90 backdrop-blur-lg border border-slate-600/40 rounded-lg p-3 shadow-xl">
        <div className="flex items-center gap-1.5 mb-1.5">
          {node.type === 'voice' ? (
            <Phone className="w-3 h-3 text-green-400" />
          ) : node.type === 'sms' ? (
            <MessageSquare className="w-3 h-3 text-blue-400" />
          ) : (
            <Zap className="w-3 h-3 text-amber-400" />
          )}
          <span className="text-[9px] text-white/50 uppercase tracking-wider font-semibold">
            {node.type === 'voice' ? 'AI Call Script' : node.type === 'sms' ? 'SMS Preview' : 'System Action'}
          </span>
        </div>
        <p className="text-[11px] text-white/80 leading-relaxed italic">
          {node.preview}
        </p>
      </div>
    </motion.div>
  );
};

// ─── AI Brain Orb ────────────────────────────────────────────────────────────

const AIBrainOrb: React.FC<{ isActivating: boolean; color: string }> = ({ isActivating, color }) => (
  <div className="relative flex items-center justify-center w-24 h-24 mx-auto mb-2">
    {/* Outer glow rings */}
    {[0, 1, 2].map(i => (
      <motion.div
        key={i}
        className="absolute rounded-full"
        style={{
          width: `${80 + i * 24}px`,
          height: `${80 + i * 24}px`,
          border: `1px solid ${color}`,
          opacity: 0.15 - i * 0.04,
        }}
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.15 - i * 0.04, 0.08, 0.15 - i * 0.04],
        }}
        transition={{
          duration: 3 + i * 0.5,
          repeat: Infinity,
          delay: i * 0.3,
        }}
      />
    ))}
    {/* Activation burst */}
    <AnimatePresence>
      {isActivating && (
        <motion.div
          className="absolute rounded-full"
          style={{
            width: 100,
            height: 100,
            background: `radial-gradient(circle, ${color}40 0%, transparent 70%)`,
          }}
          initial={{ scale: 0.5, opacity: 0.8 }}
          animate={{ scale: 2.5, opacity: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        />
      )}
    </AnimatePresence>
    {/* Core orb */}
    <motion.div
      className="relative w-16 h-16 rounded-full flex items-center justify-center"
      style={{
        background: `radial-gradient(circle at 35% 35%, ${color}60, #1e1b4b 70%, #0f0a1a)`,
        boxShadow: `0 0 30px ${color}40, 0 0 60px ${color}15, inset 0 0 20px ${color}20`,
      }}
      animate={isActivating
        ? { scale: [1, 1.2, 1], transition: { duration: 0.5 } }
        : { scale: [1, 1.03, 1], transition: { duration: 4, repeat: Infinity } }
      }
    >
      <Brain className="w-7 h-7 text-white/90" />
    </motion.div>
  </div>
);

// ─── Energy Line (Brain → Trigger) ───────────────────────────────────────────

const EnergyLine: React.FC<{ color: string; show: boolean }> = ({ color, show }) => (
  <svg className="w-full h-10 overflow-visible" viewBox="0 0 100 40">
    <motion.line
      x1="50" y1="0" x2="50" y2="40"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      initial={{ pathLength: 0, opacity: 0 }}
      animate={show ? { pathLength: 1, opacity: 0.6 } : { pathLength: 0, opacity: 0 }}
      transition={{ duration: 0.4, delay: 0.3 }}
    />
    {show && (
      <motion.circle
        r="3" cx="50" cy="0" fill={color}
        animate={{ cy: [0, 40] }}
        transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
        opacity="0.7"
      />
    )}
  </svg>
);

// ─── Main Section ────────────────────────────────────────────────────────────

export const AIAgentSection: React.FC = () => {
  const [activeCampaignIdx, setActiveCampaignIdx] = useState(0);
  const [activeNodeIds, setActiveNodeIds] = useState<Set<string>>(new Set());
  const [currentPreviewNode, setCurrentPreviewNode] = useState<WorkflowNode | null>(null);
  const [isActivating, setIsActivating] = useState(false);
  const [showEnergy, setShowEnergy] = useState(false);
  const [showNodes, setShowNodes] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(600);
  const animTimerRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const campaign = campaigns[activeCampaignIdx];

  // Measure container
  useEffect(() => {
    const measure = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.offsetWidth);
      }
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  // Clear timers
  const clearTimers = useCallback(() => {
    animTimerRef.current.forEach(t => clearTimeout(t));
    animTimerRef.current = [];
  }, []);

  // Run animation sequence
  const runAnimation = useCallback((camp: Campaign) => {
    clearTimers();
    setActiveNodeIds(new Set());
    setCurrentPreviewNode(null);
    setShowNodes(false);
    setShowEnergy(false);
    setIsComplete(false);

    // Reset scroll to top
    if (containerRef.current) {
      containerRef.current.scrollTo({ top: 0 });
    }

    // Brain burst
    setIsActivating(true);
    animTimerRef.current.push(setTimeout(() => setIsActivating(false), 600));

    // Show nodes
    animTimerRef.current.push(setTimeout(() => setShowNodes(true), 400));

    // Energy line
    animTimerRef.current.push(setTimeout(() => setShowEnergy(true), 600));

    // Sequential node activation
    camp.animationPath.forEach((nodeId, i) => {
      animTimerRef.current.push(setTimeout(() => {
        setActiveNodeIds(prev => new Set([...prev, nodeId]));
        const node = getNode(camp.nodes, nodeId);
        if (node?.preview) {
          setCurrentPreviewNode(node);
        }

        // Auto-scroll logic: keep the active node centered in the container
        if (node && containerRef.current) {
          const containerHeight = containerRef.current.clientHeight;
          const targetScrollY = Math.max(0, node.y - containerHeight / 2 + 100);
          containerRef.current.scrollTo({
            top: targetScrollY,
            behavior: 'smooth'
          });
        }
      }, 1000 + i * 800));
    });

    // Mark workflow complete after animation path finishes
    const pathEndTime = 1000 + camp.animationPath.length * 800;
    animTimerRef.current.push(setTimeout(() => {
      setCurrentPreviewNode(null);
      setIsComplete(true);
    }, pathEndTime + 400));

    // Loop after completion
    const totalDuration = pathEndTime + 3500;
    animTimerRef.current.push(setTimeout(() => {
      runAnimation(camp);
    }, totalDuration));
  }, [clearTimers]);

  // Start animation on campaign change
  useEffect(() => {
    runAnimation(campaign);
    return clearTimers;
  }, [activeCampaignIdx, campaign, runAnimation, clearTimers]);

  // Compute max Y for container height
  const maxY = Math.max(...campaign.nodes.map(n => n.y)) + 80;

  // Group campaigns and transitions
  const campaignPills = campaigns.filter(c => c.group === 'campaign');
  const transitionPills = campaigns.filter(c => c.group === 'transition');

  return (
    <section className="relative z-30 bg-[#050505] py-24 px-4 overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] rounded-full opacity-10 blur-3xl"
          style={{ background: `radial-gradient(circle, ${campaign.color}40, transparent 70%)` }}
        />
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tight leading-tight">
            Smart Automations{' '}
            <span className="bg-gradient-to-r from-rose-400 via-fuchsia-400 to-indigo-400 bg-clip-text text-transparent">
              On Autopilot
            </span>
          </h2>
          <p className="text-slate-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            The secret to scaling isn't working harder; it's working smarter. By mapping out clear "If/Then" logic, we build smart automations that handle all the busywork, so your team can focus on high-value tasks that actually move the needle.
          </p>
        </motion.div>

        {/* Sidebar + Workflow Layout */}
        <div className="flex flex-col md:flex-row gap-4">
          {/* Left Sidebar Menu */}
          <div className="md:w-[280px] shrink-0">
            <div className="bg-slate-900/40 backdrop-blur-md rounded-2xl p-2 border border-white/[0.05] shadow-2xl md:max-h-[680px] md:overflow-y-auto scrollbar-hide space-y-1">
              {/* Campaign items */}
              {campaignPills.map(c => {
                const globalIdx = campaigns.indexOf(c);
                const isActive = globalIdx === activeCampaignIdx;
                const Icon = c.icon;
                return (
                  <button
                    key={c.code}
                    onClick={() => setActiveCampaignIdx(globalIdx)}
                    className={`
                      w-full flex items-center gap-3 p-3 rounded-xl text-left
                      transition-all duration-300 cursor-pointer relative group
                      ${isActive
                        ? 'bg-slate-800/80 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)] border-l-[3px]'
                        : 'bg-transparent border-l-[3px] border-transparent hover:bg-white/[0.04] hover:pl-4'
                      }
                    `}
                    style={isActive ? { borderLeftColor: c.color } : {}}
                  >
                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                      style={{
                        background: isActive ? `${c.color}20` : 'rgba(255,255,255,0.03)',
                      }}
                    >
                      <Icon
                        className="w-4 h-4"
                        style={{ color: isActive ? c.color : 'rgba(255,255,255,0.4)' }}
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className={`text-sm font-medium truncate ${isActive ? 'text-white' : 'text-white/60'}`}>
                        {c.name}
                      </div>
                      <div className={`text-[11px] truncate ${isActive ? 'text-white/50' : 'text-white/30'}`}>
                        {c.subtitle}
                      </div>
                    </div>
                    {isActive && (
                      <motion.div
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: c.color, boxShadow: `0 0 10px ${c.color}80` }}
                        animate={{ opacity: [1, 0.4, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                    )}
                  </button>
                );
              })}

              {/* Divider */}
              <div className="flex items-center gap-2 px-3 py-2">
                <div className="h-px flex-1 bg-white/[0.06]" />
                <span className="text-[9px] text-white/25 uppercase tracking-widest">Transitions</span>
                <div className="h-px flex-1 bg-white/[0.06]" />
              </div>

              {/* Transition items */}
              {transitionPills.map(c => {
                const globalIdx = campaigns.indexOf(c);
                const isActive = globalIdx === activeCampaignIdx;
                const Icon = c.icon;
                return (
                  <button
                    key={c.code}
                    onClick={() => setActiveCampaignIdx(globalIdx)}
                    className={`
                      w-full flex items-center gap-3 p-3 rounded-xl text-left
                      transition-all duration-300 cursor-pointer relative group
                      ${isActive
                        ? 'bg-slate-800/80 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)] border-l-[3px]'
                        : 'bg-transparent border-l-[3px] border-transparent hover:bg-white/[0.04] hover:pl-4'
                      }
                    `}
                    style={isActive ? { borderLeftColor: c.color } : {}}
                  >
                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                      style={{
                        background: isActive ? `${c.color}20` : 'rgba(255,255,255,0.03)',
                      }}
                    >
                      <Icon
                        className="w-4 h-4"
                        style={{ color: isActive ? c.color : 'rgba(255,255,255,0.4)' }}
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className={`text-sm font-medium truncate ${isActive ? 'text-white' : 'text-white/60'}`}>
                        {c.name}
                      </div>
                      <div className={`text-[11px] truncate ${isActive ? 'text-white/50' : 'text-white/30'}`}>
                        {c.subtitle}
                      </div>
                    </div>
                    {isActive && (
                      <motion.div
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: c.color, boxShadow: `0 0 10px ${c.color}80` }}
                        animate={{ opacity: [1, 0.4, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Panel — Workflow */}
          <div className="flex-1 bg-slate-900/50 backdrop-blur-sm border border-white/[0.06] rounded-2xl p-6 overflow-hidden">
            {/* AI Brain */}
            <AIBrainOrb isActivating={isActivating} color={campaign.color} />

            {/* Energy Line */}
            <EnergyLine color={campaign.color} show={showEnergy} />

            {/* Workflow Container */}
            <AnimatePresence mode="wait">
              {showNodes && (
                <motion.div
                  key={campaign.code}
                  ref={containerRef}
                  className="relative overflow-hidden pointer-events-none"
                  style={{ height: Math.min(maxY + 40, 520) }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* SVG Edges */}
                  <svg
                    className="absolute inset-0 w-full pointer-events-none"
                    style={{ height: maxY + 40 }}
                    viewBox={`0 0 ${containerWidth} ${maxY + 40}`}
                    preserveAspectRatio="none"
                  >
                    {campaign.edges.map((edge, i) => {
                      const fromLit = activeNodeIds.has(edge.from);
                      const toLit = activeNodeIds.has(edge.to);
                      return (
                        <WorkflowEdgeRenderer
                          key={`${campaign.code}-${i}`}
                          edge={edge}
                          nodes={campaign.nodes}
                          isLit={fromLit && toLit}
                          containerWidth={containerWidth}
                        />
                      );
                    })}
                  </svg>

                  {/* Nodes */}
                  {campaign.nodes.map(node => (
                    <WorkflowNodeRenderer
                      key={`${campaign.code}-${node.id}`}
                      node={node}
                      isActive={activeNodeIds.has(node.id)}
                      onClick={() => {
                        setCurrentPreviewNode(
                          currentPreviewNode?.id === node.id ? null : node
                        );
                      }}
                      containerWidth={containerWidth}
                    />
                  ))}

                  {/* Message Preview */}
                  <AnimatePresence>
                    {currentPreviewNode && (
                      <MessagePreview
                        key={currentPreviewNode.id}
                        node={currentPreviewNode}
                        containerWidth={containerWidth}
                      />
                    )}
                  </AnimatePresence>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Completion indicator */}
            <AnimatePresence>
              {isComplete && (
                <motion.div
                  className="flex items-center justify-center gap-2 mt-3 py-2"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <CheckCircle2 className="w-4 h-4 text-green-400" />
                  <span className="text-xs text-green-400/80 font-medium">
                    Workflow Complete — Lead routed
                  </span>
                  <motion.div
                    className="w-1.5 h-1.5 rounded-full bg-green-400"
                    animate={{ opacity: [1, 0.3, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Info Bar */}
        <AnimatePresence mode="wait">
          <motion.div
            key={campaign.code + '-info'}
            className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            {/* Trigger */}
            <div className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-3">
              <div className="flex items-center gap-2 mb-1">
                <Zap className="w-3.5 h-3.5 text-red-400" />
                <span className="text-[10px] text-white/40 uppercase tracking-wider">Trigger</span>
              </div>
              <p className="text-sm text-white/80">{campaign.trigger}</p>
            </div>
            {/* Goal */}
            <div className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-3">
              <div className="flex items-center gap-2 mb-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-green-400" />
                <span className="text-[10px] text-white/40 uppercase tracking-wider">Goal</span>
              </div>
              <p className="text-sm text-white/80">{campaign.goal}</p>
            </div>
            {/* AI Notes */}
            <div className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-3">
              <div className="flex items-center gap-2 mb-1">
                <Brain className="w-3.5 h-3.5 text-purple-400" />
                <span className="text-[10px] text-white/40 uppercase tracking-wider">AI Behavior</span>
              </div>
              <ul className="space-y-0.5">
                {campaign.aiNotes.map((note, i) => (
                  <li key={i} className="text-[11px] text-white/60 flex items-start gap-1">
                    <span className="text-purple-400 mt-0.5">•</span>
                    {note}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Stats Row */}
        <motion.div
          className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          {stats.map((stat, i) => (
            <div
              key={i}
              className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-3 text-center"
            >
              <stat.icon className="w-4 h-4 text-purple-400 mx-auto mb-1" />
              <div className="text-lg font-bold text-white">{stat.value}</div>
              <div className="text-[10px] text-white/40 uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
