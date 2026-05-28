import { motion } from 'motion/react';
import { Palette, ArrowUpRight } from 'lucide-react';
import { IMAGES } from '../data';

export default function ArtAndSoul() {
  const artCollage = [
    {
      src: IMAGES.artWall,
      alt: 'Expressionist portrait paintings on dark feature walls',
      title: 'Expressionist Oils',
    },
    {
      src: IMAGES.creativityInfused,
      alt: 'Butterfly wall mural detail',
      title: 'Creativity Infused',
    },
    {
      src: IMAGES.byronClayAbstracts,
      alt: 'Vibrant abstract landscape artwork',
      title: 'Byron Clay Abstracts',
    },
    {
      src: IMAGES.bath,
      alt: 'Outdoor stone bath surrounded by tropical green palms',
      title: 'Tiled Sanctuaries',
    },
  ];

  return (
    <section
      id="artist-soul-anchor"
      className="relative w-full overflow-hidden flex flex-col md:flex-row min-h-[600px] border-b border-villa-sage/10"
    >
      <div className="absolute inset-0 noise-overlay pointer-events-none z-10"></div>

      {/* Left Column (Dark, 48% width) */}
      <div
        id="art-left-panel"
        className="w-full md:w-[48%] bg-villa-black p-8 md:p-12 lg:p-16 flex items-center justify-center relative"
      >
        {/* Decorative corner accents */}
        <div className="absolute top-8 left-8 w-4 h-4 border-t-2 border-l-2 border-villa-sage/20"></div>
        <div className="absolute bottom-8 right-8 w-4 h-4 border-b-2 border-r-2 border-villa-sage/20"></div>

        {/* 2x2 Masonry / Grid */}
        <motion.div
          id="art-grid"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.9 }}
          className="grid grid-cols-2 gap-4 w-full max-w-[500px]"
        >
          {artCollage.map((item, idx) => (
            <div
              key={idx}
              className={`group relative overflow-hidden rounded-[8px] bg-villa-dark shadow-lg aspect-square ${
                idx === 1 ? 'translate-y-4' : idx === 2 ? '-translate-y-4' : ''
              }`}
            >
              <img
                src={item.src}
                alt={item.alt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-[700ms] group-hover:scale-105 filter brightness-[0.92]"
              />
              <div className="absolute inset-0 bg-villa-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3 text-left">
                <span className="font-sans text-[0.65rem] sm:text-xs text-white/95 font-semibold tracking-widest uppercase">
                  {item.title}
                </span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Right Column (Linen, 52% width) */}
      <div
        id="art-right-panel"
        className="w-full md:w-[52%] bg-villa-cream p-8 md:p-16 lg:p-24 flex items-center text-left"
      >
        <motion.div
          id="art-text-wrapper"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[550px] space-y-6"
        >
          <span className="text-villa-sage font-sans text-xs uppercase tracking-[0.25em] font-bold flex items-center gap-1.5 mb-1">
            <Palette size={14} className="text-villa-terra" />
            THE ARTIST & DESIGNER
          </span>

          <h2 className="font-display font-light text-[2.2rem] sm:text-[3.2rem] text-villa-black leading-tight">
            Original Art lives in<br />
            <span className="font-sans italic font-light text-villa-terra font-display text-[1.8rem] sm:text-[2.6rem]">
              every single corner.
            </span>
          </h2>

          <p className="font-sans font-light text-sm sm:text-[1rem] text-villa-body/95 leading-[1.8]">
            Villa Baleen is the direct physical, creative vision of <span className="font-bold text-villa-black">Jo-Anne</span> —
            prominent artist, architect, and host. She has layered the properties with her original, expressive, large-format canvas paintings:
            bold expressionist portraits in rich earthy ochres and warming terracottas, paired with high-contrast abstract landscapes
            that breathe life onto the timber walls. The hand-painted butterfly mural, the custom Balinese-inspired water fixtures,
            the carefully hand-selected rattan and stone furnishings — every element of the estate reflects her artistic eye.
            Guests do not simply book a stay here; <span className="italic">they inhabit a living, pulsing piece of art.</span>
          </p>

          <div className="pt-2">
            <a
              id="jo-instagram-btn"
              href="https://www.instagram.com/villabaleenbyronbay"
              target="_blank"
              rel="noreferrer"
              referrerPolicy="no-referrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-villa-black hover:bg-villa-terra text-white hover:text-white font-sans text-xs font-bold uppercase tracking-[0.15em] rounded-full transition-all duration-300 transform hover:-translate-y-0.5 shadow-md cursor-pointer"
            >
              Follow Jo's Grid 📸 <ArrowUpRight size={14} className="text-villa-sage" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
