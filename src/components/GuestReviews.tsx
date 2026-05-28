import { motion } from 'motion/react';
import { Star, MessageSquare } from 'lucide-react';
import { TESTIMONIALS } from '../data';

export default function GuestReviews() {
  const pullQuotes = [
    {
      text: "The energy within your space has lit up our hearts. Our experience here has been magical.",
      author: "Lincoln & Miley, Honeymoon Guestbook",
    },
    {
      text: "It's difficult to express how marvellous Jo-Anne's space is... we booked again before we even left.",
      author: "Kat, TripAdvisor",
    },
    {
      text: "One of the most beautiful, restorative accommodations I have had the pleasure of staying in.",
      author: "Vivienne, TripAdvisor",
    }
  ];

  const cards = TESTIMONIALS;

  return (
    <section
      id="stories"
      className="relative w-full py-20 md:py-32 bg-villa-black text-white overflow-hidden border-b border-villa-sage/10"
    >
      <div className="absolute inset-0 noise-overlay pointer-events-none"></div>

      <div className="max-w-[1320px] mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div id="stories-header" className="text-center max-w-[800px] mx-auto mb-16 md:mb-24">
          <span className="text-villa-sage-light font-sans text-xs uppercase tracking-[0.25em] font-bold mb-3 block">
            GUEST STORIES
          </span>
          <h2 className="font-display font-light text-[2.5rem] sm:text-[3.2rem] md:text-[4.2rem] text-white leading-tight">
            Words from those<br />
            <span className="font-sans italic font-light text-villa-stone font-display text-[2.2rem] sm:text-[2.8rem] md:text-[3.5rem]">
              who've stayed.
            </span>
          </h2>
        </div>

        {/* Tier 1 — Massive Pull Quotes separated by Diamond Rules */}
        <div id="pull-quotes-container" className="max-w-[850px] mx-auto space-y-12 md:space-y-16 mb-24 text-center">
          {pullQuotes.map((quote, idx) => (
            <motion.div
              key={idx}
              id={`pull-quote-${idx}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 0.8 }}
              className="space-y-4"
            >
              {/* Lyrical Quote */}
              <p className="font-display italic font-light text-[1.5rem] sm:text-[1.8rem] md:text-[2.2rem] text-villa-linen leading-relaxed">
                “{quote.text}”
              </p>
              {/* Citation */}
              <span className="block font-sans text-xs tracking-[0.15em] font-extrabold text-villa-sage uppercase">
                {quote.author}
              </span>

              {/* Separator rule with diamond (not on last one) */}
              {idx < pullQuotes.length - 1 && (
                <div className="flex items-center justify-center gap-4 pt-10">
                  <div className="w-1/3 h-[1px] bg-villa-sage/20"></div>
                  <span className="text-villa-sage/40 text-[0.6rem]">◆</span>
                  <div className="w-1/3 h-[1px] bg-villa-sage/20"></div>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Tier 2 — Verification Cards Slider / Roll */}
        <div id="hotel-ratings-sub" className="flex items-center gap-2 mb-8 border-b border-white/5 pb-4">
          <MessageSquare size={16} className="text-villa-terra" />
          <span className="font-sans text-xs tracking-wider uppercase font-bold text-villa-stone">
            TripAdvisor & Google Ratings Verification
          </span>
        </div>

        <div
          id="reviews-cards-container"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch scrollbar-none"
        >
          {cards.map((card, idx) => (
            <motion.div
              key={card.id}
              id={`review-card-${card.id}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-5%' }}
              transition={{ duration: 0.6, delay: idx * 0.05 }}
              className="bg-white text-villa-black p-8 rounded-xl flex flex-col justify-between text-left hover:shadow-[0_12px_40px_rgba(255,255,255,0.03)] hover:-translate-y-1 transition-all duration-300 border border-villa-sage/10 shadow-[0_4px_30px_rgba(0,0,0,0.08)]"
            >
              <div className="space-y-4">
                {/* Header Metadata */}
                <div className="flex justify-between items-center">
                  {/* Hearts / Stars */}
                  <div className="flex items-center gap-0.5">
                    {[...Array(card.rating)].map((_, i) => (
                      <Star key={i} size={13} className="fill-villa-gold text-villa-gold" />
                    ))}
                  </div>

                  {/* Channel Stamp */}
                  <span className="text-[0.6rem] tracking-[0.1em] font-black uppercase text-white bg-villa-black px-2 py-1 rounded-sm">
                    {card.source}
                  </span>
                </div>

                {/* Body Text */}
                <p className="font-sans font-light text-[0.88rem] sm:text-[0.95rem] text-zinc-700 leading-relaxed">
                  “{card.text}”
                </p>
              </div>

              {/* Guest Profile Footer */}
              <div className="flex items-center gap-3 pt-6 border-t border-zinc-100 mt-6">
                {/* Avatar Initials */}
                <div className="w-9 h-9 rounded-full bg-villa-cream text-villa-black border border-villa-sage/20 flex items-center justify-center font-sans text-xs font-bold shrink-0">
                  {card.avatarInitials}
                </div>
                {/* Credentials */}
                <div className="flex flex-col text-left">
                  <span className="font-sans font-bold text-xs text-villa-black leading-tight">
                    {card.name}
                  </span>
                  <span className="font-sans text-[0.7rem] text-villa-stone font-medium mt-0.5">
                    {card.date}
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
