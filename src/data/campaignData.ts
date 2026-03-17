import React from 'react';
import {
  Phone, MessageSquare, Zap, GitBranch, ArrowRight,
  PhoneIncoming, MessageSquareText, Timer, UserCheck, Star,
  RotateCcw, Heart, Shield, Volume2, RefreshCw, Calendar,
  CheckCircle2, Bot, Activity, Bell, Search, Users
} from 'lucide-react';

// ─── Types ────────────────────────────────────────────────────────────────────

export interface WorkflowNode {
  id: string;
  type: 'trigger' | 'voice' | 'sms' | 'system' | 'decision' | 'outcome';
  label: string;
  timing?: string;
  preview?: string;
  x: number;  // % 0-100
  y: number;  // px
}

export interface WorkflowEdge {
  from: string;
  to: string;
  label?: string;
}

export interface Campaign {
  code: string;
  name: string;
  subtitle: string;
  trigger: string;
  goal: string;
  icon: React.ElementType;
  color: string;
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  animationPath: string[];
  aiNotes: string[];
  group: 'campaign' | 'transition';
}

// ─── Node Styling ─────────────────────────────────────────────────────────────

export const nodeStyles: Record<string, { bg: string; border: string; glow: string; icon: React.ElementType }> = {
  trigger: { bg: 'from-red-500/20 to-orange-500/20', border: 'border-red-500/40', glow: 'shadow-red-500/30', icon: Zap },
  voice: { bg: 'from-green-500/20 to-emerald-500/20', border: 'border-green-500/40', glow: 'shadow-green-500/30', icon: Phone },
  sms: { bg: 'from-blue-500/20 to-cyan-500/20', border: 'border-blue-500/40', glow: 'shadow-blue-500/30', icon: MessageSquare },
  system: { bg: 'from-amber-500/20 to-yellow-500/20', border: 'border-amber-500/40', glow: 'shadow-amber-500/30', icon: Zap },
  decision: { bg: 'from-purple-500/20 to-violet-500/20', border: 'border-purple-500/40', glow: 'shadow-purple-500/30', icon: GitBranch },
  outcome: { bg: 'from-pink-500/20 to-rose-500/20', border: 'border-pink-500/40', glow: 'shadow-pink-500/30', icon: ArrowRight },
};

// ─── Node glow color map (for CSS custom properties) ──────────────────────────

export const nodeGlowColors: Record<string, string> = {
  trigger: 'rgba(239,68,68,0.3)',
  voice: 'rgba(34,197,94,0.3)',
  sms: 'rgba(59,130,246,0.3)',
  system: 'rgba(245,158,11,0.3)',
  decision: 'rgba(139,92,246,0.3)',
  outcome: 'rgba(236,72,153,0.3)',
};

// ─── Stats ────────────────────────────────────────────────────────────────────

export const stats = [
  { label: 'For Any Bottleneck', value: 'Custom Built', icon: Zap },
  { label: 'Avg Response', value: '<5 min', icon: Timer },
  { label: 'Coverage', value: '24/7', icon: Activity },
  { label: 'Lost Leads', value: '0', icon: Search },
];

// ─── Utility ──────────────────────────────────────────────────────────────────

export const getNode = (nodes: WorkflowNode[], id: string) => nodes.find(n => n.id === id);

// ─── Campaign Data (14 campaigns + 4 transitions) ────────────────────────────

export const campaigns: Campaign[] = [
  // C1 — Ghost Follow-Up
  {
    code: 'C1', name: 'Ghost Follow-Up', subtitle: '7-day multi-channel chase sequence', group: 'campaign',
    trigger: 'No response in 15 minutes',
    goal: 'Get them to respond — phone or booking',
    icon: PhoneIncoming, color: '#ef4444',
    aiNotes: [
      'Check CRM before every call — stop if they responded elsewhere',
      'SMS tone: warm, human, curious — NOT salesy',
      'Voicemail: short, natural, give callback number',
    ],
    nodes: [
      { id: 't', type: 'trigger', label: 'No Response 15min', x: 50, y: 0 },
      { id: 'v1', type: 'voice', label: 'AI Call #1', timing: 'Day 0 • 0:05', x: 50, y: 70, preview: 'Outbound AI call — introduce, ask about their need' },
      { id: 's1', type: 'sms', label: 'SMS Intro', timing: 'Day 0 • 1:00', x: 50, y: 140, preview: '"Hi {name}, I just tried to reach you! When\'s a good time to chat?"' },
      { id: 'v2', type: 'voice', label: 'AI Call #2', timing: 'Day 1 • 9:00', x: 50, y: 210, preview: 'Second call attempt — different time of day' },
      { id: 's2', type: 'sms', label: 'Availability SMS', timing: 'Day 1 • 9:30', x: 50, y: 280, preview: '"Still here when you\'re ready. Want me to grab you a spot?"' },
      { id: 'v3', type: 'voice', label: 'AI Call #3', timing: 'Day 3', x: 50, y: 350, preview: 'Third call attempt' },
      { id: 's3', type: 'sms', label: 'Value Message', timing: 'Day 3', x: 50, y: 420, preview: '"We\'ve helped [X] businesses in [area]... Happy to walk you through it."' },
      { id: 's4', type: 'sms', label: 'Social Proof', timing: 'Day 5', x: 50, y: 490, preview: '"Here\'s what one of our recent clients said: [testimonial]"' },
      { id: 'v4', type: 'voice', label: 'Final Call', timing: 'Day 7', x: 50, y: 560, preview: '"Last try" energy — final attempt call' },
      { id: 'd1', type: 'decision', label: 'Reply?', x: 50, y: 640 },
      { id: 'o1', type: 'outcome', label: '→ C2 Nurture', x: 25, y: 720 },
      { id: 'o2', type: 'outcome', label: '→ C12B Cold', x: 75, y: 720 },
    ],
    edges: [
      { from: 't', to: 'v1' }, { from: 'v1', to: 's1' }, { from: 's1', to: 'v2' },
      { from: 'v2', to: 's2' }, { from: 's2', to: 'v3' }, { from: 'v3', to: 's3' },
      { from: 's3', to: 's4' }, { from: 's4', to: 'v4' }, { from: 'v4', to: 'd1' },
      { from: 'd1', to: 'o1', label: 'YES' }, { from: 'd1', to: 'o2', label: 'NO' },
    ],
    animationPath: ['t', 'v1', 's1', 'v2', 's2', 'v3', 's3', 's4', 'v4', 'd1', 'o1'],
  },
  // C2 — Nurture to Booking
  {
    code: 'C2', name: 'Nurture to Booking', subtitle: 'Convert conversations into appointments', group: 'campaign',
    trigger: 'Responded but no appointment',
    goal: 'Convert conversation into booked appointment',
    icon: Calendar, color: '#3b82f6',
    aiNotes: [
      'During live conversation: ask questions, be consultative',
      'Make booking feel like natural next step, not a sales close',
      'If "not right now" → Campaign 12A Warm Long Game',
    ],
    nodes: [
      { id: 't', type: 'trigger', label: 'Responded, No Appt', x: 50, y: 0 },
      { id: 's1', type: 'sms', label: 'AI Conversation', timing: 'Real-time', x: 50, y: 70, preview: 'AI engages, builds rapport, asks qualifying questions, presents availability' },
      { id: 'd1', type: 'decision', label: 'Booked?', x: 50, y: 150 },
      { id: 'o1', type: 'outcome', label: '→ C3 Pre-Appt', x: 20, y: 230 },
      { id: 's2', type: 'sms', label: 'Follow-up SMS', timing: '+2 hours', x: 70, y: 230, preview: '"Here are two times that work well: [Day] at [Time] or [Day] at [Time]"' },
      { id: 'v1', type: 'voice', label: 'Check-in Call', timing: '+1 day', x: 70, y: 310, preview: '"Checking back in, wanted to make sure you got my message..."' },
      { id: 's3', type: 'sms', label: 'Urgency SMS', timing: '+2 days', x: 70, y: 390, preview: '"Schedule is filling up this week. Want me to hold a spot?"' },
      { id: 'v2', type: 'voice', label: 'Final Booking Call', timing: '+4 days', x: 70, y: 470, preview: 'Final booking attempt call' },
      { id: 's4', type: 'sms', label: 'Soft Close', timing: '+4 days', x: 70, y: 550, preview: '"No worries if timing isn\'t right! I can reach back out in a couple weeks."' },
    ],
    edges: [
      { from: 't', to: 's1' }, { from: 's1', to: 'd1' },
      { from: 'd1', to: 'o1', label: 'YES' }, { from: 'd1', to: 's2', label: 'NO' },
      { from: 's2', to: 'v1' }, { from: 'v1', to: 's3' },
      { from: 's3', to: 'v2' }, { from: 'v2', to: 's4' },
    ],
    animationPath: ['t', 's1', 'd1', 's2', 'v1', 's3', 'v2', 's4'],
  },
  // C3 — Pre-Appointment Reminders
  {
    code: 'C3', name: 'Pre-Appt Reminders', subtitle: 'Confirmations + reminders = zero no-shows', group: 'campaign',
    trigger: 'Appointment scheduled',
    goal: 'Confirm they show up — reduce no-shows',
    icon: Calendar, color: '#10b981',
    aiNotes: [
      'If RESCHEDULE reply → trigger Campaign 5',
      'If no confirm in 4h → escalate urgency',
      'Day-of SMS includes directions or Zoom link',
    ],
    nodes: [
      { id: 't', type: 'trigger', label: 'Appt Scheduled', x: 50, y: 0 },
      { id: 's1', type: 'sms', label: 'Confirmation', timing: 'Immediately', x: 50, y: 80, preview: '"You\'re all set! [Date, Time, Location]. Reply CONFIRM or RESCHEDULE."' },
      { id: 's2', type: 'sms', label: 'Nudge', timing: '+1 hour', x: 50, y: 160, preview: '"Just making sure you got the details! Can you reply CONFIRM?"' },
      { id: 's3', type: 'sms', label: '24h Reminder', timing: '-24 hours', x: 50, y: 240, preview: '"Reminder about your appointment tomorrow at [time]!"' },
      { id: 's4', type: 'sms', label: 'Day-Of', timing: '-2 hours', x: 50, y: 320, preview: '"See you in a couple hours! Here\'s the address: [address]"' },
      { id: 'd1', type: 'decision', label: 'Showed Up?', x: 50, y: 400 },
      { id: 'o1', type: 'outcome', label: 'Estimate Given', x: 25, y: 480 },
      { id: 'o2', type: 'outcome', label: '→ C4 No-Show', x: 75, y: 480 },
    ],
    edges: [
      { from: 't', to: 's1' }, { from: 's1', to: 's2' }, { from: 's2', to: 's3' },
      { from: 's3', to: 's4' }, { from: 's4', to: 'd1' },
      { from: 'd1', to: 'o1', label: 'YES' }, { from: 'd1', to: 'o2', label: 'NO' },
    ],
    animationPath: ['t', 's1', 's2', 's3', 's4', 'd1', 'o1'],
  },
  // C4 — No-Show Recovery
  {
    code: 'C4', name: 'No-Show Recovery', subtitle: 'Empathetic re-engagement, same day', group: 'campaign',
    trigger: 'Appointment no-showed',
    goal: 'Re-engage, understand why, reschedule fast',
    icon: RotateCcw, color: '#f59e0b',
    aiNotes: [
      'NEVER make them feel guilty or shamed',
      'Lead with empathy — make rescheduling easy',
      'Track no-show count — 2+ → flag for human review',
    ],
    nodes: [
      { id: 't', type: 'trigger', label: 'No-Show Detected', x: 50, y: 0 },
      { id: 's1', type: 'sms', label: 'Check-in SMS', timing: '+30 min', x: 50, y: 80, preview: '"We had you scheduled today — everything okay? I can get you rescheduled quickly."' },
      { id: 'v1', type: 'voice', label: 'Empathy Call', timing: '+4 hours', x: 50, y: 160, preview: '"Things come up! We\'d love to still take care of you."' },
      { id: 's2', type: 'sms', label: 'Offer Spots', timing: '+1 day', x: 50, y: 240, preview: '"Here are a couple spots open: [time 1] or [time 2]. Just say GO!"' },
      { id: 'v2', type: 'voice', label: 'Urgency Call', timing: '+3 days', x: 50, y: 320, preview: 'Higher urgency — second call attempt' },
      { id: 's3', type: 'sms', label: 'Last Chance', timing: '+3 days', x: 50, y: 400, preview: '"Last chance to grab one of our open spots this week!"' },
      { id: 's4', type: 'sms', label: 'Circle Back', timing: '+7 days', x: 50, y: 480, preview: '"Is this still something you\'d like to move forward with?"' },
      { id: 'd1', type: 'decision', label: 'Rebooked?', x: 50, y: 560 },
      { id: 'o1', type: 'outcome', label: '→ C3 Reminders', x: 25, y: 640 },
      { id: 'o2', type: 'outcome', label: '→ C12A Warm', x: 75, y: 640 },
    ],
    edges: [
      { from: 't', to: 's1' }, { from: 's1', to: 'v1' }, { from: 'v1', to: 's2' },
      { from: 's2', to: 'v2' }, { from: 'v2', to: 's3' }, { from: 's3', to: 's4' },
      { from: 's4', to: 'd1' },
      { from: 'd1', to: 'o1', label: 'YES' }, { from: 'd1', to: 'o2', label: 'NO' },
    ],
    animationPath: ['t', 's1', 'v1', 's2', 'v2', 's3', 's4', 'd1', 'o1'],
  },
  // C5 — Reschedule Flow
  {
    code: 'C5', name: 'Reschedule Flow', subtitle: 'Effortless rebooking in 1-2 texts', group: 'campaign',
    trigger: 'Contact says "reschedule"',
    goal: 'Lock in new time, restart pre-appt sequence',
    icon: RefreshCw, color: '#06b6d4',
    aiNotes: [
      'Make rebooking effortless — 1-2 text exchanges max',
      'Increase reminder frequency for rescheduled appointments',
      'Add CRM note: "Rescheduled once — higher confirmation priority"',
    ],
    nodes: [
      { id: 't', type: 'trigger', label: '"Reschedule" Detected', x: 50, y: 0 },
      { id: 's1', type: 'sms', label: 'AI Rebooks', timing: 'Real-time', x: 50, y: 80, preview: 'AI handles rebooking — checks availability, confirms new time' },
      { id: 's2', type: 'sms', label: 'New Confirmation', timing: 'Immediately', x: 50, y: 160, preview: '"Got it! You\'re rebooked for [new date/time]. Reply CONFIRM!"' },
      { id: 'd1', type: 'decision', label: 'Confirmed?', x: 50, y: 250 },
      { id: 'o1', type: 'outcome', label: '→ C3 Reminders', x: 25, y: 330 },
      { id: 'o2', type: 'outcome', label: '→ C4 No-Show', x: 75, y: 330 },
    ],
    edges: [
      { from: 't', to: 's1' }, { from: 's1', to: 's2' }, { from: 's2', to: 'd1' },
      { from: 'd1', to: 'o1', label: 'YES' }, { from: 'd1', to: 'o2', label: 'NO' },
    ],
    animationPath: ['t', 's1', 's2', 'd1', 'o1'],
  },
  // C6 — Decision Nurture
  {
    code: 'C6', name: 'Decision Nurture', subtitle: "Decision nurture that doesn't feel like sales", group: 'campaign',
    trigger: '"Let me think about it"',
    goal: 'Stay present, add value, overcome hesitation',
    icon: Timer, color: '#8b5cf6',
    aiNotes: [
      'Never say "just following up" — always lead with value',
      'Reference the specific estimate they received',
      'If YES → Campaign 9 | If "not going with you" → Campaign 10',
    ],
    nodes: [
      { id: 't', type: 'trigger', label: '"Let Me Think..."', x: 50, y: 0 },
      { id: 's1', type: 'sms', label: 'No Rush SMS', timing: 'Day 0', x: 50, y: 70, preview: '"No rush at all! Take the time you need. Feel free to reply with any questions."' },
      { id: 's2', type: 'sms', label: 'Value Drop', timing: 'Day 2', x: 50, y: 140, preview: '"Wanted to share [relevant case study/before-after]"' },
      { id: 'v1', type: 'voice', label: 'Check-in Call', timing: 'Day 4', x: 50, y: 210, preview: '"Did you have a chance to look over the estimate?"' },
      { id: 's3', type: 'sms', label: 'Objection Softener', timing: 'Day 7', x: 50, y: 280, preview: '"People sometimes wonder about [concern]. Here\'s how we handle that..."' },
      { id: 'v2', type: 'voice', label: '2nd Check-in', timing: 'Day 10', x: 50, y: 350, preview: '"Is there anything that would make this an easy yes?"' },
      { id: 's4', type: 'sms', label: 'Schedule Nudge', timing: 'Day 14', x: 50, y: 420, preview: '"Our schedule is filling up for [next month]. Want to lock in your spot?"' },
      { id: 'v3', type: 'voice', label: 'Decision Call', timing: 'Day 21', x: 50, y: 490, preview: 'Final decision call' },
      { id: 's5', type: 'sms', label: 'Door Open', timing: 'Day 30', x: 50, y: 560, preview: '"Whenever you\'re ready, we\'re here. I\'ll check in again in about a month."' },
      { id: 'd1', type: 'decision', label: 'Decision?', x: 50, y: 640 },
      { id: 'o1', type: 'outcome', label: '→ C9 Won!', x: 20, y: 720 },
      { id: 'o2', type: 'outcome', label: '→ C10 Lost', x: 50, y: 720 },
      { id: 'o3', type: 'outcome', label: '→ C12A Warm', x: 80, y: 720 },
    ],
    edges: [
      { from: 't', to: 's1' }, { from: 's1', to: 's2' }, { from: 's2', to: 'v1' },
      { from: 'v1', to: 's3' }, { from: 's3', to: 'v2' }, { from: 'v2', to: 's4' },
      { from: 's4', to: 'v3' }, { from: 'v3', to: 's5' }, { from: 's5', to: 'd1' },
      { from: 'd1', to: 'o1', label: 'WON' }, { from: 'd1', to: 'o2', label: 'LOST' },
      { from: 'd1', to: 'o3', label: 'WAIT' },
    ],
    animationPath: ['t', 's1', 's2', 'v1', 's3', 'v2', 's4', 'v3', 's5', 'd1', 'o1'],
  },
  // C7 — Competitive Position
  {
    code: 'C7', name: 'Competitive Position', subtitle: 'Competitive positioning + social proof', group: 'campaign',
    trigger: '"Getting other quotes"',
    goal: 'Position as the obvious best choice',
    icon: Shield, color: '#ec4899',
    aiNotes: [
      'Never badmouth competitors — position positively',
      'Pull from knowledge base: "Top 3 differentiators vs. market"',
      'If competitor fails them → Campaign 10 has re-entry trigger',
    ],
    nodes: [
      { id: 't', type: 'trigger', label: '"Getting Quotes"', x: 50, y: 0 },
      { id: 's1', type: 'sms', label: 'Smart Response', timing: 'Real-time', x: 50, y: 70, preview: '"Absolutely, that\'s smart! A few things to look for when comparing..."' },
      { id: 's2', type: 'sms', label: 'Differentiator', timing: 'Day 1', x: 50, y: 140, preview: '"One thing often overlooked: [key differentiator]. That\'s where we stand out."' },
      { id: 's3', type: 'sms', label: 'Social Proof', timing: 'Day 3', x: 50, y: 210, preview: '"Here\'s what our clients say: [testimonials]"' },
      { id: 'v1', type: 'voice', label: 'Comparison Call', timing: 'Day 5', x: 50, y: 280, preview: '"How\'s the quote process going? Anything I can clarify?"' },
      { id: 's4', type: 'sms', label: 'Risk Reversal', timing: 'Day 7', x: 50, y: 350, preview: '"One thing we offer that most don\'t: [guarantee/policy]"' },
      { id: 'v2', type: 'voice', label: 'Decision Call', timing: 'Day 10', x: 50, y: 420, preview: '"Have you made a decision? We\'d love to earn your business."' },
      { id: 's5', type: 'sms', label: 'Last Shot', timing: 'Day 10', x: 50, y: 490, preview: '"If price is the main factor, let\'s talk — I may have options."' },
      { id: 'd1', type: 'decision', label: 'Result?', x: 50, y: 570 },
      { id: 'o1', type: 'outcome', label: '→ C9 Won!', x: 20, y: 650 },
      { id: 'o2', type: 'outcome', label: '→ C10 Lost', x: 50, y: 650 },
      { id: 'o3', type: 'outcome', label: '→ C12A Warm', x: 80, y: 650 },
    ],
    edges: [
      { from: 't', to: 's1' }, { from: 's1', to: 's2' }, { from: 's2', to: 's3' },
      { from: 's3', to: 'v1' }, { from: 'v1', to: 's4' }, { from: 's4', to: 'v2' },
      { from: 'v2', to: 's5' }, { from: 's5', to: 'd1' },
      { from: 'd1', to: 'o1', label: 'WON' }, { from: 'd1', to: 'o2', label: 'LOST' },
      { from: 'd1', to: 'o3', label: 'WAIT' },
    ],
    animationPath: ['t', 's1', 's2', 's3', 'v1', 's4', 'v2', 's5', 'd1', 'o1'],
  },
  // C8 — Post-Estimate Ghost
  {
    code: 'C8', name: 'Post-Estimate Ghost', subtitle: 'Re-engage before marking as lost', group: 'campaign',
    trigger: 'Ghosted after estimate',
    goal: 'Re-engage before marking as lost',
    icon: MessageSquareText, color: '#64748b',
    aiNotes: [
      'Light, easy tone — no pressure',
      'Share something useful mid-sequence',
      'Breakup message reopens the door gracefully',
    ],
    nodes: [
      { id: 't', type: 'trigger', label: 'Estimate Sent, Silent', x: 50, y: 0 },
      { id: 's1', type: 'sms', label: 'Check-in', timing: 'Day 3', x: 50, y: 80, preview: '"Just wanted to make sure you got the estimate okay?"' },
      { id: 'v1', type: 'voice', label: 'Quick Call', timing: 'Day 5', x: 50, y: 160, preview: 'Quick check-in call — light and easy' },
      { id: 's2', type: 'sms', label: 'Value Add', timing: 'Day 7', x: 50, y: 240, preview: 'Share something useful or relevant' },
      { id: 'v2', type: 'voice', label: 'Last Bug', timing: 'Day 10', x: 50, y: 320, preview: '"Is this still something you\'re interested in, or should I clear your spot?"' },
      { id: 's3', type: 'sms', label: 'Breakup SMS', timing: 'Day 14', x: 50, y: 400, preview: '"Going to stop following up. If you ever want to revisit, just reply!"' },
      { id: 'd1', type: 'decision', label: 'Re-engaged?', x: 50, y: 490 },
      { id: 'o1', type: 'outcome', label: '→ C6 Nurture', x: 25, y: 570 },
      { id: 'o2', type: 'outcome', label: '→ C12A Warm', x: 75, y: 570 },
    ],
    edges: [
      { from: 't', to: 's1' }, { from: 's1', to: 'v1' }, { from: 'v1', to: 's2' },
      { from: 's2', to: 'v2' }, { from: 'v2', to: 's3' }, { from: 's3', to: 'd1' },
      { from: 'd1', to: 'o1', label: 'YES' }, { from: 'd1', to: 'o2', label: 'NO' },
    ],
    animationPath: ['t', 's1', 'v1', 's2', 'v2', 's3', 'd1', 'o1'],
  },
  // C9 — Pre-Service Onboarding
  {
    code: 'C9', name: 'Pre-Service Onboard', subtitle: 'Get them excited, set expectations', group: 'campaign',
    trigger: 'Won / deposit received',
    goal: 'Get them excited, set expectations',
    icon: Star, color: '#f59e0b',
    aiNotes: [
      'Should feel like a warm handoff to the service team',
      'Include specific prep instructions for service type',
      'If they cancel → assess C4 or C6',
    ],
    nodes: [
      { id: 't', type: 'trigger', label: 'Won / Deposit', x: 50, y: 0 },
      { id: 's1', type: 'sms', label: 'Welcome!', timing: 'Immediately', x: 50, y: 80, preview: '"You\'re officially on the schedule! Here are the details: [service, date, time]"' },
      { id: 's2', type: 'sms', label: 'Prep Reminder', timing: '-3 days', x: 50, y: 160, preview: '"Your [service] is coming up! Here\'s how to prepare: [prep steps]"' },
      { id: 's3', type: 'sms', label: 'Eve Reminder', timing: '-1 day', x: 50, y: 240, preview: '"See you tomorrow! [Time, address/instructions]"' },
      { id: 's4', type: 'sms', label: 'Day-Of', timing: 'Day of', x: 50, y: 320, preview: '"Today\'s the day! We\'ll be there at [time]. Here\'s who to expect."' },
      { id: 'd1', type: 'decision', label: 'Service Done?', x: 50, y: 410 },
      { id: 'o1', type: 'outcome', label: '→ C11 Reviews', x: 25, y: 490 },
      { id: 'o2', type: 'outcome', label: '→ C4 Recovery', x: 75, y: 490 },
    ],
    edges: [
      { from: 't', to: 's1' }, { from: 's1', to: 's2' }, { from: 's2', to: 's3' },
      { from: 's3', to: 's4' }, { from: 's4', to: 'd1' },
      { from: 'd1', to: 'o1', label: 'YES' }, { from: 'd1', to: 'o2', label: 'NO' },
    ],
    animationPath: ['t', 's1', 's2', 's3', 's4', 'd1', 'o1'],
  },
  // C10 — Long Game (Lost)
  {
    code: 'C10', name: 'Long Game (Lost)', subtitle: 'Stay on radar for 18 months', group: 'campaign',
    trigger: 'Chose a competitor',
    goal: 'Stay on their radar — be there when competitor disappoints',
    icon: Heart, color: '#6366f1',
    aiNotes: [
      'NEVER be bitter or aggressive about losing',
      'Frame every touch as genuine helpfulness',
      'Watch for re-engagement signals → escalate to C6 or C7',
    ],
    nodes: [
      { id: 't', type: 'trigger', label: 'Lost to Competitor', x: 50, y: 0 },
      { id: 's1', type: 'sms', label: 'Graceful Exit', timing: 'Day 1', x: 50, y: 80, preview: '"No worries at all! Hope it goes great. We\'ll be here if you need us."' },
      { id: 's2', type: 'sms', label: 'Light Check-in', timing: 'Month 3', x: 50, y: 160, preview: '"Hope the [service] went well. If you ever need anything, we\'d love a shot."' },
      { id: 's3', type: 'sms', label: 'Value Touch', timing: 'Month 6', x: 50, y: 240, preview: '"[Seasonal tip or relevant info]. We\'re always here!"' },
      { id: 'v1', type: 'voice', label: 'Reconnect Call', timing: 'Month 9', x: 50, y: 320, preview: '"Just wanted to reconnect and see if there\'s anything we can help with."' },
      { id: 's4', type: 'sms', label: 'Anniversary', timing: 'Month 12', x: 50, y: 400, preview: 'Anniversary/seasonal touch' },
      { id: 's5', type: 'sms', label: 'Re-Offer', timing: 'Month 18', x: 50, y: 480, preview: '"Still working with [previous provider]? We\'d love to earn your business."' },
      { id: 'd1', type: 'decision', label: 'Re-engaged?', x: 50, y: 570 },
      { id: 'o1', type: 'outcome', label: '→ C6 Nurture', x: 25, y: 650 },
      { id: 'o2', type: 'outcome', label: '→ Archive', x: 75, y: 650 },
    ],
    edges: [
      { from: 't', to: 's1' }, { from: 's1', to: 's2' }, { from: 's2', to: 's3' },
      { from: 's3', to: 'v1' }, { from: 'v1', to: 's4' }, { from: 's4', to: 's5' },
      { from: 's5', to: 'd1' },
      { from: 'd1', to: 'o1', label: 'YES' }, { from: 'd1', to: 'o2', label: 'NO' },
    ],
    animationPath: ['t', 's1', 's2', 's3', 'v1', 's4', 's5', 'd1', 'o1'],
  },
  // C11 — Reviews & Referrals
  {
    code: 'C11', name: 'Reviews & Referrals', subtitle: 'Reviews, referrals, repeat business', group: 'campaign',
    trigger: 'Service completed',
    goal: 'Get the review, get the referral, lock in next service',
    icon: Star, color: '#22c55e',
    aiNotes: [
      'Satisfaction check is critical — catch problems before bad reviews',
      'If negative sentiment → immediate human escalation',
      'After campaign → enroll in C13 Retention',
    ],
    nodes: [
      { id: 't', type: 'trigger', label: 'Service Completed', x: 50, y: 0 },
      { id: 's1', type: 'sms', label: 'Satisfaction', timing: '+2 hours', x: 50, y: 80, preview: '"How are you feeling about the work? Anything we can follow up on?"' },
      { id: 'd1', type: 'decision', label: 'Happy?', x: 50, y: 160 },
      { id: 'o3', type: 'outcome', label: '⚠ Human Escalation', x: 20, y: 240 },
      { id: 's2', type: 'sms', label: 'Review Request', timing: '+24 hours', x: 70, y: 240, preview: '"Would you mind sharing a quick Google review? [link]"' },
      { id: 's3', type: 'sms', label: 'Referral Ask', timing: '+48 hours', x: 70, y: 320, preview: '"Know anyone who could use [service]? We take great care of referrals."' },
      { id: 's4', type: 'sms', label: 'Upsell Touch', timing: '+7 days', x: 70, y: 400, preview: '"Did you know we also handle [related service]?"' },
      { id: 'o1', type: 'outcome', label: '→ C13 Retention', x: 70, y: 480 },
    ],
    edges: [
      { from: 't', to: 's1' }, { from: 's1', to: 'd1' },
      { from: 'd1', to: 'o3', label: 'NO' }, { from: 'd1', to: 's2', label: 'YES' },
      { from: 's2', to: 's3' }, { from: 's3', to: 's4' }, { from: 's4', to: 'o1' },
    ],
    animationPath: ['t', 's1', 'd1', 's2', 's3', 's4', 'o1'],
  },
  // C12A — Warm Long Game
  {
    code: 'C12A', name: 'Warm Long Game', subtitle: 'Monthly touches that keep you first', group: 'campaign',
    trigger: 'Engaged but didn\'t convert',
    goal: 'Stay present — be there when they\'re ready',
    icon: Activity, color: '#f97316',
    aiNotes: [
      'Repeats every 6 months indefinitely',
      'If they engage at any point → back to C2',
      'If they explicitly opt out → remove from all',
    ],
    nodes: [
      { id: 't', type: 'trigger', label: 'Engaged, Not Converted', x: 50, y: 0 },
      { id: 's1', type: 'sms', label: 'Helpful Tip', timing: 'Month 1', x: 50, y: 80, preview: 'Helpful tip or resource relevant to their inquiry' },
      { id: 's2', type: 'sms', label: 'Seasonal Msg', timing: 'Month 2', x: 50, y: 160, preview: '"[Season] is a great time to take care of [service]!"' },
      { id: 'v1', type: 'voice', label: 'Light Check-in', timing: 'Month 3', x: 50, y: 240, preview: '"Just circling back to see if things have changed on your end!"' },
      { id: 's3', type: 'sms', label: 'Case Study', timing: 'Month 4', x: 50, y: 320, preview: '"We just finished a project similar to yours: [photo/result]"' },
      { id: 's4', type: 'sms', label: 'Direct Offer', timing: 'Month 5', x: 50, y: 400, preview: '"We\'re running a [promotion] this month. Interested?"' },
      { id: 'v2', type: 'voice', label: 'Re-Qualify Call', timing: 'Month 6', x: 50, y: 480, preview: 'Re-qualification call — fresh energy, no baggage' },
      { id: 'd1', type: 'decision', label: 'Engaged?', x: 50, y: 570 },
      { id: 'o1', type: 'outcome', label: '→ C2 Booking', x: 25, y: 650 },
      { id: 'o2', type: 'outcome', label: '↻ Repeat 6mo', x: 75, y: 650 },
    ],
    edges: [
      { from: 't', to: 's1' }, { from: 's1', to: 's2' }, { from: 's2', to: 'v1' },
      { from: 'v1', to: 's3' }, { from: 's3', to: 's4' }, { from: 's4', to: 'v2' },
      { from: 'v2', to: 'd1' },
      { from: 'd1', to: 'o1', label: 'YES' }, { from: 'd1', to: 'o2', label: 'NO' },
    ],
    animationPath: ['t', 's1', 's2', 'v1', 's3', 's4', 'v2', 'd1', 'o1'],
  },
  // C12B — Cold Long Game
  {
    code: 'C12B', name: 'Cold Long Game', subtitle: 'Super light touches, occasional long shots', group: 'campaign',
    trigger: 'Never responded at all',
    goal: 'Super light touches — the occasional long shot',
    icon: Activity, color: '#94a3b8',
    aiNotes: [
      'If they ever reply → move to C2',
      'After 18 months with no engagement → archive',
      'Lowest priority — easily interrupted by any response',
    ],
    nodes: [
      { id: 't', type: 'trigger', label: 'Never Responded', x: 50, y: 0 },
      { id: 's1', type: 'sms', label: 'Last Try', timing: 'Month 1', x: 50, y: 80, preview: '"Last one, I promise. If you ever need [service], we\'d love to help!"' },
      { id: 's2', type: 'sms', label: 'Seasonal Value', timing: 'Month 3', x: 50, y: 160, preview: '"[Seasonal tip] — just thought this might be useful!"' },
      { id: 's3', type: 'sms', label: 'Direct Ask', timing: 'Month 6', x: 50, y: 240, preview: '"Is [service need] still something on your radar?"' },
      { id: 's4', type: 'sms', label: 'Annual Check', timing: 'Month 12', x: 50, y: 320, preview: 'Annual check-in — one message, no follow-up' },
      { id: 'd1', type: 'decision', label: 'Any Reply?', x: 50, y: 410 },
      { id: 'o1', type: 'outcome', label: '→ C2 Booking', x: 25, y: 490 },
      { id: 'o2', type: 'outcome', label: 'Archive', x: 75, y: 490 },
    ],
    edges: [
      { from: 't', to: 's1' }, { from: 's1', to: 's2' }, { from: 's2', to: 's3' },
      { from: 's3', to: 's4' }, { from: 's4', to: 'd1' },
      { from: 'd1', to: 'o1', label: 'YES' }, { from: 'd1', to: 'o2', label: 'NO' },
    ],
    animationPath: ['t', 's1', 's2', 's3', 's4', 'd1', 'o1'],
  },
  // C13 — Lifetime Retention
  {
    code: 'C13', name: 'Lifetime Retention', subtitle: 'Keep them as customers forever', group: 'campaign',
    trigger: 'Post-service auto-enroll',
    goal: 'Keep them forever — referrals, repeat business',
    icon: Heart, color: '#a855f7',
    aiNotes: [
      'Repeats every 12 months',
      'Any time they need service again → C9',
      'Watch for seasonal signals to trigger timely offers',
    ],
    nodes: [
      { id: 't', type: 'trigger', label: 'Post-Service Enrolled', x: 50, y: 0 },
      { id: 's1', type: 'sms', label: 'Check-Up', timing: 'Month 1', x: 50, y: 80, preview: '"How\'s everything holding up since we were out?"' },
      { id: 's2', type: 'sms', label: 'Seasonal Tip', timing: 'Month 3', x: 50, y: 160, preview: 'Seasonal tip or maintenance reminder' },
      { id: 's3', type: 'sms', label: 'Tune-Up + Referral', timing: 'Month 6', x: 50, y: 240, preview: '"Everything been good? Know anyone who could use our help?"' },
      { id: 'v1', type: 'voice', label: 'Relationship Call', timing: 'Month 9', x: 50, y: 320, preview: 'Personal check-in — feel like a real relationship' },
      { id: 's4', type: 'sms', label: 'Anniversary!', timing: 'Month 12', x: 50, y: 400, preview: '"Can you believe it\'s been a year? Here\'s a thank-you: [offer]"' },
      { id: 'd1', type: 'decision', label: 'Needs Service?', x: 50, y: 490 },
      { id: 'o1', type: 'outcome', label: '→ C9 Onboard', x: 25, y: 570 },
      { id: 'o2', type: 'outcome', label: '↻ Repeat 12mo', x: 75, y: 570 },
    ],
    edges: [
      { from: 't', to: 's1' }, { from: 's1', to: 's2' }, { from: 's2', to: 's3' },
      { from: 's3', to: 'v1' }, { from: 'v1', to: 's4' }, { from: 's4', to: 'd1' },
      { from: 'd1', to: 'o1', label: 'YES' }, { from: 'd1', to: 'o2', label: 'NO' },
    ],
    animationPath: ['t', 's1', 's2', 's3', 'v1', 's4', 'd1', 'o1'],
  },
  // T1 — Inbound Lead Routing
  {
    code: 'T1', name: 'Inbound Lead Routing', subtitle: 'Instant triage and campaign routing', group: 'transition',
    trigger: 'New lead arrives (form/call/referral)',
    goal: 'Triage and route to correct campaign instantly',
    icon: PhoneIncoming, color: '#0ea5e9',
    aiNotes: [
      'AI triages source, intent, and urgency',
      'Sub-5-second routing to correct campaign',
      'All lead sources funnel through single intake',
    ],
    nodes: [
      { id: 't', type: 'trigger', label: 'New Lead Arrives', x: 50, y: 0 },
      { id: 'sys1', type: 'system', label: 'AI Triage', timing: 'Instant', x: 50, y: 80, preview: 'AI reads source, intent, urgency — classifies lead' },
      { id: 'd1', type: 'decision', label: 'Responds?', x: 50, y: 170 },
      { id: 'sys2', type: 'system', label: 'CRM Record', x: 25, y: 260, preview: 'Creates contact, logs source, sets initial stage' },
      { id: 'sys3', type: 'system', label: 'CRM Record', x: 75, y: 260, preview: 'Creates contact, logs source, sets initial stage' },
      { id: 'o1', type: 'outcome', label: '→ C2 Nurture', x: 25, y: 340 },
      { id: 'o2', type: 'outcome', label: '→ C1 Ghost', x: 75, y: 340 },
    ],
    edges: [
      { from: 't', to: 'sys1' }, { from: 'sys1', to: 'd1' },
      { from: 'd1', to: 'sys2', label: 'YES' }, { from: 'd1', to: 'sys3', label: 'NO' },
      { from: 'sys2', to: 'o1' }, { from: 'sys3', to: 'o2' },
    ],
    animationPath: ['t', 'sys1', 'd1', 'sys2', 'o1'],
  },
  // T2 — Live Conversation
  {
    code: 'T2', name: 'Live Conversation', subtitle: 'Real-time AI qualifying + booking', group: 'transition',
    trigger: 'Real-time AI engagement',
    goal: 'Qualify, book, handle objections in real-time',
    icon: Bot, color: '#8b5cf6',
    aiNotes: [
      'Pauses all sequence campaigns during live chat',
      'AI qualifies → books → or routes to correct campaign',
      'Conversation context persists across channels',
    ],
    nodes: [
      { id: 't', type: 'trigger', label: 'Live Chat Started', x: 50, y: 0 },
      { id: 'sys1', type: 'system', label: 'Pause Sequences', timing: 'Instant', x: 50, y: 80, preview: 'All automated sequences paused during live engagement' },
      { id: 's1', type: 'sms', label: 'AI Qualifies', timing: 'Real-time', x: 50, y: 160, preview: 'Ask questions, understand needs, assess fit' },
      { id: 'd1', type: 'decision', label: 'Books?', x: 50, y: 250 },
      { id: 'o1', type: 'outcome', label: '→ C3 Pre-Appt', x: 25, y: 330 },
      { id: 'o2', type: 'outcome', label: '→ C6 or C7', x: 75, y: 330 },
    ],
    edges: [
      { from: 't', to: 'sys1' }, { from: 'sys1', to: 's1' }, { from: 's1', to: 'd1' },
      { from: 'd1', to: 'o1', label: 'YES' }, { from: 'd1', to: 'o2', label: 'NO' },
    ],
    animationPath: ['t', 'sys1', 's1', 'd1', 'o1'],
  },
  // T3 — Negative Sentiment
  {
    code: 'T3', name: 'Negative Sentiment', subtitle: 'Immediate human escalation', group: 'transition',
    trigger: 'AI detects unhappy customer',
    goal: 'Immediate human escalation — never automate anger',
    icon: Bell, color: '#ef4444',
    aiNotes: [
      'NEVER let a dissatisfied customer sit in an automated sequence',
      'Human rep notified within 60 seconds',
      'AI summarizes issue for rep before handoff',
    ],
    nodes: [
      { id: 't', type: 'trigger', label: 'Negative Detected', x: 50, y: 0 },
      { id: 'sys1', type: 'system', label: 'Halt All Automations', timing: 'Instant', x: 50, y: 80, preview: 'Every campaign paused. AI takes over assessment.' },
      { id: 'sys2', type: 'system', label: 'AI Summarizes Issue', timing: '+10s', x: 50, y: 170, preview: 'AI writes context brief: complaint, history, sentiment score' },
      { id: 'sys3', type: 'system', label: 'Alert Human Rep', timing: '+30s', x: 50, y: 260, preview: 'SMS + dashboard alert to assigned rep with full context' },
      { id: 'd1', type: 'decision', label: 'Resolved?', x: 50, y: 350 },
      { id: 'o1', type: 'outcome', label: '→ C11 Reviews', x: 25, y: 430 },
      { id: 'o2', type: 'outcome', label: '↑ Escalation', x: 75, y: 430 },
    ],
    edges: [
      { from: 't', to: 'sys1' }, { from: 'sys1', to: 'sys2' },
      { from: 'sys2', to: 'sys3' }, { from: 'sys3', to: 'd1' },
      { from: 'd1', to: 'o1', label: 'YES' }, { from: 'd1', to: 'o2', label: 'NO' },
    ],
    animationPath: ['t', 'sys1', 'sys2', 'sys3', 'd1', 'o1'],
  },
  // T4 — Re-entry from Competitor
  {
    code: 'T4', name: 'Re-entry from Competitor', subtitle: 'Re-qualify returning lost leads', group: 'transition',
    trigger: 'Lost lead comes back',
    goal: 'Re-qualify and fast-track into active campaign',
    icon: RefreshCw, color: '#10b981',
    aiNotes: [
      'Treat like a warm lead, not a new lead',
      'Reference previous interaction history',
      'Fast-track qualification — skip intro steps',
    ],
    nodes: [
      { id: 't', type: 'trigger', label: 'Lost Lead Returns', x: 50, y: 0 },
      { id: 'sys1', type: 'system', label: 'Pull History', timing: 'Instant', x: 50, y: 80, preview: 'AI loads previous interactions, estimate, notes' },
      { id: 's1', type: 'sms', label: 'Welcome Back', timing: 'Real-time', x: 50, y: 170, preview: '"Great to hear from you again! Things changed with [previous provider]?"' },
      { id: 'd1', type: 'decision', label: 'Ready?', x: 50, y: 260 },
      { id: 'o1', type: 'outcome', label: '→ C9 Onboard', x: 25, y: 350 },
      { id: 'o2', type: 'outcome', label: '→ C6 Nurture', x: 75, y: 350 },
    ],
    edges: [
      { from: 't', to: 'sys1' }, { from: 'sys1', to: 's1' }, { from: 's1', to: 'd1' },
      { from: 'd1', to: 'o1', label: 'YES' }, { from: 'd1', to: 'o2', label: 'NO' },
    ],
    animationPath: ['t', 'sys1', 's1', 'd1', 'o1'],
  },
];
