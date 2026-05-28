import { motion } from 'motion/react';
import { PenTool } from 'lucide-react';
import { GUESTBOOK_NOTES } from '../data';

export default function GuestbookWall() {
  const notes = GUESTBOOK_NOTES;

  return (
    <section
      id="guestbook"
      className="relative w-full py-20 bg-villa-dark overflow-hidden text-white"
    >
      {/* Absolute Paper Texture / Noise Filter */}
      <div className="absolute inset-0 noise-overlay pointer-events-none z-10"></div>

      {/* Decorative Ink Splatter SVG placed behind the cards */}
      <div className="absolute top-1/2 left-1/2 -translate-x-[15%] -translate-y-1/2 opacity-[0.06] pointer-events-none z-0">
        <svg
          width="450"
          height="450"
          viewBox="0 0 100 100"
          className="fill-villa-sage"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M50,15 C45,35 25,40 20,50 C15,60 35,65 50,85 C65,65 85,60 80,50 C75,40 55,35 50,15 Z" />
          <circle cx="28" cy="24" r="3" />
          <circle cx="70" cy="30" r="4" />
          <circle cx="34" cy="72" r="2.5" />
          <circle cx="78" cy="78" r="3.5" />
        </svg>
      </div>

      <div className="max-w-[1320px] mx-auto px-6 md:px-12 relative z-10 text-center">
        {/* Header content */}
        <div id="guestbook-header" className="max-w-[800px] mx-auto mb-16 md:mb-20">
          <span className="text-villa-sage-light font-sans text-xs uppercase tracking-[0.25em] font-bold mb-3 block flex justify-center items-center gap-1.5">
            <PenTool size={13} className="text-villa-terra" />
            FROM THE GUESTBOOK
          </span>
          <h2 className="font-display italic font-light text-[2rem] sm:text-[2.5rem] md:text-[3.2rem] text-villa-linen leading-tight">
            "The best AirBnB. We will be back."
          </h2>
        </div>

        {/* Notebook Cards Grid */}
        <div
          id="guestbook-cards-grid"
          className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 lg:gap-10 max-w-[1150px] mx-auto"
        >
          {notes.map((note) => {
            // Pick rotation specifically based on note id
            let rotateClass = '';
            if (note.id === 'gb1') rotateClass = 'md:rotate-[-1.5deg] hover:md:rotate-[-0.5deg]';
            if (note.id === 'gb2') rotateClass = 'md:rotate-[0.5deg] hover:md:rotate-[1.5deg]';
            if (note.id === 'gb3') rotateClass = 'md:rotate-[-0.8deg] hover:md:rotate-[0.2deg]';

            return (
              <motion.div
                key={note.id}
                id={`guestbook-item-${note.id}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-10%' }}
                transition={{ duration: 0.8 }}
                className={`bg-white/95 text-villa-body p-8 sm:p-10 rounded-sm shadow-2xl relative select-none transform transition-transform duration-300 ease-out border-t-8 border-villa-sage/20 bg-[linear-gradient(to_bottom,transparent_97%,rgba(110,143,101,0.1)_100%)] bg-[size:100%_2.2rem] ${rotateClass}`}
              >
                {/* Simulated spiral notebook binding line */}
                <div className="absolute top-2 left-0 right-0 h-[1.5px] bg-red-400/25"></div>

                {/* Date stamp in handwriting font */}
                <span className="block font-hand text-right text-gray-400 text-sm tracking-widest leading-none mb-4 font-bold">
                  {note.date}
                </span>

                {/* Review Text in Caveat Handwriting font */}
                <p className="font-hand text-[1.4rem] sm:text-[1.55rem] text-villa-body/95 text-left leading-[1.65] font-medium tracking-wide mb-6 select-text">
                  “{note.text}”
                </p>

                {/* Author Signature */}
                <div className="text-right font-hand text-[1.2rem] text-villa-terra font-extrabold pb-1">
                  — {note.author}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
