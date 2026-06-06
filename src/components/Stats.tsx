import React from 'react';
import { VideoBackground } from './VideoBackground';

export const Stats: React.FC = () => {
  return (
    <section className="relative py-32 bg-black overflow-hidden">
      <VideoBackground 
        src="https://stream.mux.com/NcU3HlHeF7CUL86azTTzpy3Tlb00d6iF3BmCdFslMJYM.m3u8"
        className="opacity-40"
        desaturated
      />

      <div className="relative z-10 max-w-7xl mx-auto px-8">
        <div className="liquid-glass rounded-3xl p-12 md:p-20 border border-white/5 animate-pulse-subtle">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-20 text-center">
            {[
              { value: "200+", label: "Sites launched" },
              { value: "98%", label: "Client satisfaction" },
              { value: "3.2x", label: "More conversions" },
              { value: "5 days", label: "Average delivery" }
            ].map((stat, i) => (
              <div key={i} className="space-y-4">
                <div className="text-5xl md:text-6xl lg:text-7xl font-heading italic text-white tracking-tight">
                  {stat.value}
                </div>
                <div className="text-white/40 font-body font-light text-sm uppercase tracking-widest pl-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
