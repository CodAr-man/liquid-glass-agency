import { VideoBackground } from './VideoBackground';
import { BlurText } from './BlurText';

export const CtaFooter: React.FC = () => {
  return (
    <footer className="relative bg-black pt-32 pb-12 overflow-hidden">
      <VideoBackground 
        src="https://stream.mux.com/8wrHPCX2dC3msyYU9ObwqNdm00u3ViXvOSHUMRYSEe5Q.m3u8"
        className="opacity-50"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-8 text-center flex flex-col items-center">
        <BlurText 
          text="Your next website starts here."
          className="text-6xl md:text-7xl lg:text-[7rem] font-heading italic text-white leading-[0.85] tracking-tight mb-8"
        />
        <p className="text-white/60 font-body font-light text-base md:text-lg mb-12 max-w-xl">
          Book a free strategy call. See what AI-powered design can do. 
          No commitment, no pressure. Just possibilities.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-6 mb-32">
          <button className="liquid-glass-strong rounded-full px-12 py-4 font-medium hover:scale-105 transition-transform duration-300">
            Book a Call
          </button>
          <button className="bg-white text-black rounded-full px-12 py-4 font-medium hover:bg-white/90 transition-colors">
            View Pricing
          </button>
        </div>

        {/* Footer Bar */}
        <div className="w-full pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-white/40 text-xs font-body font-light">
            &copy; 2026 Studio. All rights reserved.
          </div>
          <div className="flex gap-8">
            {["Privacy", "Terms", "Contact"].map((link) => (
              <a key={link} href="#" className="text-white/40 text-xs font-body font-light hover:text-white transition-colors">
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
