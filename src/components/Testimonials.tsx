import React from 'react';

const testimonials = [
  {
    quote: "A complete rebuild in five days. The result outperformed everything we'd spent months building before.",
    name: "Sarah Chen",
    role: "CEO, Luminary"
  },
  {
    quote: "Conversions up 4x. That's not a typo. The design just works differently when it's built on real data.",
    name: "Marcus Webb",
    role: "Head of Growth, Arcline"
  },
  {
    quote: "They didn't just design our site. They defined our brand. World-class doesn't begin to cover it.",
    name: "Elena Voss",
    role: "Brand Director, Helix"
  }
];

export const Testimonials: React.FC = () => {
  return (
    <section className="bg-black py-32 px-8 lg:px-24">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-24">
          <div className="liquid-glass rounded-full px-4 py-1.5 text-xs font-medium text-white mb-6 inline-block">
            What They Say
          </div>
          <h2 className="text-5xl md:text-6xl font-heading italic text-white tracking-tight">
            Don't take our word for it.
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="liquid-glass rounded-3xl p-10 flex flex-col justify-between hover:bg-white/[0.02] transition-colors border border-white/5">
              <p className="text-white/80 font-body font-light text-lg italic leading-[1.6] mb-12">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="space-y-1">
                <div className="text-white font-body font-medium text-base">
                  {t.name}
                </div>
                <div className="text-white/40 font-body font-light text-xs uppercase tracking-widest">
                  {t.role}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
