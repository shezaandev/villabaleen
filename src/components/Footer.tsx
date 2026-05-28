import { Instagram, MapPin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollTo = (id: string) => {
    const targetElement = document.getElementById(id);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer
      id="footer-section"
      className="relative w-full bg-villa-black text-white pt-16 pb-8 border-t border-villa-sage select-none"
    >
      <div className="absolute inset-0 noise-overlay pointer-events-none"></div>

      <div className="max-w-[1320px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-8 pb-12 border-b border-white/5">
        
        {/* LOGO BLOCK (Column 1) */}
        <div id="footer-col-logo" className="space-y-4 text-left">
          <div className="flex flex-col items-start cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <span className="font-display font-light text-[1.15rem] tracking-[0.15em] text-white uppercase select-none">
              VILLA BALEEN
            </span>
            <div className="w-12 h-[1px] bg-villa-sage my-1"></div>
            <span className="font-sans text-[0.62rem] tracking-[0.25em] text-villa-stone uppercase font-bold">
              BYRON BAY
            </span>
          </div>
          <p className="font-sans text-xs text-villa-stone leading-relaxed max-w-[240px] flex items-start gap-1.5 pt-2">
            <MapPin size={12} className="text-villa-terra shrink-0 mt-0.5" />
            7 Wollumbin Street<br />
            Byron Bay NSW 2481<br />
            Australia
          </p>
        </div>

        {/* STAY LINKS (Column 2) */}
        <div id="footer-col-stay" className="text-left space-y-4">
          <h4 className="font-sans text-[0.7rem] uppercase tracking-[0.25em] font-extrabold text-villa-sage-light">
            Stay Options
          </h4>
          <ul className="space-y-2 font-sans text-xs">
            <li>
              <button
                onClick={() => handleScrollTo('villa-detail-anchor')}
                className="text-villa-stone hover:text-white transition-colors cursor-pointer"
              >
                The Villa
              </button>
            </li>
            <li>
              <button
                onClick={() => handleScrollTo('escapes')}
                className="text-villa-stone hover:text-white transition-colors cursor-pointer"
              >
                The Loft
              </button>
            </li>
            <li>
              <button
                onClick={() => handleScrollTo('spa')}
                className="text-villa-stone hover:text-white transition-colors cursor-pointer"
              >
                Baelen Spa On-Site
              </button>
            </li>
            <li>
              <button
                onClick={() => handleScrollTo('book')}
                className="text-villa-stone hover:text-white transition-colors cursor-pointer"
              >
                Retreat & Holiday Packages
              </button>
            </li>
          </ul>
        </div>

        {/* EXPLORE LINKS (Column 3) */}
        <div id="footer-col-explore" className="text-left space-y-4">
          <h4 className="font-sans text-[0.7rem] uppercase tracking-[0.25em] font-extrabold text-villa-sage-light">
            Explore Details
          </h4>
          <ul className="space-y-2 font-sans text-xs">
            <li>
              <button
                onClick={() => handleScrollTo('location')}
                className="text-villa-stone hover:text-white transition-colors cursor-pointer"
              >
                Our Location
              </button>
            </li>
            <li>
              <button
                onClick={() => handleScrollTo('spa')}
                className="text-villa-stone hover:text-white transition-colors cursor-pointer"
              >
                Acreage Amenities
              </button>
            </li>
            <li>
              <button
                onClick={() => handleScrollTo('artist-soul-anchor')}
                className="text-villa-stone hover:text-white transition-colors cursor-pointer"
              >
                The Art Collections
              </button>
            </li>
            <li>
              <button
                onClick={() => handleScrollTo('guestbook')}
                className="text-villa-stone hover:text-white transition-colors cursor-pointer"
              >
                The Guestbook Notes
              </button>
            </li>
          </ul>
        </div>

        {/* CONNECT LINKS (Column 4) */}
        <div id="footer-col-connect" className="text-left space-y-4">
          <h4 className="font-sans text-[0.7rem] uppercase tracking-[0.25em] font-extrabold text-villa-sage-light">
            Connections
          </h4>
          <ul className="space-y-2 font-sans text-xs">
            <li>
              <a
                href="https://www.instagram.com/villabaleenbyronbay"
                target="_blank"
                rel="noreferrer"
                referrerPolicy="no-referrer"
                className="text-villa-stone hover:text-white transition-colors"
              >
                Instagram Feed
              </a>
            </li>
            <li>
              <a
                href="https://www.airbnb.com"
                target="_blank"
                rel="noreferrer"
                referrerPolicy="no-referrer"
                className="text-villa-stone hover:text-white transition-colors animate-pulse"
              >
                Airbnb Property Registry
              </a>
            </li>
            <li>
              <a
                href="https://www.stayz.com.au"
                target="_blank"
                rel="noreferrer"
                referrerPolicy="no-referrer"
                className="text-villa-stone hover:text-white transition-colors"
              >
                Stayz Australia
              </a>
            </li>
            <li>
              <a
                href="mailto:joanne@villabaleen.com?subject=Direct%20Booking%20Inquiry"
                className="text-villa-stone hover:text-villa-terra transition-colors underline decoration-villa-terra underline-offset-4"
              >
                Email Designer Jo-Anne
              </a>
            </li>
          </ul>
        </div>

      </div>

      {/* Bottom Bar elements */}
      <div className="max-w-[1320px] mx-auto px-6 md:px-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-sans text-[0.68rem] text-villa-stone">
        
        {/* Core rights */}
        <div className="flex items-center gap-1.5 select-text">
          <span>&copy; 2025-{currentYear} Villa Baleen Byron Bay &bull; All Rights Reserved</span>
          {/* Trademark Brand Green Tree Frog (🐸) Decor from Brief */}
          <span
            className="cursor-pointer hover:scale-125 transition-transform"
            title="The iconic Villa Baleen green tree frog motif!"
          >
            🐸
          </span>
        </div>

        {/* Designer tag */}
        <div>
          <span>Designed with ♡ and practicing arts in Byron Bay</span>
        </div>

        {/* Instagram anchor on bottom right */}
        <div id="footer-bottom-instagram">
          <a
            href="https://www.instagram.com/villabaleenbyronbay"
            target="_blank"
            rel="noreferrer"
            referrerPolicy="no-referrer"
            className="flex items-center gap-1 text-villa-stone hover:text-white transition-colors hover:scale-103 transform duration-200 uppercase font-black tracking-widest text-[0.62rem]"
          >
            <Instagram size={12} className="text-villa-terra" />
            @villabaleenbyronbay
          </a>
        </div>

      </div>
    </footer>
  );
}
