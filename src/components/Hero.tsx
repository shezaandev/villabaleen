import { motion } from 'motion/react';
import { Compass, Sparkles } from 'lucide-react';
import { IMAGES } from '../data';

export default function Hero() {
  const handleScrollTo = (id: string) => {
    const targetElement = document.getElementById(id);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative w-full min-h-[100dvh] overflow-hidden bg-villa-black flex items-center lg:items-end justify-center py-20 lg:py-0"
    >
      {/* Background Image with slow Ken Burns effect on load */}
      <motion.div
        id="hero-img-container"
        initial={{ scale: 1.05 }}
        animate={{ scale: 1 }}
        transition={{ duration: 4, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 w-full h-full"
      >
        <img
          id="hero-bg-image"
          src={IMAGES.hero}
          alt="Villa Baleen Bali-style luxury tropical house"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center brightness-[0.55] lg:brightness-[0.65]"
        />
      </motion.div>

      {/* Layered Gradient Overlay */}
      <div
        id="hero-overlay"
        className="absolute inset-0 z-10"
        style={{
          background: 'linear-gradient(to bottom, rgba(24,24,21,0.3) 0%, rgba(24,24,21,0.1) 35%, rgba(24,24,21,0.6) 70%, rgba(24,24,21,0.95) 100%)',
        }}
      ></div>

      {/* Noise Overlay */}
      <div className="absolute inset-0 noise-overlay pointer-events-none z-10"></div>

      {/* Subtle Side Accents - Architectural blueprint rule lines */}
      <div className="absolute top-0 left-12 w-[1px] h-full bg-white/5 z-10 pointer-events-none hidden md:block"></div>
      <div className="absolute top-0 right-12 w-[1px] h-full bg-white/5 z-10 pointer-events-none hidden md:block"></div>

      {/* Left-side thin vertical sage line */}
      <div
        id="hero-vertical-line"
        className="hidden lg:block absolute bottom-[18vh] left-[8vw] w-[1px] bg-villa-sage/40 z-20"
        style={{ height: '35%' }}
      ></div>

      {/* Main Content Block (aligned as a two-column layout on desktop) */}
      <div
        id="hero-content-wrapper"
        className="relative z-20 max-w-[1320px] w-full mx-auto px-6 md:px-12 pb-[14vh] lg:pb-[20vh] pt-[10Dvh] lg:pl-[12vw] grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
      >
        {/* Left Column: Bold headings & action drivers */}
        <div id="hero-text-block" className="lg:col-span-7 text-left space-y-6">
          {/* Sage upper label */}
          <motion.p
            id="hero-label"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-villa-sage font-sans text-[0.7rem] uppercase tracking-[0.25em] font-semibold flex items-center gap-2"
          >
            <Compass size={12} className="text-villa-terra animate-spin-slow" />
            BYRON BAY, AUSTRALIA · EST. 2019
          </motion.p>

          {/* Dynamic 3-line Headline */}
          <motion.h1
            id="hero-headline"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-light text-[2.8rem] sm:text-[4.2rem] lg:text-[5.5rem] leading-[1.0] tracking-snug text-white"
          >
            Where Bali<br />
            Meets the<br />
            <span className="font-sans italic font-light text-villa-stone font-display">Soul of Byron.</span>
          </motion.h1>

          {/* Body Description */}
          <motion.p
            id="hero-description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="font-sans font-light text-base md:text-lg text-villa-stone max-w-md leading-relaxed"
          >
            Two architect-designed retreats filled with original art, a heated pool, and pure escape.
          </motion.p>

          {/* Dual CTAs side by side */}
          <motion.div
            id="hero-cta-buttons"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap gap-4 pt-4"
          >
            <button
              id="hero-btn-villa"
              onClick={() => handleScrollTo('villa-detail-anchor')}
              className="chamfer-btn bg-villa-terra hover:bg-villa-terra-dark text-white font-sans text-xs font-bold uppercase tracking-[0.15em] px-8 py-4 transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer shadow-lg shadow-black/25"
            >
              Explore The Villa
            </button>
            <button
              id="hero-btn-loft"
              onClick={() => handleScrollTo('escapes')}
              className="chamfer-btn border border-white/30 text-white hover:bg-white/5 font-sans text-xs font-bold uppercase tracking-[0.15em] px-8 py-4 transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
            >
              The Loft
            </button>
          </motion.div>
        </div>

        {/* Right Column: Visual Composition / Floating immersive widgets */}
        <div className="lg:col-span-5 relative w-full h-[360px] md:h-[400px] hidden md:block select-none overflow-visible">
          {/* Artist Element (Jo's Painting Hint) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, rotate: 0 }}
            animate={{ opacity: 1, scale: 1, rotate: 2 }}
            transition={{ duration: 1, delay: 1.3 }}
            className="absolute top-0 right-0 w-60 h-72 bg-villa-dark shadow-2xl p-2.5 border border-white/5 flex flex-col justify-between"
          >
            <div className="w-full h-44 bg-villa-black relative overflow-hidden group">
              <img
                src={IMAGES.artWall}
                alt="Original art by Jo-Anne on dark feature wall"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover filter brightness-[0.9] group-hover:scale-105 transition-transform duration-[700ms]"
              />
            </div>
            
            <div className="text-center pb-2">
              <span className="font-display italic text-white/75 text-sm block">
                "An inhabitable artwork"
              </span>
              <span className="text-[0.6rem] uppercase tracking-[0.2em] mt-2 block text-villa-terra font-semibold">
                By Jo-Anne
              </span>
            </div>
          </motion.div>

          {/* Guestbook Floating Note with frog! */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, rotate: 0 }}
            animate={{ opacity: 1, scale: 1, rotate: -2 }}
            transition={{ duration: 1, delay: 1.6 }}
            className="absolute -left-4 bottom-4 w-72 bg-white/95 p-6 shadow-2xl border border-black/5"
          >
            <span className="font-hand text-[#2a2925] text-lg md:text-xl leading-snug block">
              "The energy within your space has lit up our hearts. Our experience here has been magical. Thank you kindly for restoring us."
            </span>
            <span className="text-xs italic mt-3 block text-[#5a5955] text-right font-sans">
              — Lincoln & Miley ♡
            </span>
            
            {/* 🐸 Emoji sticker overlay */}
            <div
              className="absolute -top-4 -right-4 text-3xl cursor-pointer hover:scale-125 transition-transform"
              title="Complimentary frog motif!"
            >
              🐸
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Feature Rail */}
      <div className="absolute bottom-0 left-0 w-full h-24 lg:h-28 bg-[#181815] border-t border-white/5 z-20 flex items-center justify-between px-6 md:px-12">
        <div className="flex gap-8 md:gap-16 items-center">
          {/* Distance Info block */}
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-full border border-villa-sage flex items-center justify-center shrink-0">
              <div className="w-1.5 h-1.5 rounded-full bg-villa-sage"></div>
            </div>
            <div>
              <p className="text-[0.58rem] uppercase tracking-[0.2em] text-villa-stone font-bold">Distance</p>
              <p className="text-xs font-semibold text-white">15m walk to Town</p>
            </div>
          </div>

          {/* Rating Info block */}
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-full border border-villa-sage flex items-center justify-center shrink-0">
              <div className="w-1.5 h-1.5 rounded-full bg-villa-terra"></div>
            </div>
            <div>
              <p className="text-[0.58rem] uppercase tracking-[0.2em] text-villa-stone font-bold">Rating</p>
              <p className="text-xs font-semibold text-white">#1 Special Inn, Byron Bay</p>
            </div>
          </div>
        </div>

        {/* Dynamic pagination cue & action button */}
        <div className="flex gap-6 items-center text-villa-stone text-[0.6rem] sm:text-[0.65rem] tracking-[0.2em] uppercase">
          <span className="text-white font-medium">01/04</span>
          <div className="w-[60px] sm:w-[96px] h-[1px] bg-white/10 relative">
            <div className="absolute left-0 top-0 h-full w-1/4 bg-villa-terra"></div>
          </div>
          <button
            onClick={() => handleScrollTo('escapes')}
            className="text-villa-stone hover:text-white transition-colors cursor-pointer text-nowrap select-none font-bold"
          >
            Scroll To Discover &rarr;
          </button>
        </div>
      </div>
    </section>
  );
}

