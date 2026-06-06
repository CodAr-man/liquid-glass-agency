import React from 'react';
import { Zap, Palette, BarChart3, Shield } from 'lucide-react';

const features = [
  {
    icon: <Zap size={20} />,
    title: "Days, Not Months",
    description: "Concept to launch at a pace that redefines fast. Because waiting isn't a strategy."
  },
  {
    icon: <Palette size={20} />,
    title: "Obsessively Crafted",
    description: "Every detail considered. Every element refined. Design so precise, it feels inevitable."
  },
  {
    icon: <BarChart3 size={20} />,
    title: "Built to Convert",
    description: "Layouts informed by data. Decisions backed by performance. Results you can measure."
  },
  {
    icon: <Shield size={20} />,
    title: "Secure by Default",
    description: "Enterprise-grade protection comes standard. SSL, DDoS mitigation, compliance. All included."
  }
];

export const FeaturesGrid: React.FC = () => {
  return (
    <section className="bg-black py-32 px-8 lg:px-24">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-24">
          <div className="liquid-glass rounded-full px-4 py-1.5 text-xs font-medium text-white mb-6 inline-block">
            Why Us
          </div>
          <h2 className="text-5xl md:text-6xl font-heading italic text-white tracking-tight">
            The difference is everything.
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <div key={i} className="liquid-glass rounded-3xl p-8 hover:bg-white/[0.03] transition-colors group">
              <div className="liquid-glass-strong rounded-full w-12 h-12 flex items-center justify-center mb-8 border border-white/10 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h4 className="text-xl font-body font-medium text-white mb-4 italic">
                {feature.title}
              </h4>
              <p className="text-white/50 font-body font-light text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
