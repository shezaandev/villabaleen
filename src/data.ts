import { Property, Amenity, Testimonial, GuestbookNote, InstagramPost } from './types';

// Map generated assets cleanly
export const IMAGES = {
  hero: '/images/villa-exterior-hero.png',
  bath: '/images/outdoor-stone-bath.png',
  loft: '/images/villa-loft-interior.png',
  artWall: '/images/villa-art-soul.png',
  poolDusk: '/images/pool-at-dusk.png',
  poolDetail: '/images/pool-detail.png',
  gardenPath: '/images/garden-path.png',
  outdoorShower: '/images/outdoor-shower.png',
  firePit: '/images/fire-pit.png',
  creativityInfused: '/images/creativity-infused.png',
  byronClayAbstracts: '/images/byron-clay-abstracts.png',
};

export const PROPERTIES: Property[] = [
  {
    id: 'villa',
    name: 'The Villa',
    tagline: 'Balinese-inspired three-bedroom house',
    description: 'A three-bedroom Balinese house with a heated private pool, fire pit, outdoor stone bath, and original artworks on every wall. Space, warmth, and total immersion.',
    sleeps: 'Up to 7 guests',
    bedrooms: 3,
    bathrooms: 2.5,
    priceNight: 486,
    features: [
      'Private Pool (32°C winter)',
      'Fire Pit',
      'Outdoor Stone Bath',
      'Full Kitchen & Weber BBQ',
      'Alfresco Undercover Dining',
      'Complimentary Push Bikes',
    ],
    image: IMAGES.hero,
  },
  {
    id: 'loft',
    name: 'The Loft',
    tagline: 'For a single or couple experience',
    description: 'A beautifully designed loft—bedroom above, living below—with a private outdoor stone bath and wall-to-ceiling glass framing the tropical canopy. Intimacy elevated.',
    sleeps: 'Couples & Solo',
    bedrooms: 1,
    bathrooms: 1,
    priceNight: 350,
    features: [
      'Framed Tropical Views',
      'Downstairs Living Area',
      'Private Outdoor Stone Bath',
      'Excellent Air Conditioning',
      'Original Artworks by Jo',
      'Beautiful Bali styling',
    ],
    image: IMAGES.loft,
  },
];

export const AMENITIES: Amenity[] = [
  {
    id: 'pool',
    iconName: 'Waves',
    name: 'Heated Private Pool',
    description: 'Fully tiled, heated to 32°C through winter, and incredibly refreshing in summer.'
  },
  {
    id: 'bath',
    iconName: 'Bath',
    name: 'Outdoor Stone Bath',
    description: 'Freestanding stone bathtub immersed in the privacy of a lush tropical garden.'
  },
  {
    id: 'shower',
    iconName: 'Droplets',
    name: 'Rain Forest Shower',
    description: 'Open-air enclosure with bamboo screens and tropical shower settings.'
  },
  {
    id: 'art',
    iconName: 'Palette',
    name: 'Original Artworks',
    description: 'Beautiful expressionist portraits and nature-inspired canvases by host Jo-Anne.'
  },
  {
    id: 'fire',
    iconName: 'Flame',
    name: 'Fire Pit',
    description: 'Gather beneath the stars on warm Byron Bay nights around an elegant fire pit.'
  },
  {
    id: 'spa',
    iconName: 'Sparkles',
    name: 'In-House Spa',
    description: 'Professional Baelen Spa massage and healing treatments arranged directly'
  },
  {
    id: 'bikes',
    iconName: 'Bike',
    name: 'Complimentary Bikes',
    description: 'Quality push bikes to cycle into Byron town and local beaches in under 5 minutes.'
  },
  {
    id: 'kitchen',
    iconName: 'Coffee',
    name: 'European Kitchen',
    description: 'Equipped with Nespresso machines, premium dishwasher, Weber BBQ, and full appliances.'
  },
  {
    id: 'wifi',
    iconName: 'Wifi',
    name: 'Free Wi-Fi & Parking',
    description: 'Seamless wireless coverage and dedicated on-site secure parking included.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Wanderlustgirl',
    date: 'March 2020',
    rating: 5,
    text: 'Glass windows from bed looking into tropical trees, birds in morning, gorgeous interior detail.',
    source: 'TripAdvisor',
    avatarInitials: 'WG'
  },
  {
    id: 't2',
    name: 'Kat',
    date: 'February 2020',
    rating: 5,
    text: 'Marvellous space—booked again before leaving. Comfiest bed. Infinite thanks to Jo-Anne for her hospitality.',
    source: 'TripAdvisor',
    avatarInitials: 'K'
  },
  {
    id: 't3',
    name: 'James B',
    date: 'January 2020',
    rating: 5,
    text: 'The Loft is amazingly designed with great aircon and is an easy 10 minute walk into town.',
    source: 'TripAdvisor',
    avatarInitials: 'JB'
  },
  {
    id: 't4',
    name: 'Susan H',
    date: 'October 2019',
    rating: 5,
    text: 'So many premium features—indoor/outdoor balance, artwork, outdoor bath, BBQ, push bikes. Ended up staying in rather than going out!',
    source: 'TripAdvisor',
    avatarInitials: 'SH'
  },
  {
    id: 't5',
    name: 'Vivienne',
    date: 'October 2019',
    rating: 5,
    text: 'Most beautiful, restorative accommodation. Jo is enormously talented. Thank your lucky stars if you stay here.',
    source: 'TripAdvisor',
    avatarInitials: 'V'
  },
  {
    id: 't6',
    name: 'Cathy C',
    date: 'July 2019',
    rating: 5,
    text: 'Pure luxury. So wrapped up in comfort we did not want to leave. Worth every single penny.',
    source: 'TripAdvisor',
    avatarInitials: 'CC'
  }
];

export const GUESTBOOK_NOTES: GuestbookNote[] = [
  {
    id: 'gb1',
    date: '17/3/25',
    author: 'Therese & Bill (Melbourne)',
    text: 'Dear Jo — This is our 2nd visit here & hopefully not our last. You are a lovely host & we absolutely love the loft. You have such amazing taste.',
    rotation: 'rotate-[-1.5deg]'
  },
  {
    id: 'gb2',
    date: '6 Jul 2022',
    author: 'Bree & Razz ♡',
    text: 'We loved this beautiful little oasis for our honeymoon & hope to be back again one day soon. Thank you! PS — comfiest bed ever!!! and LOVE the big sofa bed.',
    rotation: 'rotate-[0.5deg]'
  },
  {
    id: 'gb3',
    date: '10/1/22',
    author: 'Lincoln & Miley ♡',
    text: 'The energy within your space has lit up our hearts. Our experience here has been magical. Thank you kindly for restoring us.',
    rotation: 'rotate-[-0.8deg]'
  }
];

export const INSTAGRAM_POSTS: InstagramPost[] = [
  {
    id: 'ig1',
    image: IMAGES.hero,
    caption: 'Lush tropical surrounds and dark charcoal wood exterior. Welcome to the sanctuary 🌿'
  },
  {
    id: 'ig2',
    image: IMAGES.bath,
    caption: 'Sunset bath time under the palms. Floating petals of local bougainvillea 🌸 #villabaleen'
  },
  {
    id: 'ig3',
    image: IMAGES.loft,
    caption: 'Light filters through high-exposed timber rafters. Natural linens and warm wood vibes.'
  },
  {
    id: 'ig4',
    image: IMAGES.artWall,
    caption: 'Jo-Anne’s bold expressionist portraits set the serene creative atmosphere in every room.'
  },
  {
    id: 'ig5',
    image: IMAGES.poolDetail,
    caption: 'Heated to 32°C year-round. Dive into your own piece of Balinese tranquility right in Byron Bay 🏊'
  },
  {
    id: 'ig6',
    image: IMAGES.poolDusk,
    caption: 'Warm dusk light reflecting on the stone decks. When night falls, the magic amplifies ✨'
  }
];
