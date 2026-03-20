import React from 'react';
import { motion } from 'motion/react';
import { BrainCircuit } from 'lucide-react';
import { dataSources, toolOutputs, metrics, menuItems } from './neuralHubData';

const MobileFeatureList: React.FC = () => {
  return (
    <div className="flex flex-col gap-6">
      {/* Incoming data chips */}
      <div>
        <p className="text-gray-500 text-[10px] uppercase tracking-widest mb-2 text-center">
          Incoming Data
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          {dataSources.map((src) => {
            const Icon = src.icon;
            return (
              <div
                key={src.id}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs"
                style={{
                  backgroundColor: `${src.color}10`,
                  borderColor: `${src.color}25`,
                  color: src.color,
                }}
              >
                <Icon className="w-3 h-3" />
                {src.id}
              </div>
            );
          })}
        </div>
      </div>

      {/* Dashboard overview */}
      <div
        className="rounded-2xl border p-4"
        style={{
          backgroundColor: '#0c0c18',
          borderColor: 'rgba(255,255,255,0.08)',
        }}
      >
        {/* Sidebar items as horizontal chips */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {menuItems.slice(0, 4).map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={item.name}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-medium ${
                  i === 0 ? 'bg-white/10 text-white' : 'bg-white/5 text-white/50'
                }`}
              >
                <Icon className="w-3 h-3" />
                {item.name}
              </div>
            );
          })}
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-2 gap-2 mb-4">
          {metrics.slice(0, 4).map((metric, i) => (
            <motion.div
              key={i}
              className="rounded-xl p-3 border bg-white/[0.03]"
              style={{ borderColor: 'rgba(255,255,255,0.05)' }}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
            >
              <div className="text-white/40 text-[10px] mb-1">{metric.label}</div>
              <div className="flex items-end justify-between">
                <span className="text-white text-sm font-semibold">{metric.value}</span>
                <span
                  className={`text-[9px] font-medium px-1 py-0.5 rounded ${
                    metric.isUp
                      ? 'bg-emerald-500/10 text-emerald-400'
                      : 'bg-red-500/10 text-red-400'
                  }`}
                >
                  {metric.trend}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* AI brain */}
        <div className="flex flex-col items-center mt-4">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center mb-1"
            style={{
              background:
                'linear-gradient(#1a1a1a, #1a1a1a) padding-box, linear-gradient(to right, #e88c45, #fce1b6, #9bb0ff) border-box',
              border: '1.5px solid transparent',
              boxShadow: '0 0 20px rgba(232,140,69,0.2)',
            }}
          >
            <BrainCircuit className="w-4 h-4 text-orange-400" />
          </div>
          <span className="text-[8px] text-white/40 uppercase tracking-wider">
            0.3ms Cloud Process
          </span>
        </div>
      </div>

      {/* Tool list */}
      <div>
        <p className="text-gray-500 text-[10px] uppercase tracking-widest mb-2 text-center">
          Tools
        </p>
        <div className="grid grid-cols-3 gap-2">
          {toolOutputs.map((tool) => {
            const Icon = tool.icon;
            return (
              <div
                key={tool.id}
                className="flex flex-col items-center gap-1 p-2 rounded-xl border"
                style={{
                  backgroundColor: '#0a0a0f',
                  borderColor: `${tool.color}20`,
                }}
              >
                <Icon className="w-4 h-4" style={{ color: tool.color }} />
                <span className="text-[8px] font-medium text-center leading-tight text-gray-400">
                  {tool.id}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default MobileFeatureList;
