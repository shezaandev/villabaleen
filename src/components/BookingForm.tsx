import React, { useState, useId } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Users, Coffee, Sparkles, Check, Send, ShieldAlert, Compass } from 'lucide-react';
import { IMAGES } from '../data';

interface BookingFormProps {
  selectedProperty: 'villa' | 'loft';
  setSelectedProperty: (type: 'villa' | 'loft') => void;
}

export default function BookingForm({ selectedProperty, setSelectedProperty }: BookingFormProps) {
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState('2');
  const [spaMassage, setSpaMassage] = useState(false);
  const [gourmetCatering, setGourmetCatering] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const checkInId = useId();
  const checkOutId = useId();
  const guestsId = useId();

  // Pricing Logic
  const villaRate = 486;
  const loftRate = 350;
  const rate = selectedProperty === 'villa' ? villaRate : loftRate;

  // Compute total nights
  const computeNights = () => {
    if (!checkIn || !checkOut) return 0;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays || 0;
  };

  const nights = computeNights();
  const accommodationTotal = rate * (nights || 1);
  const massageCost = spaMassage ? 180 : 0;
  const cateringCost = gourmetCatering ? 250 : 0;
  const grandTotal = accommodationTotal + massageCost + cateringCost;

  const handleCreateEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName || !guestEmail) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1200);
  };

  return (
    <section
      id="book"
      className="relative w-full py-24 md:py-36 flex items-center justify-center overflow-hidden"
    >
      {/* Dusk pool picture background */}
      <div className="absolute inset-0 z-0">
        <img
          src={IMAGES.poolDusk}
          alt="Luxury heated pool at dusk with glowing warm lights"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover brightness-[0.4]"
        />
        {/* Absolute shade vignetting */}
        <div className="absolute inset-0 bg-gradient-to-b from-villa-black/80 via-villa-black/50 to-villa-black/95"></div>
      </div>

      <div className="absolute inset-0 noise-overlay pointer-events-none z-10"></div>

      {/* Main Glass Container */}
      <div className="relative z-20 max-w-[1100px] w-full mx-auto px-6 md:px-12">
        <div className="text-center max-w-[700px] mx-auto mb-12">
          <span className="text-villa-sage-light font-sans text-xs uppercase tracking-[0.25em] font-semibold mb-3 block flex justify-center items-center gap-1.5 animate-pulse">
            <Compass size={14} className="text-villa-terra" />
            READY TO ESCAPE?
          </span>
          <h2 className="font-display font-light text-[2.5rem] sm:text-[3.2rem] text-white leading-tight mb-4">
            Come and find your calm.
          </h2>
          <p className="font-sans text-white/70 font-light text-sm sm:text-base leading-relaxed">
            Configure your dream Byron Bay holiday below. Get an instant, calculated direct-rate quotation,
            and submit an enquiry immediately to Jo-Anne.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Interactive Quick Booking & Details Cards */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            {/* The Villa details badge */}
            <button
              onClick={() => setSelectedProperty('villa')}
              className={`rounded-2xl p-6 transition-all duration-300 text-left border cursor-pointer hover:border-white/35 flex flex-col justify-between ${
                selectedProperty === 'villa'
                  ? 'bg-gradient-to-br from-villa-terra/90 to-villa-black/90 border-villa-terra text-white shadow-xl'
                  : 'bg-villa-black/75 backdrop-blur-md border-white/5 text-white/80'
              }`}
            >
              <div>
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-display text-[1.5rem] font-light text-white">The Villa</h3>
                  {selectedProperty === 'villa' && <Check size={16} className="text-white bg-villa-sage rounded-full p-0.5" />}
                </div>
                <p className="font-sans text-xs opacity-80 leading-normal mb-4">
                  Fully detached luxury three-bedroom house, heated pool, fire pit, and beautiful natural bath.
                </p>
              </div>
              <div className="flex justify-between items-end pt-2 border-t border-white/10 mt-auto">
                <span className="font-sans text-[0.68rem] tracking-wider uppercase font-bold text-villa-sage-light">
                  Up to 7 Guests · Private
                </span>
                <span className="font-display text-lg text-white font-medium">
                  ${villaRate} <span className="font-sans text-xs opacity-75">/ night</span>
                </span>
              </div>
            </button>

            {/* The Loft details badge */}
            <button
              onClick={() => setSelectedProperty('loft')}
              className={`rounded-2xl p-6 transition-all duration-300 text-left border cursor-pointer hover:border-white/35 flex flex-col justify-between ${
                selectedProperty === 'loft'
                  ? 'bg-gradient-to-br from-villa-sage/90 to-villa-black/90 border-villa-sage text-white shadow-xl'
                  : 'bg-villa-black/75 backdrop-blur-md border-white/5 text-white/80'
              }`}
            >
              <div>
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-display text-[1.5rem] font-light text-white">The Loft</h3>
                  {selectedProperty === 'loft' && <Check size={16} className="text-white bg-villa-terra rounded-full p-0.5" />}
                </div>
                <p className="font-sans text-xs opacity-80 leading-normal mb-4">
                  Romantic upper-floor master loft, downstairs forest living, outdoor garden bath, and full artworks.
                </p>
              </div>
              <div className="flex justify-between items-end pt-2 border-t border-white/10 mt-auto">
                <span className="font-sans text-[0.68rem] tracking-wider uppercase font-bold text-villa-sage-light">
                  Couples & Solo · Canopy Views
                </span>
                <span className="font-display text-lg text-white font-medium">
                  ${loftRate} <span className="font-sans text-xs opacity-75">/ night</span>
                </span>
              </div>
            </button>

            {/* In house Spa & Retreat packages details block */}
            <div className="bg-white/5 border border-white/10 backdrop-blur-lg p-6 rounded-2xl text-left">
              <span className="text-[0.65rem] tracking-[0.25em] font-extrabold text-villa-stone uppercase mb-2 block flex items-center gap-1.5">
                <Sparkles size={11} className="text-villa-gold" />
                ADDITIONAL CONCIERGE PACKAGES
              </span>
              <p className="font-sans text-xs text-white/85 leading-relaxed mb-1">
                We also arrange premium, private **Baleen Spa onsite massage treatments**, chef-curated **detox menus**,
                comprehensive **wellness retreat programs**, and secure group catering schedules.
              </p>
              <a
                href="mailto:joanne@villabaleen.com?subject=Retreat%20Packages%20Inquiry"
                className="font-sans text-[0.7rem] uppercase tracking-widest text-villa-terra hover:text-white transition-colors font-bold mt-2 inline-block cursor-pointer"
              >
                Inquire about custom packages &rarr;
              </a>
            </div>
          </div>

          {/* Right: Pricing Calculator and Submit Enquiry Box */}
          <div className="lg:col-span-7 bg-villa-black/75 border border-white/10 backdrop-blur-2xl rounded-2xl p-8 shadow-2xl flex flex-col justify-between text-left">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form
                  key="booking-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleCreateEnquiry}
                  className="space-y-6"
                >
                  <h3 className="font-display text-[1.4rem] font-light text-white border-b border-white/10 pb-3 flex items-center gap-2">
                    Direct Booking & Calculator —{' '}
                    <span className="text-villa-terra font-sans text-xs font-bold uppercase tracking-wider">
                      {selectedProperty === 'villa' ? 'Villa' : 'Loft'} Selected
                    </span>
                  </h3>

                  {/* Date fields row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label htmlFor={checkInId} className="block font-sans text-[0.7rem] font-bold uppercase tracking-wider text-villa-sage-light">
                        Check-in Date
                      </label>
                      <div className="relative">
                        <Calendar size={14} className="absolute left-3 top-3.5 text-villa-stone" />
                        <input
                          id={checkInId}
                          type="date"
                          value={checkIn}
                          min="2026-05-28"
                          onChange={(e) => setCheckIn(e.target.value)}
                          required
                          className="w-full bg-white/5 border border-white/10 rounded-lg py-3.5 pl-10 pr-4 font-sans text-sm text-white focus:outline-none focus:border-villa-terra transition-colors"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label htmlFor={checkOutId} className="block font-sans text-[0.7rem] font-bold uppercase tracking-wider text-villa-sage-light">
                        Check-out Date
                      </label>
                      <div className="relative">
                        <Calendar size={14} className="absolute left-3 top-3.5 text-villa-stone" />
                        <input
                          id={checkOutId}
                          type="date"
                          value={checkOut}
                          min={checkIn || '2026-05-28'}
                          onChange={(e) => setCheckOut(e.target.value)}
                          required
                          className="w-full bg-white/5 border border-white/10 rounded-lg py-3.5 pl-10 pr-4 font-sans text-sm text-white focus:outline-none focus:border-villa-terra transition-colors"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Guests block */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label htmlFor={guestsId} className="block font-sans text-[0.7rem] font-bold uppercase tracking-wider text-villa-sage-light">
                        Number of Guests
                      </label>
                      <div className="relative">
                        <Users size={14} className="absolute left-3 top-3.5 text-villa-stone" />
                        <select
                          id={guestsId}
                          value={guests}
                          onChange={(e) => setGuests(e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded-lg py-3.5 pl-10 pr-4 font-sans text-sm text-white focus:outline-none focus:border-villa-terra transition-colors appearance-none"
                        >
                          <option value="1" className="bg-villa-black">1 Guest</option>
                          <option value="2" className="bg-villa-black">2 Guests</option>
                          {selectedProperty === 'villa' && (
                            <>
                              <option value="4" className="bg-villa-black">4 Guests</option>
                              <option value="6" className="bg-villa-black">6 Guests</option>
                              <option value="7" className="bg-villa-black">7 Guests</option>
                            </>
                          )}
                        </select>
                      </div>
                    </div>

                    {/* Premium Addons Block */}
                    <div className="space-y-3 pt-2">
                      <span className="block font-sans text-[0.7rem] font-bold uppercase tracking-wider text-villa-sage-light">
                        Select In-house Addons
                      </span>
                      <div className="flex flex-col gap-2">
                        <label className="flex items-center gap-2.5 font-sans text-xs text-white/90 cursor-pointer select-none">
                          <input
                            type="checkbox"
                            checked={spaMassage}
                            onChange={() => setSpaMassage(!spaMassage)}
                            className="accent-villa-terra rounded border-white/10 focus:outline-none"
                          />
                          <span>Deep-Tissue Massage (+$180)</span>
                        </label>
                        <label className="flex items-center gap-2.5 font-sans text-xs text-white/90 cursor-pointer select-none">
                          <input
                            type="checkbox"
                            checked={gourmetCatering}
                            onChange={() => setGourmetCatering(!gourmetCatering)}
                            className="accent-villa-terra rounded border-white/10 focus:outline-none"
                          />
                          <span>Catering Arrival hamper (+$250)</span>
                        </label>
                      </div>
                    </div>
                  </div>

                  {/* Customer Information Column */}
                  <div className="space-y-4 pt-2 border-t border-white/10">
                    <h4 className="font-sans text-[0.75rem] font-extrabold uppercase tracking-widest text-villa-stone">
                      Your Details
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input
                        type="text"
                        placeholder="Your Name"
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        required
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 font-sans text-sm text-white focus:outline-none focus:border-villa-terra transition-colors"
                      />
                      <input
                        type="email"
                        placeholder="Your Email"
                        value={guestEmail}
                        onChange={(e) => setGuestEmail(e.target.value)}
                        required
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 font-sans text-sm text-white focus:outline-none focus:border-villa-terra transition-colors"
                      />
                    </div>
                    <input
                      type="tel"
                      placeholder="Contact Number (for Jo-Anne to call back)"
                      value={guestPhone}
                      onChange={(e) => setGuestPhone(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 font-sans text-sm text-white focus:outline-none focus:border-villa-terra transition-colors"
                    />
                  </div>

                  {/* Pricing dynamic estimate breakdown block */}
                  <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-white/5">
                    <div className="flex justify-between items-center text-xs text-white/70">
                      <span>Rate Estimation ({nights || 1} {nights === 1 || !nights ? 'night' : 'nights'}):</span>
                      <span className="font-medium font-sans text-white">${accommodationTotal}</span>
                    </div>
                    {(spaMassage || gourmetCatering) && (
                      <div className="flex justify-between items-center text-xs text-white/70">
                        <span>Addons Total:</span>
                        <span className="font-medium text-white">${massageCost + cateringCost}</span>
                      </div>
                    )}
                    <div className="flex justify-between items-center pt-2 border-t border-white/5 text-sm">
                      <span className="font-sans uppercase font-extrabold text-[0.72rem] tracking-wider text-villa-sage-light">
                        Estimated Grand Total:
                      </span>
                      <span className="font-display font-semibold text-lg text-villa-terra">
                        ${grandTotal}
                      </span>
                    </div>
                  </div>

                  {/* Call to action send button */}
                  <button
                    type="submit"
                    id="submit-enquiry-btn"
                    disabled={isSubmitting}
                    className="chamfer-btn bg-villa-terra hover:bg-villa-terra-dark text-white font-sans text-xs font-bold uppercase tracking-[0.15em] py-4 w-full flex items-center justify-center gap-2 transition-all transition-colors duration-300 transform hover:-translate-y-0.5 cursor-pointer shadow-lg disabled:opacity-55"
                  >
                    {isSubmitting ? (
                      <>Processing Direct Enquiry...</>
                    ) : (
                      <>
                        Request Booking Dates <Send size={12} />
                      </>
                    )}
                  </button>

                  <p className="font-mono text-[0.62rem] text-villa-stone text-center tracking-wider">
                    *Submitting queries sends a mock direct booking prospectus directly to the Jo-Anne portfolio workspace.
                  </p>
                </motion.form>
              ) : (
                <motion.div
                  key="booking-success"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-12 text-center space-y-6"
                >
                  <div className="w-16 h-16 bg-villa-sage text-white rounded-full flex items-center justify-center mx-auto shadow-lg shadow-villa-sage/20 animate-bounce">
                    <Check size={32} />
                  </div>
                  <h3 className="font-display font-light text-3xl text-white">
                    Thank you kindly, {guestName}.
                  </h3>
                  <p className="font-sans font-light text-sm text-white/80 leading-relaxed max-w-[480px] mx-auto">
                    Your luxury holiday inquiry for <span className="font-extrabold text-villa-terra">{selectedProperty === 'villa' ? 'The Villa' : 'The Loft'}</span> from <span className="font-semibold text-white">{checkIn}</span> to <span className="font-semibold text-white">{checkOut}</span> has been dispatched to Jo-Anne.
                  </p>
                  <div className="border-t border-white/5 pt-6 max-w-[360px] mx-auto font-sans text-xs text-villa-stone space-y-1">
                    <p>Estimated Direct Quote: <span className="font-bold text-white">${grandTotal}</span></p>
                    <p>Verification Code: VB-{Math.floor(Math.random() * 90000) + 10000}</p>
                    <p className="text-[0.68rem] text-villa-sage-light pt-2 font-bold flex items-center justify-center gap-1">
                      <Coffee size={12} /> Your complimentary crumpets are locked in!
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setCheckIn('');
                      setCheckOut('');
                      setSpaMassage(false);
                      setGourmetCatering(false);
                    }}
                    className="chamfer-btn border border-white/20 hover:bg-white/5 text-white font-sans text-xs font-bold uppercase tracking-widest px-8 py-3 transition-colors cursor-pointer"
                  >
                    Submit Another Enquiry
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
