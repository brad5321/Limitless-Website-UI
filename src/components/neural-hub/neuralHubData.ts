import {
  Globe, Car, Laptop, Users, Database, Wrench, Megaphone, Calculator,
  LayoutDashboard, PenTool, BarChart3, Settings,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

/* ── Left-side data sources (3 icons) ── */

export interface DataSource {
  id: string;
  icon: LucideIcon;
  color: string;
}

export const dataSources: DataSource[] = [
  { id: 'web', icon: Globe, color: '#3B82F6' },
  { id: 'vehicles', icon: Car, color: '#EF4444' },
  { id: 'systems', icon: Laptop, color: '#10B981' },
];

/* ── Right-side output tools (5 icons) ── */

export interface ToolOutput {
  id: string;
  icon: LucideIcon;
  color: string;
}

export const toolOutputs: ToolOutput[] = [
  { id: 'crm', icon: Users, color: '#F97316' },
  { id: 'data', icon: Database, color: '#3B82F6' },
  { id: 'service', icon: Wrench, color: '#10B981' },
  { id: 'marketing', icon: Megaphone, color: '#8B5CF6' },
  { id: 'finance', icon: Calculator, color: '#EAB308' },
];

/* ── Sidebar menu items ── */

export interface MenuItem {
  name: string;
  icon: LucideIcon;
}

export const menuItems: MenuItem[] = [
  { name: 'Dashboard', icon: LayoutDashboard },
  { name: 'CRM & Leads', icon: Users },
  { name: 'Inventory', icon: Car },
  { name: 'Recon', icon: Wrench },
  { name: 'Service', icon: PenTool },
  { name: 'Marketing', icon: Megaphone },
  { name: 'Reports', icon: BarChart3 },
  { name: 'Settings', icon: Settings },
];

/* ── GM Dashboard metrics ── */

export interface Metric {
  label: string;
  value: string;
  trend: string;
  isUp: boolean;
}

export const metrics: Metric[] = [
  { label: 'Total Revenue', value: '$1.2M', trend: '+12.5%', isUp: true },
  { label: 'Units Sold', value: '142', trend: '+5.2%', isUp: true },
  { label: 'Gross Profit', value: '$284k', trend: '+8.1%', isUp: true },
  { label: 'Active Leads', value: '856', trend: '-2.4%', isUp: false },
  { label: 'Recon Avg Time', value: '3.2 Days', trend: '-15.0%', isUp: true },
  { label: 'Service ROs', value: '412', trend: '+10.3%', isUp: true },
];

/* ── Chart data ── */

export const chartData = [
  { actual: 40, target: 50 },
  { actual: 70, target: 65 },
  { actual: 45, target: 55 },
  { actual: 90, target: 80 },
  { actual: 65, target: 70 },
  { actual: 100, target: 90 },
  { actual: 80, target: 85 },
];

/* ── Fixed pixel positions (1200×600 container) ── */

export const LEFT_ICONS = [
  { x: 60, y: 180 },
  { x: 60, y: 300 },
  { x: 60, y: 420 },
];

export const RIGHT_ICONS = [
  { x: 1140, y: 160 },
  { x: 1140, y: 230 },
  { x: 1140, y: 300 },
  { x: 1140, y: 370 },
  { x: 1140, y: 440 },
];

export const LEFT_PLAY = [
  { x: 120, y: 180 },
  { x: 120, y: 300 },
  { x: 120, y: 420 },
];

export const RIGHT_PLAY = [
  { x: 1080, y: 160 },
  { x: 1080, y: 230 },
  { x: 1080, y: 300 },
  { x: 1080, y: 370 },
  { x: 1080, y: 440 },
];

export const LEFT_MERGE = { x: 200, y: 300 };
export const RIGHT_MERGE = { x: 1000, y: 300 };

export const DASHBOARD_BOUNDS = { left: 220, top: 80, width: 760, height: 440 };
export const BRAIN_POS = { x: 600, y: 520 };
