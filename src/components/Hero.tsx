import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Play } from 'lucide-react';
import { BlurText } from './BlurText';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-[100px] overflow-hidden bg-black">
      {/* Background Video (MP4) */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 min-w-full min-h-full object-cover opacity-60 mix-blend-lighten"
        >
          <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260307_083826_e938b29f-a43a-41ec-a153-3d4730578ab8.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute bottom-0 left-0 right-0 h-[40vh] bg-gradient-to-t from-black via-black/80 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-5xl">
        {/* Badge */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="liquid-glass rounded-full p-1 pr-6 flex items-center gap-4 mb-8"
        >
          <span className="bg-white text-black rounded-full px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider">New</span>
          <span className="text-sm font-medium text-white/90">Introducing AI-powered web design.</span>
        </motion.div>

        {/* Heading */}
        <BlurText 
          text="The Website Your Brand Deserves" 
          className="text-6xl md:text-8xl lg:text-[7.5rem] font-heading italic text-white leading-[0.82] tracking-[-0.04em] mb-10"
          delay={200}
        />

        {/* Subtext */}
        <motion.p
          initial={{ filter: 'blur(12px)', opacity: 0, y: 20 }}
          animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="text-lg md:text-xl text-white/70 font-body font-light leading-relaxed max-w-2xl mb-12"
        >
          Stunning design. Blazing performance. Built by AI, refined by experts. 
          This is web design, <span className="text-white italic">wildly reimagined.</span>
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ filter: 'blur(12px)', opacity: 0, y: 20 }}
          animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.3 }}
          className="flex flex-col sm:flex-row items-center gap-8 mb-24"
        >
          <button className="liquid-glass-strong rounded-full px-12 py-5 flex items-center gap-3 group hover:scale-[1.03] transition-transform duration-500">
            <span className="font-medium text-lg text-white">Get Started</span>
            <ArrowUpRight size={22} className="text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>
          <button className="flex items-center gap-3 text-white/80 hover:text-white transition-colors group">
            <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors liquid-glass">
              <Play size={20} fill="white" className="ml-1" />
            </div>
            <span className="font-medium text-base">Watch the Film</span>
          </button>
        </motion.div>
      </div>

      {/* Partners Bar */}
      <div className="mt-auto w-full px-8 lg:px-16 pb-16 flex flex-col items-center gap-12 border-t border-white/5 pt-12">
        <div className="text-[11px] uppercase tracking-[0.3em] font-medium text-white/30">
          Trusted by the teams behind
        </div>
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-30 grayscale invert brightness-200">
          {["Stripe", "Vercel", "Linear", "Notion", "Figma"].map((partner) => (
            <span key={partner} className="text-3xl md:text-4xl font-heading italic text-white hover:opacity-100 transition-opacity cursor-default">
              {partner}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
