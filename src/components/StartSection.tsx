import { VideoBackground } from './VideoBackground';
import { BlurText } from './BlurText';

export const StartSection: React.FC = () => {
  return (
    <section className="relative min-h-[700px] flex items-center justify-center py-32 overflow-hidden bg-black">
      <VideoBackground 
        src="https://stream.mux.com/9JXDljEVWYwWu01PUkAemafDugK89o01BR6zqJ3aS9u00A.m3u8" 
        className="opacity-40"
      />
      
      <div className="relative z-10 text-center px-6 max-w-3xl flex flex-col items-center">
        <div className="liquid-glass rounded-full px-4 py-1.5 text-xs font-medium text-white mb-8">
          How It Works
        </div>
        <BlurText 
          text="You dream it. We ship it."
          className="text-5xl md:text-6xl lg:text-7xl font-heading italic text-white leading-[0.9] tracking-tight mb-8"
        />
        <p className="text-white/60 font-body font-light text-base md:text-lg mb-12 max-w-xl">
          Share your vision. Our AI handles the rest&mdash;wireframes, design, code, launch. 
          All in days, not quarters.
        </p>
        <button className="liquid-glass-strong rounded-full px-10 py-4 font-medium hover:scale-105 transition-transform duration-300">
          Get Started
        </button>
      </div>
    </section>
  );
};
