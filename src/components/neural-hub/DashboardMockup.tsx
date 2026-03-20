import React from 'react';
import { Sparkles } from 'lucide-react';
import { menuItems, metrics, chartData } from './neuralHubData';

const DashboardMockup: React.FC = () => {
  return (
    <div className="absolute inset-0 flex flex-col">
      {/* Deep drop shadow beneath dashboard */}
      <div
        className="absolute -inset-4 rounded-[2.5rem] pointer-events-none"
        style={{
          boxShadow: '0 40px 80px -20px rgba(0,0,0,0.45), 0 20px 40px -10px rgba(0,0,0,0.3), 0 8px 16px rgba(0,0,0,0.15)',
        }}
      />

      {/* Outer Solar Flare Glow (Softened) */}
      <div
        className="absolute -inset-10 rounded-[3rem] blur-3xl opacity-35 pointer-events-none"
        style={{ background: 'linear-gradient(to right, #dc2626, #f97316, #eab308, #22c55e, #2563eb)' }}
      />
      {/* Medium Solar Flare Glow */}
      <div
        className="absolute -inset-3 rounded-[2rem] blur-xl opacity-45 pointer-events-none"
        style={{ background: 'linear-gradient(to right, #dc2626, #f97316, #eab308, #22c55e, #2563eb)' }}
      />
      {/* Inner Solar Flare Border */}
      <div
        className="absolute -inset-[1px] rounded-[1.6rem] opacity-75 pointer-events-none"
        style={{ background: 'linear-gradient(to right, #dc2626, #f97316, #eab308, #22c55e, #2563eb)' }}
      />

      {/* Main Dashboard */}
      <div
        className="absolute inset-0 rounded-3xl flex overflow-hidden"
        style={{
          backgroundColor: 'rgba(10,5,0,0.97)',
          backdropFilter: 'blur(48px)',
          boxShadow: '0 30px 60px -15px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.05) inset',
        }}
      >
        {/* Sidebar */}
        <div className="w-56 border-r border-white/10 bg-white/[0.02] p-4 flex flex-col gap-1 shrink-0">
          <div className="text-white/40 text-[10px] font-bold uppercase tracking-widest mb-3 px-3 mt-2">
            Menu
          </div>
          {menuItems.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={item.name}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                  i === 0
                    ? 'bg-white/10 text-white'
                    : 'text-white/60 hover:bg-white/5 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.name}
              </div>
            );
          })}
        </div>

        {/* Main Content */}
        <div className="flex-1 p-8 flex flex-col relative overflow-hidden">
          {/* Prompt Bar */}
          <div className="w-full bg-[#1a1a1a] border border-white/10 rounded-2xl py-3 px-4 flex items-center gap-3 mb-8 shadow-inner">
            <div className="w-6 h-6 rounded-full bg-orange-500/20 flex items-center justify-center shrink-0">
              <Sparkles className="w-3.5 h-3.5 text-orange-400" />
            </div>
            <span className="text-sm text-white/80">
              Generate{' '}
              <span className="text-orange-400">end-of-month performance report</span>{' '}
              for Sales and Service
            </span>
          </div>

          {/* GM Metrics Grid */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            {metrics.map((metric, i) => (
              <div
                key={i}
                className="bg-[#1a1a1a]/50 border border-white/5 rounded-2xl p-4 flex flex-col justify-between"
              >
                <div className="text-white/40 text-xs font-medium mb-2">{metric.label}</div>
                <div className="flex items-end justify-between">
                  <div className="text-2xl font-semibold text-white tracking-tight">
                    {metric.value}
                  </div>
                  <div
                    className={`text-xs font-medium px-1.5 py-0.5 rounded-md ${
                      metric.isUp
                        ? 'bg-emerald-500/10 text-emerald-400'
                        : 'bg-red-500/10 text-red-400'
                    }`}
                  >
                    {metric.trend}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Chart Area */}
          <div className="flex-1 bg-[#1a1a1a]/50 border border-white/5 rounded-2xl p-5 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <div className="text-white/80 text-sm font-medium">Revenue vs Target</div>
              <div className="flex items-center gap-3 text-xs">
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-orange-500" /> Actual
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-white/20" /> Target
                </div>
              </div>
            </div>
            <div className="flex-1 flex items-end gap-3">
              {chartData.map((data, i) => (
                <div key={i} className="flex-1 flex justify-center gap-1 h-full items-end group">
                  <div
                    className="w-full max-w-[12px] bg-orange-500 rounded-t-sm transition-all duration-500 group-hover:opacity-80"
                    style={{ height: `${data.actual}%` }}
                  />
                  <div
                    className="w-full max-w-[12px] bg-white/10 rounded-t-sm transition-all duration-500 group-hover:opacity-80"
                    style={{ height: `${data.target}%` }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardMockup;
