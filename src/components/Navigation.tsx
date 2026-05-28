import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowRight, Instagram } from 'lucide-react';

interface NavigationProps {
  onBookClick: () => void;
}

export default function Navigation({ onBookClick }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'The Villa', href: '#villa' },
    { label: 'The Loft', href: '#loft' },
    { label: 'Spa & Details', href: '#spa' },
    { label: 'Stories', href: '#stories' },
    { label: 'Location', href: '#location' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav
        id="navbar-root"
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-out ${
          isScrolled
            ? 'bg-villa-black/90 backdrop-blur-md py-4 border-b border-villa-sage/10 shadow-lg'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-[1320px] mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo Block */}
          <a
            id="nav-logo"
            href="#"
            onClick={(e) => handleNavClick(e, '#')}
            className="flex flex-col items-center group cursor-pointer"
          >
            <span className="font-display font-light text-[1.1rem] tracking-[0.15em] text-white uppercase transition-colors duration-300 group-hover:text-villa-terra">
              VILLA BALEEN
            </span>
            <div className="w-8 h-[1px] bg-villa-sage my-1 transition-all duration-500 group-hover:w-16"></div>
            <span className="font-sans text-[0.6rem] tracking-[0.25em] text-villa-stone uppercase font-medium">
              BYRON BAY
            </span>
          </a>

          {/* Desktop Links */}
          <div id="desktop-links" className="hidden md:flex items-center gap-8">
            {menuItems.map((item) => (
              <a
                key={item.label}
                id={`nav-link-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="relative font-sans text-[0.78rem] tracking-[0.12em] font-medium text-white/85 uppercase py-1 hover:text-white transition-colors duration-300 group"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-full h-[1px] bg-villa-terra scale-x-0 origin-left transition-transform duration-300 ease-out group-hover:scale-x-100"></span>
              </a>
            ))}
          </div>

          {/* Book Now Button */}
          <div id="nav-cta-container" className="hidden md:flex items-center gap-4">
            <button
              id="nav-book-btn"
              onClick={onBookClick}
              className="chamfer-btn bg-villa-terra hover:bg-villa-terra-dark text-white font-sans text-[0.75rem] font-bold uppercase tracking-[0.12em] px-6 py-3 transition-colors duration-300 flex items-center gap-2 cursor-pointer shadow-md shadow-villa-black/20"
            >
              Book Now <ArrowRight size={13} className="text-white" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            id="mobile-menu-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-white/90 hover:text-white p-2 transition-colors focus:outline-none"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Fullscreen Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-fullscreen-overlay"
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 bg-villa-black z-40 flex flex-col justify-between px-8 py-24 select-none md:hidden"
          >
            {/* Background pattern */}
            <div className="absolute inset-0 noise-overlay pointer-events-none"></div>

            {/* Content links */}
            <div className="flex flex-col gap-6 mt-12">
              {menuItems.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.08 + 0.1 }}
                >
                  <a
                    id={`mobile-nav-link-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="font-display font-light text-screen text-4xl text-white/90 hover:text-villa-terra transition-colors"
                  >
                    {item.label}
                  </a>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: menuItems.length * 0.08 + 0.1 }}
                className="mt-4"
              >
                <button
                  id="mobile-nav-book-btn"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onBookClick();
                  }}
                  className="chamfer-btn bg-villa-terra hover:bg-villa-terra-dark text-white font-sans text-xs font-bold uppercase tracking-[0.12em] px-8 py-4 transition-colors flex items-center gap-3 cursor-pointer shadow-lg"
                >
                  Book Your Stay <ArrowRight size={14} />
                </button>
              </motion.div>
            </div>

            {/* Info footer */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="border-t border-villa-sage/20 pt-6 flex justify-between items-center"
            >
              <div className="flex flex-col">
                <span className="font-display tracking-[0.05em] text-white">Villa Baleen & Loft</span>
                <span className="font-sans text-[0.7rem] text-villa-stone tracking-wide">7 Wollumbin St, Byron Bay</span>
              </div>
              <a
                id="mobile-nav-instagram"
                href="https://www.instagram.com/villabaleenbyronbay"
                target="_blank"
                rel="noreferrer"
                referrerPolicy="no-referrer"
                className="flex items-center gap-2 text-villa-sage hover:text-white transition-colors py-2"
              >
                <Instagram size={18} />
                <span className="font-sans text-xs font-bold">@villabaleenbyronbay</span>
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
