import { motion } from 'motion/react';
import { MapPin, Compass } from 'lucide-react';
import { IMAGES } from '../data';

export default function BrandStory() {
  return (
    <section
      id="brand-story"
      className="relative w-full py-20 md:py-32 bg-villa-linen overflow-hidden"
    >
      <div className="absolute inset-0 noise-overlay pointer-events-none"></div>

      <div className="max-w-[1320px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 items-center">
        {/* Left Column - Lyrical Text Content */}
        <motion.div
          id="story-left"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-15%' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="md:col-span-7 flex flex-col justify-center text-left"
        >
          <span className="text-villa-sage font-sans text-xs uppercase tracking-[0.25em] font-bold mb-4 flex items-center gap-1.5">
            <Compass size={13} className="text-villa-sage animate-spin-slow" />
            The Space
          </span>

          <h2 className="font-display font-light text-[2.2rem] sm:text-[3rem] md:text-[3.8rem] leading-[1.1] text-villa-black mb-6">
            Not just a stay.<br />
            <span className="font-sans italic font-light text-villa-terra font-display text-[2.2rem] sm:text-[2.8rem] md:text-[3.5rem]">
              A pure feeling.
            </span>
          </h2>

          <p className="font-sans font-light text-[1rem] md:text-[1.125rem] text-villa-body/90 leading-[1.8] mb-8">
            Villa Baleen is an architecturally designed artist's retreat in the heart of Byron Bay.
            Created by <span className="font-bold text-villa-black">Jo-Anne</span> — host, practicing artist, and property architect —
            the space is alive with her original custom paintings, calming Balinese water features, lush tropical gardens,
            and the kind of unhurried restorative calm that makes guests book their return visit before they even check out.
          </p>

          {/* Thin Sage Divider */}
          <div className="w-[40px] h-[1px] bg-villa-sage mb-6"></div>

          {/* Location details */}
          <div className="flex flex-col gap-1.5 text-left text-villa-stone font-sans text-xs sm:text-[0.85rem]">
            <span className="font-semibold text-villa-body flex items-center gap-1.5">
              <MapPin size={14} className="text-villa-terra" />
              7 Wollumbin Street · Byron Bay NSW 2481
            </span>
            <span>1.3km back from Byron beach town · Gourmet organic café at the end of the street</span>
          </div>
        </motion.div>

        {/* Right Column - Image Offset & Terracotta Box Shadow Offset */}
        <motion.div
          id="story-right"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-15%' }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="md:col-span-5 flex justify-center md:justify-end mt-4">
          <div className="relative w-full max-w-[360px] md:max-w-none aspect-[2/3]">
            {/* Embedded image */}
            <img
              id="story-right-img"
              src={IMAGES.gardenPath}
              alt="Lush tropical garden pathway of Villa Baleen"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover rounded-[10px] shadow-xl filter brightness-[0.98] contrast-[1.01]"
            />
            
            {/* Creative Terracotta Offset Panel underneath (using custom tailwind css vars) */}
            <div
              id="story-right-border-shadow"
              className="absolute inset-0 rounded-[10px] pointer-events-none -z-10 translate-x-4 translate-y-4 md:translate-x-6 md:translate-y-6 border-r-4 border-b-4 border-villa-terra"
              style={{
                boxShadow: '12px 12px 0 rgba(196, 137, 79, 0.15)',
              }}
            ></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
