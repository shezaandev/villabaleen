import { motion } from 'motion/react';
import { Map, Coffee, Umbrella, ShoppingBag, Plane, Compass } from 'lucide-react';

export default function LocationMap() {
  const transits = [
    { icon: <Umbrella size={16} className="text-villa-terra" />, text: "🏖️ Main Beach — 5 min drive" },
    { icon: <Coffee size={16} className="text-villa-sage" />, text: "☕ The General Café — end of the st." },
    { icon: <ShoppingBag size={16} className="text-villa-terra" />, text: "🛍️ Town Center — 15m walk / 5m bike" },
    { icon: <Plane size={16} className="text-villa-sage" />, text: "✈️ Ballina Airport — 40 min drive" },
  ];

  return (
    <section
      id="location"
      className="relative w-full py-20 md:py-32 bg-villa-linen overflow-hidden border-b border-villa-sage/10"
    >
      <div className="absolute inset-0 noise-overlay pointer-events-none"></div>

      <div className="max-w-[1320px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Column (Content & Distance Pills) */}
        <motion.div
          id="location-left"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-6 flex flex-col justify-center text-left"
        >
          <span className="text-villa-sage font-sans text-xs uppercase tracking-[0.25em] font-bold mb-4 flex items-center gap-1.5 animate-pulse">
            <Compass size={14} className="text-villa-sage" />
            Find Us
          </span>

          <h2 className="font-display font-light text-[2.2rem] sm:text-[3rem] md:text-[3.8rem] text-villa-black leading-tight mb-6">
            In the quiet heart<br />
            <span className="font-sans italic font-light text-villa-terra font-display text-[2rem] sm:text-[2.6rem]">
              of Byron Bay.
            </span>
          </h2>

          <p className="font-sans font-light text-sm sm:text-[1rem] text-villa-body/90 leading-[1.8] mb-8">
            Set on Wollumbin Street — a quiet, peaceful residential no-through road that guarantees total privacy,
            yet is perfectly positioned. A short, idyllic stroll, bicycle journey, or quick drive puts you at
            Byron’s world-famous sands, local organic coffee houses, independent designer boutiques, and restaurants.
          </p>

          {/* Distance Grid (2x2) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            {transits.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 px-4 py-3.5 bg-white border border-villa-sage/10 rounded-lg shadow-[0_2px_12px_rgba(24,24,20,0.01)]"
              >
                <span>{item.icon}</span>
                <span className="font-sans text-[0.82rem] font-bold text-villa-body">
                  {item.text}
                </span>
              </div>
            ))}
          </div>

          {/* Address Block */}
          <div className="border-l-2 border-villa-terra pl-4 text-left font-sans py-1">
            <h4 className="text-[0.7rem] uppercase tracking-[0.2em] font-extrabold text-villa-sage mb-1">
              THE PHYSICAL ADDRESS
            </h4>
            <p className="text-sm font-bold text-villa-black leading-relaxed select-text">
              7 Wollumbin Street<br />
              Byron Bay NSW 2481<br />
              Australia
            </p>
          </div>
        </motion.div>

        {/* Right Column (Standard iframe map styled via custom CSS filters) */}
        <motion.div
          id="location-right"
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="lg:col-span-6 w-full h-[350px] sm:h-[450px] relative mt-4 lg:mt-0"
        >
          {/* Map Frame Container */}
          <div className="w-full h-full rounded-xl overflow-hidden border-2 border-villa-sage/30 shadow-2xl relative">
            <iframe
              id="gmap-iframe"
              src="https://maps.google.com/maps?q=7%20Wollumbin%20Street,%20Byron%20Bay,%20NSW%202481,%20Australia&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{
                border: 0,
                filter: 'grayscale(92%) contrast(1.05) brightness(0.98)',
              }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer"
              title="Villa Baleen & Luxury Loft Location on Map"
            ></iframe>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
