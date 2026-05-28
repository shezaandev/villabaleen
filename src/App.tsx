/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import BrandStory from './components/BrandStory';
import PropertyShowcase from './components/PropertyShowcase';
import VillaDeepDive from './components/VillaDeepDive';
import ArtAndSoul from './components/ArtAndSoul';
import Amenities from './components/Amenities';
import OutdoorSanctuary from './components/OutdoorSanctuary';
import LocationMap from './components/LocationMap';
import GuestReviews from './components/GuestReviews';
import GuestbookWall from './components/GuestbookWall';
import InstagramStrip from './components/InstagramStrip';
import BookingForm from './components/BookingForm';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

export default function App() {
  const [selectedProperty, setSelectedProperty] = useState<'villa' | 'loft'>('villa');
  const [isPageLoaded, setIsPageLoaded] = useState(false);

  // Set page load transition completion
  useEffect(() => {
    setIsPageLoaded(true);
  }, []);

  const handleScrollToBooking = (property?: 'villa' | 'loft') => {
    if (property) {
      setSelectedProperty(property);
    }
    const targetElement = document.getElementById('book');
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {!isPageLoaded && (
          <motion.div
            id="loading-shield"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 bg-villa-black z-[9999] flex flex-col items-center justify-center text-white"
          >
            <div className="flex flex-col items-center">
              <span className="font-display font-light text-[1.4rem] tracking-[0.25em] text-white uppercase animate-pulse">
                VILLA BALEEN
              </span>
              <div className="w-16 h-[1.5px] bg-villa-sage my-2"></div>
              <span className="font-sans text-[0.68rem] tracking-[0.3em] text-villa-stone uppercase font-bold">
                BYRON BAY
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div id="application-body-wrapper" className="min-h-screen bg-villa-linen relative select-none">
        
        {/* Full-bleed custom ambient static layout decorations */}
        <div className="absolute inset-0 noise-overlay pointer-events-none z-[45]"></div>

        {/* Global Navigation - Fixed Top */}
        <Navigation onBookClick={() => handleScrollToBooking()} />

        {/* Hero Area */}
        <Hero />

        {/* Brand Story block */}
        <BrandStory />

        {/* Properties choices slider & showcase cards */}
        <PropertyShowcase
          onSelectProperty={(propId) => handleScrollToBooking(propId)}
        />

        {/* Deep Dive into Villa Specifications */}
        <VillaDeepDive onBookVilla={() => handleScrollToBooking('villa')} />

        {/* Art and soul stories from artist Jo-Anne */}
        <ArtAndSoul />

        {/* Comprehensive Amenities Grids */}
        <Amenities />

        {/* Atmospheric outdoor spotlights */}
        <OutdoorSanctuary />

        {/* Embedded map desaturated details */}
        <LocationMap />

        {/* Handpicked verified client testimonials pullquotes */}
        <GuestReviews />

        {/* Photorealistic rotated handwritten Guestbook journals */}
        <GuestbookWall />

        {/* Social Instagram collage strip */}
        <InstagramStrip />

        {/* Interactivedirect pricing calculator enquiry form */}
        <BookingForm
          selectedProperty={selectedProperty}
          setSelectedProperty={setSelectedProperty}
        />

        {/* Elegant structural footer */}
        <Footer />

        {/* Floating WhatsApp Quick Enquiry Button */}
        <WhatsAppButton />

      </div>
    </>
  );
}
