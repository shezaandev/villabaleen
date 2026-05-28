import { motion } from 'motion/react';
import { Waves, Bath, Sparkles, Quote } from 'lucide-react';
import { IMAGES } from '../data';

export default function OutdoorSanctuary() {
  const sanctuaryPhotos = [
    { src: IMAGES.poolDusk, alt: 'Tiled pool glowing at golden hour', desc: 'Pool Golden Hour' },
    { src: IMAGES.bath, alt: 'Freestanding stone bath under palm fronds', desc: 'Outdoor Stone Bath' },
    { src: IMAGES.gardenPath, alt: 'Rain forest bamboo enclosed shower path', desc: 'Bamboo Rain Shower' },
    { src: IMAGES.firePit, alt: 'Undercover fire pit at twilight skies', desc: 'Fire Pit Gathering' },
  ];

  return (
    <section
      id="sanctuary"
      className="relative w-full py-20 md:py-32 bg-villa-black text-white overflow-hidden border-b border-villa-sage/10 select-none"
    >
      <div className="absolute inset-0 noise-overlay pointer-events-none"></div>

      {/* Atmospheric Quote Section */}
      <div className="max-w-[1320px] mx-auto px-6 md:px-12 text-center mb-16 md:mb-24 relative">
        <Quote size={50} className="text-villa-sage/20 mx-auto mb-6" />
        <motion.p
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="font-display italic font-light text-[1.4rem] sm:text-[2rem] md:text-[2.6rem] leading-relaxed text-villa-linen/95 max-w-[850px] mx-auto"
        >
          "Pure luxury. We were so wrapped up in the sheer comfort and tranquility of the gardens and pool that we ended up choosing to stay in rather than heading out."
        </motion.p>
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.7 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="block font-sans text-xs tracking-[0.2em] uppercase font-bold text-villa-stone mt-4"
        >
          — Susan H, Verified TripAdvisor Reviewer
        </motion.span>
      </div>

      {/* Atmospheric Scroll Strip */}
      <div id="sanctuary-gallery" className="w-full flex gap-4 overflow-x-auto px-6 md:px-12 pb-16 scrollbar-none scroll-smooth">
        {sanctuaryPhotos.map((photo, index) => (
          <div
            key={index}
            className="shrink-0 w-[240px] sm:w-[320px] md:w-[400px] aspect-[16/10] relative rounded-lg overflow-hidden group shadow-lg"
          >
            <img
              src={photo.src}
              alt={photo.alt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-all duration-[600ms] group-hover:scale-105 brightness-[0.85] group-hover:brightness-100"
            />
            {/* Overlay description text */}
            <div className="absolute bottom-4 left-4 bg-villa-black/55 backdrop-blur-md px-3 py-1.5 rounded-sm border border-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="font-sans text-[0.65rem] tracking-[0.12em] font-extrabold uppercase text-white">
                {photo.desc}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Feature Spotlights */}
      <div id="sanctuary-spotlights" className="max-w-[1320px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-12 mt-4 text-left">
        {/* Spotlight 1 */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-4"
        >
          <div className="flex items-center gap-3">
            <span className="p-2 bg-villa-dark rounded-md border border-white/5">
              <Waves size={18} className="text-villa-terra" />
            </span>
            <h3 className="font-display text-[1.4rem] font-light text-white">The Pool</h3>
          </div>
          <p className="font-sans text-[0.88rem] font-light text-villa-stone leading-relaxed">
            Beautiful fully tiled swimming pool contextually heated to 32°C.
            Drenched in tropical sun, refreshingly cooled during midsummer months,
            and comfortably heated to hot-spa warmth for winter.
          </p>
        </motion.div>

        {/* Spotlight 2 */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="space-y-4"
        >
          <div className="flex items-center gap-3">
            <span className="p-2 bg-villa-dark rounded-md border border-white/5">
              <Bath size={18} className="text-villa-terra" />
            </span>
            <h3 className="font-display text-[1.4rem] font-light text-white">The Bath</h3>
          </div>
          <p className="font-sans text-[0.88rem] font-light text-villa-stone leading-relaxed">
            Delight in an oversized, hand-carved, freestanding raw stone bath.
            Immersed inside a secure, private bamboo clearing surrounded by heliconias,
            bananas, and wild rose petals under tree canopies.
          </p>
        </motion.div>

        {/* Spotlight 3 */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-4"
        >
          <div className="flex items-center gap-3">
            <span className="p-2 bg-villa-dark rounded-md border border-white/5">
              <Sparkles size={18} className="text-villa-terra" />
            </span>
            <h3 className="font-display text-[1.4rem] font-light text-white">The Spa</h3>
          </div>
          <p className="font-sans text-[0.88rem] font-light text-villa-stone leading-relaxed">
            On-site, deep restorational massage treatments.
            Practiced deep within the garden foliage on professional tables,
            the soothing sound of bamboo and the breeze guides you into pure peace.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
