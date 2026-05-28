import { useRef } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, CheckCircle2, ArrowRight } from 'lucide-react';
import { IMAGES } from '../data';

interface VillaDeepDiveProps {
  onBookVilla: () => void;
}

export default function VillaDeepDive({ onBookVilla }: VillaDeepDiveProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const galleryImages = [
    { src: IMAGES.hero, alt: 'Villa exterior & pool architecture', caption: 'The Balinese exterior façade & tiled deck' },
    { src: IMAGES.bath, alt: 'Outdoor stone bath in jungle setting', caption: 'Freestanding local stone bath surrounded by palms' },
    { src: IMAGES.poolDusk, alt: 'Private heated pool details', caption: 'Heated to 32°C through warm and cold months' },
    { src: IMAGES.artWall, alt: 'Art feature walls in living spaces', caption: 'Jo-Anne’s signature expressionist oil portraits' },
    { src: IMAGES.gardenPath, alt: 'Tropical step stones', caption: 'Lush banana leaves, bamboo screens, and gravel paths' },
  ];

  const handleScroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const { scrollLeft, clientWidth } = scrollContainerRef.current;
      const scrollAmount = clientWidth * 0.75;
      scrollContainerRef.current.scrollTo({
        left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  const specs = [
    { label: 'Bedrooms', value: '3 spacious rooms (sleeps up to 7)' },
    { label: 'Bathrooms', value: 'Multiple (inc. luxury en-suites)' },
    { label: 'Heated Pool', value: 'Private, heated tiled pool (32°C average)' },
    { label: 'Outdoor Living', value: 'Freestanding stone bath, fire pit, alfresco lounge' },
    { label: 'Full Kitchen', value: 'Premium European appliances, Nespresso, Weber BBQ' },
    { label: 'Included Extras', value: 'Complimentary push-bikes, Baelen spa access, Free Wi-Fi' },
    { label: 'Check-In/Out', value: 'Check-in 2:00 PM · Check-out 12:00 PM' },
  ];

  return (
    <section
      id="villa-detail-anchor"
      className="relative w-full py-20 bg-villa-linen overflow-hidden"
    >
      <div className="absolute inset-0 noise-overlay pointer-events-none"></div>

      {/* Main Section Header */}
      <div className="max-w-[1320px] mx-auto px-6 md:px-12 mb-12">
        <span className="text-villa-sage font-sans text-xs uppercase tracking-[0.25em] font-bold mb-3 block">
          THE VILLA — DETAILS
        </span>
        <h2 className="font-display font-light text-[2.2rem] sm:text-[3rem] md:text-[3.8rem] text-villa-black leading-tight">
          A Closer Look Inside.
        </h2>
      </div>

      {/* Landscape Horizontal Scroll Gallery */}
      <div className="relative w-full mb-16 group/gallery">
        {/* Scroll Buttons */}
        <button
          id="gallery-scroll-left"
          onClick={() => handleScroll('left')}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-villa-black/85 hover:bg-villa-terra text-white p-3 rounded-full shadow-lg opacity-0 group-hover/gallery:opacity-100 transition-all duration-300 pointer-events-auto cursor-pointer"
          aria-label="Scroll left"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          id="gallery-scroll-right"
          onClick={() => handleScroll('right')}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-villa-black/85 hover:bg-villa-terra text-white p-3 rounded-full shadow-lg opacity-0 group-hover/gallery:opacity-100 transition-all duration-300 pointer-events-auto cursor-pointer"
          aria-label="Scroll right"
        >
          <ChevronRight size={20} />
        </button>

        {/* Outer Scroll Area */}
        <div
          id="gallery-scroll-container"
          ref={scrollContainerRef}
          className="w-full flex gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-none px-6 md:px-12 py-4"
          style={{ scrollbarWidth: 'none' }}
        >
          {galleryImages.map((image, idx) => (
            <div
              key={idx}
              className={`snap-start shrink-0 w-[290px] sm:w-[380px] md:w-[480px] rounded-lg overflow-hidden group/item relative shadow-md transition-transform duration-500`}
              style={{
                height: idx % 2 === 0 ? '420px' : '370px',
                marginTop: idx % 2 === 0 ? '0' : '25px',
              }}
            >
              <img
                src={image.src}
                alt={image.alt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 group-hover/item:scale-105"
              />
              {/* Floating photo caption */}
              <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-villa-black/90 to-transparent text-left">
                <p className="font-sans text-xs text-white/95 font-medium tracking-wide">
                  {image.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Two-Column Specification & Description Block */}
      <div className="max-w-[1320px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-4">
        {/* Specification Side */}
        <motion.div
          id="villa-specs"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-6 space-y-4 text-left bg-villa-cream/65 border border-villa-sage/10 p-6 md:p-8 rounded-xl"
        >
          <h3 className="font-sans font-semibold text-sm tracking-widest text-villa-black uppercase pb-3 border-b border-villa-sage/20">
            PROPERTY FEATURES & METRICS
          </h3>

          <div className="divide-y divide-villa-sage/10 font-sans">
            {specs.map((spec) => (
              <div key={spec.label} className="py-3.5 flex flex-col sm:flex-row sm:justify-between items-start sm:items-center gap-1.5 sm:gap-4 select-text">
                <span className="font-bold text-xs uppercase tracking-wider text-villa-sage text-nowrap">
                  {spec.label}:
                </span>
                <span className="text-sm text-villa-body/90 font-medium">
                  {spec.value}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Lyrical Description Side */}
        <motion.div
          id="villa-lyrical"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="lg:col-span-6 flex flex-col justify-start text-left items-start lg:pl-6"
        >
          <h3 className="font-display italic text-villa-stone text-[1.4rem] sm:text-[1.8rem] md:text-[2.2rem] leading-tight mb-6">
            "A sanctuary of quiet moments, warm stones, and open rafters where the light catches original oils on dark timber walls."
          </h3>

          <p className="font-sans text-[0.95rem] md:text-[1.05rem] text-villa-body/85 leading-[1.8] mb-8">
            The Villa at Baleen was crafted to foster an seamless blend of rich Balinese indoor-outdoor living.
            Constructed with high-exposed timber rafters, deep bamboo flooring, and wall-to-ceiling retractable glass doors.
            By night, light the private fire pit to gather under the Byron stars or steep in the giant raw stone bathtub
            hidden in the tropical palm gardens. Inside, every corridor is a personal art tour, showcasing the bold ochres
            and rich hand-painted oils of host Jo-Anne.
          </p>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 w-full pt-2">
            <button
              id="spec-book-villa-btn"
              onClick={onBookVilla}
              className="chamfer-btn bg-villa-terra hover:bg-villa-terra-dark text-white font-sans text-xs font-bold uppercase tracking-[0.15em] px-8 py-4.5 transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer shadow-lg w-full sm:w-auto text-center flex items-center justify-center gap-2"
            >
              Book The Villa <ArrowRight size={14} />
            </button>
            <div className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-villa-sage" />
              <span className="font-sans text-xs font-semibold text-villa-stone tracking-wide">
                100% Secure Instant Checkout Options
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
