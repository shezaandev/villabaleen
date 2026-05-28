import { motion } from 'motion/react';
import { ArrowRight, Users, Sparkles, ChevronRight } from 'lucide-react';
import { PROPERTIES } from '../data';

interface PropertyShowcaseProps {
  onSelectProperty: (propertyId: 'villa' | 'loft') => void;
}

export default function PropertyShowcase({ onSelectProperty }: PropertyShowcaseProps) {
  const handleScrollTo = (id: string) => {
    const targetElement = document.getElementById(id);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const localProperties = PROPERTIES;

  return (
    <section
      id="escapes"
      className="relative w-full py-20 md:py-32 bg-villa-black overflow-hidden border-b border-villa-sage/10"
    >
      <div className="absolute inset-0 noise-overlay pointer-events-none"></div>

      <div className="max-w-[1320px] mx-auto px-6 md:px-12">
        {/* Centered Header */}
        <div id="escapes-header" className="text-center max-w-[800px] mx-auto mb-16 md:mb-24">
          <span className="text-villa-sage-light font-sans text-xs uppercase tracking-[0.25em] font-semibold mb-3 block">
            CHOOSE YOUR ESCAPE
          </span>
          <h2 className="font-display font-light text-[2.5rem] sm:text-[3.2rem] md:text-[4rem] text-white leading-tight">
            Two Ways to Stay.<br />
            <span className="font-sans italic font-light text-villa-stone font-display text-[2.2rem] sm:text-[2.8rem] md:text-[3.5rem]">
              One Extraordinary Address.
            </span>
          </h2>
        </div>

        {/* Swipe Hint for Mobile Viewports */}
        <div className="md:hidden flex items-center justify-center gap-1.5 text-villa-stone text-xs tracking-wider uppercase mb-4 opacity-75">
          <span>Swipe to explore retreats</span>
          <ChevronRight size={14} className="animate-pulse" />
        </div>

        {/* Dual Side-by-Side Property Cards */}
        <div
          id="escapes-grid"
          className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-stretch"
        >
          {localProperties.map((prop, idx) => (
            <motion.div
              key={prop.id}
              id={`escape-card-${prop.id}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 0.8, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="group relative rounded-xl overflow-hidden aspect-[3/4] flex flex-col justify-end p-6 sm:p-8 lg:p-10 shadow-2xl border border-white/5 bg-villa-dark/50 cursor-pointer"
              onClick={() => {
                if (prop.id === 'villa') {
                  handleScrollTo('villa-detail-anchor');
                } else {
                  handleScrollTo('artist-soul-anchor');
                }
              }}
            >
              {/* Card Image */}
              <div className="absolute inset-0 z-0 overflow-hidden">
                <img
                  src={prop.image}
                  alt={prop.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-[800ms] ease-out group-hover:scale-[1.04]"
                />
                {/* Image Gradient Vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-villa-black via-villa-black/30 to-transparent opacity-95 group-hover:via-villa-black/45 transition-all duration-500"></div>
              </div>

              {/* Card Content (Pinned Bottom) */}
              <div className="relative z-10 w-full text-left">
                {/* Card Tagline / Guests */}
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-[0.68rem] tracking-[0.2em] font-semibold text-villa-sage-light uppercase bg-villa-black/55 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/5 flex items-center gap-1">
                    <Users size={11} className="text-villa-terra" />
                    {prop.id === 'villa' ? 'UP TO 7 GUESTS · FROM $486/NIGHT' : 'COUPLES & SOLO · ENQUIRE FOR RATES'}
                  </span>
                </div>

                {/* Card Property Title */}
                <h3 className="font-display font-light text-[2rem] sm:text-[2.6rem] md:text-[3rem] text-white leading-tight mb-3">
                  {prop.name}
                </h3>

                {/* Custom Body Copy */}
                <p className="font-sans text-white/85 font-light text-sm sm:text-[0.95rem] leading-relaxed mb-6 max-w-[440px]">
                  {prop.description}
                </p>

                {/* Feature Chips */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {prop.features.map((feature) => (
                    <span
                      key={feature}
                      className="text-[0.65rem] tracking-[0.05em] text-white/90 bg-white/10 backdrop-blur-md px-2.5 py-1 rounded-sm border border-white/10"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* CTA Action Link */}
                <div className="flex items-center justify-between border-t border-white/10 pt-4 mt-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectProperty(prop.id);
                    }}
                    className="flex items-center gap-2 text-white font-sans text-xs font-bold tracking-[0.15em] uppercase hover:text-villa-terra transition-colors cursor-pointer group/btn"
                  >
                    Quick Check & Book <ArrowRight size={14} className="text-villa-terra group-hover/btn:translate-x-1.5 transition-transform" />
                  </button>
                  <span className="text-[0.65rem] text-villa-stone tracking-widest uppercase flex items-center gap-1 font-semibold">
                    <Sparkles size={11} className="text-villa-gold" />
                    Jo-Anne designer
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
