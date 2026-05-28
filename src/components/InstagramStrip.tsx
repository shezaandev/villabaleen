import { motion } from 'motion/react';
import { Instagram } from 'lucide-react';
import { INSTAGRAM_POSTS } from '../data';

export default function InstagramStrip() {
  const posts = INSTAGRAM_POSTS;

  return (
    <section
      id="instagram"
      className="relative w-full py-16 bg-villa-black overflow-hidden border-b border-villa-sage/10 select-none"
    >
      <div className="absolute inset-0 noise-overlay pointer-events-none"></div>

      <div className="w-full text-center mb-10 px-6">
        <span className="text-villa-sage-light font-sans text-xs uppercase tracking-[0.25em] font-bold mb-2 block">
          FOLLOW ALONG
        </span>
        <a
          id="insta-strip-handle"
          href="https://www.instagram.com/villabaleenbyronbay"
          target="_blank"
          rel="noreferrer"
          referrerPolicy="no-referrer"
          className="inline-flex items-center gap-2 font-display text-2xl md:text-3xl font-light tracking-wide text-white hover:text-villa-terra transition-colors cursor-pointer"
        >
          <Instagram size={22} className="text-villa-terra" />
          @villabaleenbyronbay
        </a>
      </div>

      {/* Grid wrapper - edge-to-edge on mobile, scrollable */}
      <div
        id="insta-strip-grid"
        className="w-full flex overflow-x-auto gap-[4px] px-[4px] justify-start md:justify-center scrollbar-none"
      >
        {posts.map((post) => (
          <a
            key={post.id}
            id={`insta-post-${post.id}`}
            href="https://www.instagram.com/villabaleenbyronbay"
            target="_blank"
            rel="noreferrer"
            referrerPolicy="no-referrer"
            className="shrink-0 w-[240px] md:w-[280px] aspect-square relative group overflow-hidden block"
          >
            <img
              src={post.image}
              alt={post.caption}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-[600ms] group-hover:scale-105"
            />
            {/* Overlay mask */}
            <div className="absolute inset-0 bg-villa-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4 text-left">
              <div className="flex justify-end">
                <Instagram size={20} className="text-white bg-villa-terra p-1 rounded-full" />
              </div>
              <p className="font-sans text-[0.7rem] sm:text-xs text-white/95 leading-relaxed line-clamp-3 bg-villa-black/30 p-2.5 rounded backdrop-blur-sm">
                {post.caption}
              </p>
            </div>
          </a>
        ))}
      </div>

      {/* Caption footer */}
      <div className="w-full text-center mt-8 px-6">
        <p className="font-display italic text-villa-stone text-sm md:text-base">
          "Happy when my guests are happy" <span className="font-sans font-semibold text-xs not-italic tracking-widest text-villa-sage uppercase ml-2">— Jo, practicing artist & host</span>
        </p>
      </div>
    </section>
  );
}
