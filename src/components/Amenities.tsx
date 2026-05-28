import { motion } from 'motion/react';
import { Waves, Bath, Droplets, Palette, Flame, Sparkles, Bike, Coffee, Wifi, Star, Award, RefreshCw } from 'lucide-react';
import { AMENITIES } from '../data';

export default function Amenities() {
  const localAmenities = AMENITIES;

  // Helper matching string names to Lucide Icon components
  const renderIcon = (iconName: string) => {
    const props = { size: 30, className: "text-villa-terra group-hover:scale-110 transition-transform duration-300" };
    switch (iconName) {
      case 'Waves':
        return <Waves {...props} />;
      case 'Bath':
        return <Bath {...props} />;
      case 'Droplets':
        return <Droplets {...props} />;
      case 'Palette':
        return <Palette {...props} />;
      case 'Flame':
        return <Flame {...props} />;
      case 'Sparkles':
        return <Sparkles {...props} />;
      case 'Bike':
        return <Bike {...props} />;
      case 'Coffee':
        return <Coffee {...props} />;
      case 'Wifi':
        return <Wifi {...props} />;
      default:
        return <Sparkles {...props} />;
    }
  };

  const statPills = [
    { icon: <Star size={14} className="text-villa-gold" />, label: "5★ Airbnb & Google Average" },
    { icon: <Award size={14} className="text-villa-terra" />, label: "#1 Specialty Lodging, TripAdvisor" },
    { icon: <RefreshCw size={14} className="text-villa-sage" />, label: "Highly Retained Repeat Guest Rate" },
  ];

  return (
    <section
      id="spa"
      className="relative w-full py-20 md:py-32 bg-villa-cream overflow-hidden border-b border-villa-sage/10 animate-fade-in"
    >
      <div className="absolute inset-0 noise-overlay pointer-events-none"></div>

      <div className="max-w-[1320px] mx-auto px-6 md:px-12 text-center">
        {/* Header Block */}
        <div id="amenities-header" className="max-w-[800px] mx-auto mb-16 md:mb-24">
          <span className="text-villa-sage font-sans text-xs uppercase tracking-[0.25em] font-bold mb-3 block">
            THE EXPERIENCE
          </span>
          <h2 className="font-display font-light text-[2.2rem] sm:text-[3rem] md:text-[3.8rem] text-villa-black leading-tight mb-4">
            Every premium detail, considered.
          </h2>
          <p className="font-sans font-light text-villa-stone text-sm sm:text-base tracking-[0.02em]">
            From the calming salt-heated tiled pool to on-site deep-tissue Baelen massages — your care is absolute.
          </p>
        </div>

        {/* 3x3 Amenity Grid */}
        <div
          id="amenities-grid"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 justify-center max-w-[1100px] mx-auto mb-16 md:mb-20"
        >
          {localAmenities.map((item, idx) => (
            <motion.div
              key={item.id}
              id={`amenity-card-${item.id}`}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-5%' }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="group bg-white p-8 md:p-10 rounded-xl border border-villa-sage/10 flex flex-col items-center text-center shadow-[0_4px_20px_rgba(24,24,20,0.02)] hover:shadow-[0_12px_40px_rgba(24,24,20,0.06)] hover:-translate-y-1 transition-all duration-300"
            >
              {/* Icon Container */}
              <div className="mb-6 p-4 rounded-full bg-villa-cream/60 group-hover:bg-villa-cream/100 transition-colors duration-300">
                {renderIcon(item.iconName)}
              </div>

              {/* Title */}
              <h3 className="font-display text-[1.25rem] sm:text-[1.4rem] font-medium text-villa-black mb-3">
                {item.name}
              </h3>

              {/* Description */}
              <p className="font-sans text-stone-600 font-light text-xs sm:text-[0.88rem] leading-[1.6]">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Horizontal Stat Pills Banner */}
        <div
          id="stats-banner"
          className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 md:gap-8 max-w-[900px] mx-auto"
        >
          {statPills.map((pill, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="flex items-center gap-2.5 px-6 py-3 bg-villa-black text-white rounded-full font-sans text-[0.7rem] sm:text-xs font-bold uppercase tracking-[0.12em] shadow-md border border-white/5 whitespace-nowrap"
            >
              {pill.icon}
              <span>{pill.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
