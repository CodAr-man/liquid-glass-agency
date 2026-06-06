import { cn } from '../lib/utils';
import { BlurText } from './BlurText';

import feature1 from '../assets/feature-1.gif';
import feature2 from '../assets/feature-2.gif';

interface FeatureRowProps {
  title: string;
  body: string;
  buttonText: string;
  gifSrc: string;
  reversed?: boolean;
}

const FeatureRow: React.FC<FeatureRowProps> = ({ title, body, buttonText, gifSrc, reversed }) => {
  return (
    <div className={cn(
      "flex flex-col lg:flex-row items-center gap-12 lg:gap-24 py-16 lg:py-24",
      reversed && "lg:flex-row-reverse"
    )}>
      {/* Content */}
      <div className="flex-1 space-y-8">
        <BlurText 
          text={title}
          className="text-4xl md:text-5xl font-heading italic text-white leading-[1] tracking-tight mb-4"
        />
        <p className="text-white/60 font-body font-light text-base md:text-lg leading-relaxed">
          {body}
        </p>
        <button className="liquid-glass-strong rounded-full px-8 py-3 text-sm font-medium hover:scale-105 transition-transform duration-300">
          {buttonText}
        </button>
      </div>

      {/* Image/GIF */}
      <div className="flex-1 w-full lg:w-auto">
        <div className="liquid-glass rounded-3xl overflow-hidden aspect-[4/3] relative">
          <img 
            src={gifSrc} 
            alt={title} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-3xl pointer-events-none" />
        </div>
      </div>
    </div>
  );
};

export const FeaturesChess: React.FC = () => {
  return (
    <section className="bg-black py-32 px-8 lg:px-24">
      {/* Header */}
      <div className="text-center mb-24">
        <div className="liquid-glass rounded-full px-4 py-1.5 text-xs font-medium text-white mb-6 inline-block">
          Capabilities
        </div>
        <BlurText 
          text="Pro features. Zero complexity."
          className="text-5xl md:text-6xl font-heading italic text-white tracking-tight"
        />
      </div>

      <div className="max-w-7xl mx-auto space-y-12">
        <FeatureRow 
          title="Designed to convert. Built to perform."
          body="Every pixel is intentional. Our AI studies what works across thousands of top sites--then builds yours to outperform them all."
          buttonText="Learn more"
          gifSrc={feature1}
        />
        <FeatureRow 
          title="It gets smarter. Automatically."
          body="Your site evolves on its own. AI monitors every click, scroll, and conversion--then optimizes in real time. No manual updates. Ever."
          buttonText="See how it works"
          gifSrc={feature2}
          reversed
        />
      </div>
    </section>
  );
};
