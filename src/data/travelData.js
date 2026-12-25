export const WHATSAPP_BASE_URL = 'https://wa.me/917013392123';

export const WHATSAPP_ENQUIRY_MESSAGE = [
  'Hello Suvihar Global Tours!',
  '',
  "I'm interested in your travel packages. Please share more details about your destinations, available packages and pricing.",
  '',
  'Thank you!'
].join('\n');

export const WHATSAPP_URL = `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(
  WHATSAPP_ENQUIRY_MESSAGE
)}`;

export const UPCOMING_TRIP = {
  isConfirmed: true,
  badge: 'UPCOMING TRIP',
  destination: 'THAILAND',
  marqueeDestinations: ['THAILAND', 'BANGKOK', 'PATTAYA'],
  tripStartLabel: 'TRIPS START: 25 DECEMBER 2026',
  tagline: 'Your next journey starts with Suvihar Global Tours',
  bookingClosingDate: '2026-12-24',
  bookingClosingTime: '23:59:00+05:30',
  bookingClosingIso: '2026-12-24T23:59:00+05:30',
  timeZone: 'Asia/Kolkata',
  whatsappUrl: WHATSAPP_URL
};

export const SCHEDULED_TRIPS = [];

export const DESTINATIONS = [
  {
    id: 'bali',
    name: 'Bali',
    country: 'Indonesia',
    region: 'Southeast Asia',
    style: 'Island Escape',
    code: 'DPS',
    image: '/images/gallery/bali/img2.jpeg',
    badge: 'Bali',
    heading: 'Experience the Beauty of Bali',
    windowCaption: 'Experience the Beauty of Bali',
    tagline:
      'Wake up in Bali with no alarm, no emails, just beautiful rice fields and a delicious breakfast.',
    description:
      'Wake up in Bali with no alarm, no emails, just beautiful rice fields and a delicious breakfast. At Suvihar Global Tours, we take care of your hotels, transfers, and travel arrangements so you can relax, explore, and enjoy your Bali holiday without the hassle.',
    paragraphs: [
      'Wake up in Bali with no alarm, no emails, just beautiful rice fields and a delicious breakfast.',
      'At Suvihar Global Tours, we take care of your hotels, transfers, and travel arrangements so you can relax, explore, and enjoy your Bali holiday without the hassle.'
    ],
    perks: ['Hotels', 'Transfers', 'Travel Arrangements']
  },
  {
    id: 'dubai',
    name: 'Dubai',
    country: 'UAE',
    region: 'Middle East',
    style: 'City & Desert',
    code: 'DXB',
    image: '/images/gallery/dubai/img2.jpeg',
    badge: 'Dubai',
    heading: 'Make Your Dubai Holiday Special',
    windowCaption: 'Make Your Dubai Holiday Special',
    tagline:
      'Stunning city views, beautiful beaches, desert experiences and unforgettable attractions.',
    description:
      'Make your Dubai holiday special with stunning city views, beautiful beaches, desert experiences and unforgettable attractions. At Suvihar Global Tours, we take care of your accommodation, transfers and travel arrangements, so you can travel comfortably and enjoy every moment without worries.',
    paragraphs: [
      'Make your Dubai holiday special with stunning city views, beautiful beaches, desert experiences and unforgettable attractions.',
      'At Suvihar Global Tours, we take care of your accommodation, transfers and travel arrangements, so you can travel comfortably and enjoy every moment without worries.'
    ],
    perks: ['Accommodation', 'Transfers', 'Travel Arrangements']
  },
  {
    id: 'srilanka',
    name: 'Sri Lanka',
    country: 'Sri Lanka',
    region: 'South Asia',
    style: 'Scenic & Culture',
    code: 'CMB',
    image: '/images/gallery/srilanka/img1.jpeg',
    badge: 'Sri Lanka',
    heading: 'Discover the Beauty of Sri Lanka',
    windowCaption: 'Discover the Beauty of Sri Lanka',
    tagline:
      'Discover the beauty of Sri Lanka with its beautiful beaches, green tea gardens, scenic hills and rich culture.',
    description:
      'Discover the beauty of Sri Lanka with its beautiful beaches, green tea gardens, scenic hills and rich culture. At Suvihar Global Tours, we take care of your hotels, transfers and travel arrangements, so you can simply relax, explore and enjoy every moment of your Sri Lanka journey.',
    paragraphs: [
      'Discover the beauty of Sri Lanka with its beautiful beaches, green tea gardens, scenic hills and rich culture.',
      'At Suvihar Global Tours, we take care of your hotels, transfers and travel arrangements, so you can simply relax, explore and enjoy every moment of your Sri Lanka journey.'
    ],
    perks: ['Hotels', 'Transfers', 'Travel Arrangements']
  },
  {
    id: 'thailand',
    name: 'Thailand',
    country: 'Thailand',
    region: 'Southeast Asia',
    style: 'Beaches & City',
    code: 'BKK',
    image: '/images/gallery/thailand/img1.jpeg',
    badge: 'Thailand',
    heading: 'THAILAND – WHERE EVERY MOMENT FEELS EXTRAORDINARY',
    windowCaption: 'THAILAND – WHERE EVERY MOMENT FEELS EXTRAORDINARY',
    tagline:
      'Experience the vibrant beauty of Thailand, a destination filled with tropical beaches, crystal-clear waters, golden temples and lively city experiences.',
    description:
      'Experience the vibrant beauty of Thailand, a destination filled with tropical beaches, crystal-clear waters, golden temples and lively city experiences.',
    paragraphs: [
      'Experience the vibrant beauty of Thailand, a destination filled with tropical beaches, crystal-clear waters, golden temples and lively city experiences.'
    ],
    mustVisitHeading: 'Must-Visit Destinations:',
    mustVisitPlaces: ['Bangkok', 'Pattaya'],
    perks: ['Bangkok', 'Pattaya']
  },
  {
    id: 'vietnam',
    name: 'Vietnam',
    country: 'Vietnam',
    region: 'Southeast Asia',
    style: 'Nature & Culture',
    code: 'HAN',
    image: '/images/gallery/vietnam/img1.jpeg',
    badge: 'Vietnam',
    heading: 'Discover the Beauty of Vietnam',
    windowCaption: 'Discover the Beauty of Vietnam',
    tagline:
      'Discover the beauty of Vietnam with its stunning islands, green mountains, peaceful rice fields and vibrant local markets.',
    description:
      'Discover the beauty of Vietnam with its stunning islands, green mountains, peaceful rice fields and vibrant local markets. Experience its rich culture, beautiful landscapes and delicious food. At Suvihar Global Tours, we take care of your 4-star hotel accommodation, transfers and travel arrangements, so you can relax, explore and enjoy every moment of your Vietnam journey.',
    paragraphs: [
      'Discover the beauty of Vietnam with its stunning islands, green mountains, peaceful rice fields and vibrant local markets. Experience its rich culture, beautiful landscapes and delicious food.',
      'At Suvihar Global Tours, we take care of your 4-star hotel accommodation, transfers and travel arrangements, so you can relax, explore and enjoy every moment of your Vietnam journey.'
    ],
    perks: ['4-Star Hotel Accommodation', 'Transfers', 'Travel Arrangements']
  },
  {
    id: 'nepal',
    name: 'Nepal',
    country: 'Nepal',
    region: 'South Asia',
    style: 'Himalayan Heritage',
    code: 'KTM',
    image: '/images/gallery/nepal/img1.jpeg',
    badge: 'Nepal',
    heading: 'Discover Nepal – Where Nature Meets Culture',
    windowCaption: 'Discover Nepal – Where Nature Meets Culture',
    tagline:
      'Nepal is a destination where majestic Himalayan mountains, peaceful lakes, ancient temples and rich traditions come together.',
    description:
      'Nepal is a destination where majestic Himalayan mountains, peaceful lakes, ancient temples and rich traditions come together. Discover the charm of Nepal, a land of towering mountains, peaceful landscapes and timeless traditions.',
    paragraphs: [
      'Nepal is a destination where majestic Himalayan mountains, peaceful lakes, ancient temples and rich traditions come together.'
    ],
    secondaryHeading: 'NEPAL – EXPERIENCE THE MAGIC OF THE HIMALAYAS',
    secondaryDescription:
      'Discover the charm of Nepal, a land of towering mountains, peaceful landscapes and timeless traditions.',
    perks: ['Himalayan Landscapes', 'Ancient Temples', 'Timeless Traditions']
  }
];

export function buildPackageWhatsAppUrl(packageName, price) {
  const message = `Hello Suvihar Global Tours! I am interested in the Thailand ${packageName} priced at ${price}. Please share more details.`;
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}

export const TOUR_PACKAGES = [
  {
    id: 'thailand-classic',
    destination: 'Thailand',
    style: 'Beaches & City',
    name: 'Classic Package',
    title: 'Classic Package',
    priceDisplay: '₹15,999',
    hotelCategory: '3-Star Hotel',
    duration: '5 Days',
    image: '/images/gallery/thailand/img1.jpeg',
    whatsappUrl: buildPackageWhatsAppUrl('Classic Package', '₹15,999'),
    itinerary: [
      {
        day: 'Day 1',
        activities: [
          'Airport pickup to hotel',
          'Afternoon lunch',
          'Evening Alcazar Show',
          'Night dinner'
        ]
      },
      {
        day: 'Day 2',
        activities: ['Coral Island with lunch', 'Evening dinner']
      },
      {
        day: 'Day 3',
        activities: ['Floating Market', 'Tiger Park', 'Lunch and dinner']
      },
      {
        day: 'Day 4',
        activities: [
          'Hotel checkout',
          'Travel to Bangkok',
          'Golden Buddha Temple',
          'City tour',
          'Lunch and dinner',
          'Own shopping'
        ]
      },
      {
        day: 'Day 5',
        activities: ['Breakfast', 'Hotel checkout', 'Airport drop']
      }
    ]
  },
  {
    id: 'thailand-signature',
    destination: 'Thailand',
    style: 'Beaches & City',
    name: 'Signature Package',
    title: 'Signature Package',
    priceDisplay: '₹19,999',
    hotelCategory: '4-Star Hotel',
    duration: '5 Days',
    image: '/images/gallery/thailand/img4.jpeg',
    whatsappUrl: buildPackageWhatsAppUrl('Signature Package', '₹19,999'),
    itinerary: [
      {
        day: 'Day 1',
        activities: [
          'Airport pickup to hotel',
          'Afternoon lunch',
          'Evening Alcazar Show',
          'Night dinner'
        ]
      },
      {
        day: 'Day 2',
        activities: ['Coral Island', 'Art in Paradise with lunch', 'Evening dinner']
      },
      {
        day: 'Day 3',
        activities: ['Nong Nooch Garden', 'Floating Market', 'Tiger Park', 'Lunch and dinner']
      },
      {
        day: 'Day 4',
        activities: ['Golden Buddha Temple', 'Lunch and dinner', 'Own shopping']
      },
      {
        day: 'Day 5',
        activities: ["8 o'clock checkout", 'Safari World', 'Airport drop']
      }
    ]
  },
  {
    id: 'thailand-elite',
    destination: 'Thailand',
    style: 'Beaches & City',
    name: 'Elite Package',
    title: 'Elite Package',
    priceDisplay: '₹24,999',
    hotelCategory: '4-Star Hotel',
    duration: '5 Days',
    image: '/images/gallery/thailand/img2.jpeg',
    whatsappUrl: buildPackageWhatsAppUrl('Elite Package', '₹24,999'),
    itinerary: [
      {
        day: 'Day 1',
        activities: [
          'Airport pickup to hotel',
          'Afternoon lunch',
          'Evening Alcazar Show',
          'Night dinner'
        ]
      },
      {
        day: 'Day 2',
        activities: ['Coral Island', 'Art in Paradise with lunch', 'Evening dinner']
      },
      {
        day: 'Day 3',
        activities: ['Nong Nooch Garden', 'Floating Market', 'Tiger Park', 'Lunch and dinner']
      },
      {
        day: 'Day 4',
        activities: ['Golden Buddha Temple', 'Evening cruise dinner', 'Own shopping']
      },
      {
        day: 'Day 5',
        activities: ["8 o'clock checkout", 'Safari World', 'Airport drop']
      }
    ]
  }
];

export const EXPERIENCES = [
  {
    id: 'exp-bali',
    title: 'Bali Island & Rice Fields',
    subtitle: 'Hassle-Free Holidays',
    description:
      'Wake up in Bali with no alarm, no emails, just beautiful rice fields and a delicious breakfast while we handle your hotels, transfers, and travel arrangements.',
    metric: 'BALI',
    icon: 'sun',
    image: '/images/gallery/bali/img5.jpeg'
  },
  {
    id: 'exp-dubai',
    title: 'Dubai City & Desert Experiences',
    subtitle: 'Comfortably Coordinated',
    description:
      'Enjoy stunning city views, beautiful beaches, desert experiences and unforgettable attractions with your accommodation, transfers and travel arrangements taken care of.',
    metric: 'DUBAI',
    icon: 'compass',
    image: '/images/gallery/dubai/img1.jpeg'
  },
  {
    id: 'exp-srilanka',
    title: 'Sri Lanka Beaches & Tea Gardens',
    subtitle: 'Scenic Hills & Culture',
    description:
      'Discover the beauty of Sri Lanka with its beautiful beaches, green tea gardens, scenic hills and rich culture. At Suvihar Global Tours, we take care of your hotels, transfers and travel arrangements, so you can simply relax, explore and enjoy every moment of your Sri Lanka journey.',
    metric: 'SRI LANKA',
    icon: 'sparkles',
    image: '/images/gallery/srilanka/img6.jpeg'
  },
  {
    id: 'exp-thailand',
    title: 'Thailand Tropical Beaches & City Experiences',
    subtitle: 'Vibrant Experiences',
    description:
      'Experience the vibrant beauty of Thailand, a destination filled with tropical beaches, crystal-clear waters, golden temples and lively city experiences.',
    metric: 'THAILAND',
    icon: 'plane',
    image: '/images/gallery/thailand/img4.jpeg'
  },
  {
    id: 'exp-vietnam',
    title: 'Vietnam Landscapes & Culture',
    subtitle: 'Relax & Explore',
    description:
      'Explore stunning islands, green mountains, peaceful rice fields, vibrant local markets and delicious food with 4-star hotel accommodation, transfers and travel arrangements.',
    metric: 'VIETNAM',
    icon: 'globe',
    image: '/images/gallery/vietnam/img6.jpeg'
  },
  {
    id: 'exp-nepal',
    title: 'Nepal – Where Nature Meets Culture',
    subtitle: 'Himalayan Landscapes',
    description:
      'Nepal is a destination where majestic Himalayan mountains, peaceful lakes, ancient temples and rich traditions come together. Discover the charm of Nepal, a land of towering mountains, peaceful landscapes and timeless traditions.',
    metric: 'NEPAL',
    icon: 'shield',
    image: '/images/gallery/nepal/img1.jpeg'
  }
];

export const STATS = [];

export const WHY_CHOOSE_US = [
  {
    id: 'w1',
    title: 'Six Curated Destinations',
    description: 'Explore Bali, Dubai, Sri Lanka, Thailand, Vietnam, and Nepal with Suvihar Global Tours.',
    icon: 'globe'
  },
  {
    id: 'w2',
    title: 'Direct WhatsApp Desk',
    description: 'Reach our travel team directly on WhatsApp (+91 70133 92123), phone, or email.',
    icon: 'whatsapp'
  },
  {
    id: 'w3',
    title: 'Handled Travel Arrangements',
    description: 'We coordinate hotel stays, airport transfers, and local travel arrangements for a smooth journey.',
    icon: 'shield'
  },
  {
    id: 'w4',
    title: 'Solo, Family & Group Tours',
    description: 'Flexible travel planning designed around solo adventures, romantic getaways, family holidays, and group tours.',
    icon: 'compass'
  }
];

export const CONTACT_INFO = {
  phone: '+91 70133 92123',
  phoneHref: 'tel:+917013392123',
  whatsappNumber: '+91 70133 92123',
  whatsappUrl: WHATSAPP_URL,
  email: 'info@smarkitechglobal.com',
  emailHref: 'mailto:info@smarkitechglobal.com',
  studioAddress:
    'D.No. 5-261/12, SS Naidu Green City, Near SP Office, Mukteswaram Road, Amalapuram, Dr. B.R. Ambedkar Konaseema District, Andhra Pradesh – 533221.',
  mapsUrl: 'https://maps.app.goo.gl/v1JvjsNUzmNi16cP6',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=' +
    encodeURIComponent(
      'SS Naidu Green City, Near SP Office, Mukteswaram Road, Amalapuram, Dr. B.R. Ambedkar Konaseema District, Andhra Pradesh 533221'
    ) +
    '&t=&z=15&ie=UTF8&iwloc=&output=embed',
  hours: 'Mon – Sun: International Travel Desk'
};

export const SPECIAL_OFFERS = [];

export const TRUST_BADGES = [
  { id: 'tb1', title: '6 Client Destinations', detail: 'Bali, Dubai, Sri Lanka, Thailand, Vietnam & Nepal', icon: 'globe' },
  { id: 'tb2', title: 'Tailored Travel Plans', detail: 'Solo adventures, family holidays & group tours', icon: 'compass' },
  { id: 'tb3', title: 'Travel Arrangements', detail: 'Hotels, transfers & trip planning handled for you', icon: 'shield' },
  { id: 'tb4', title: 'Direct WhatsApp Support', detail: 'Message us anytime at +91 70133 92123', icon: 'whatsapp' }
];

export const DESTINATION_GALLERY_CONTENT = {
  Bali: {
    name: 'Bali',
    heading: 'Experience the Beauty of Bali',
    paragraphs: [
      'Wake up in Bali with no alarm, no emails, just beautiful rice fields and a delicious breakfast.',
      'At Suvihar Global Tours, we take care of your hotels, transfers, and travel arrangements so you can relax, explore, and enjoy your Bali holiday without the hassle.'
    ]
  },
  Dubai: {
    name: 'Dubai',
    heading: 'Make Your Dubai Holiday Special',
    paragraphs: [
      'Make your Dubai holiday special with stunning city views, beautiful beaches, desert experiences and unforgettable attractions.',
      'At Suvihar Global Tours, we take care of your accommodation, transfers and travel arrangements, so you can travel comfortably and enjoy every moment without worries.'
    ]
  },
  'Sri Lanka': {
    name: 'Sri Lanka',
    heading: 'Discover the Beauty of Sri Lanka',
    paragraphs: [
      'Discover the beauty of Sri Lanka with its beautiful beaches, green tea gardens, scenic hills and rich culture.',
      'At Suvihar Global Tours, we take care of your hotels, transfers and travel arrangements, so you can simply relax, explore and enjoy every moment of your Sri Lanka journey.'
    ]
  },
  Thailand: {
    name: 'Thailand',
    heading: 'THAILAND – WHERE EVERY MOMENT FEELS EXTRAORDINARY',
    paragraphs: [
      'Experience the vibrant beauty of Thailand, a destination filled with tropical beaches, crystal-clear waters, golden temples and lively city experiences.'
    ],
    mustVisitHeading: 'Must-Visit Destinations:',
    mustVisitPlaces: ['Bangkok', 'Pattaya']
  },
  Vietnam: {
    name: 'Vietnam',
    heading: 'Discover the Beauty of Vietnam',
    paragraphs: [
      'Discover the beauty of Vietnam with its stunning islands, green mountains, peaceful rice fields and vibrant local markets. Experience its rich culture, beautiful landscapes and delicious food.',
      'At Suvihar Global Tours, we take care of your 4-star hotel accommodation, transfers and travel arrangements, so you can relax, explore and enjoy every moment of your Vietnam journey.'
    ]
  },
  Nepal: {
    name: 'Nepal',
    heading: 'Discover Nepal – Where Nature Meets Culture',
    paragraphs: [
      'Nepal is a destination where majestic Himalayan mountains, peaceful lakes, ancient temples and rich traditions come together.'
    ],
    secondaryBlocks: [
      {
        heading: 'NEPAL – EXPERIENCE THE MAGIC OF THE HIMALAYAS',
        description:
          'Discover the charm of Nepal, a land of towering mountains, peaceful landscapes and timeless traditions.'
      }
    ]
  }
};

export const GALLERY_ITEMS = [
  { id: 'ba-1', title: 'Bali Gallery Photo 1', category: 'Bali', image: '/images/gallery/bali/img1.jpeg', width: 1066, height: 1600 },
  { id: 'ba-2', title: 'Bali Gallery Photo 2', category: 'Bali', image: '/images/gallery/bali/img2.jpeg', width: 740, height: 493 },
  { id: 'ba-3', title: 'Bali Gallery Photo 3', category: 'Bali', image: '/images/gallery/bali/img3.jpeg', width: 541, height: 360 },
  { id: 'ba-4', title: 'Bali Gallery Photo 4', category: 'Bali', image: '/images/gallery/bali/img4.jpeg', width: 736, height: 1104 },
  { id: 'ba-5', title: 'Bali Gallery Photo 5', category: 'Bali', image: '/images/gallery/bali/img5.jpeg', width: 612, height: 407 },
  { id: 'du-1', title: 'Dubai Gallery Photo 1', category: 'Dubai', image: '/images/gallery/dubai/img1.jpeg', width: 612, height: 402 },
  { id: 'du-2', title: 'Dubai Gallery Photo 2', category: 'Dubai', image: '/images/gallery/dubai/img2.jpeg', width: 588, height: 441 },
  { id: 'du-3', title: 'Dubai Gallery Photo 3', category: 'Dubai', image: '/images/gallery/dubai/img3.jpeg', width: 640, height: 800 },
  { id: 'du-4', title: 'Dubai Gallery Photo 4', category: 'Dubai', image: '/images/gallery/dubai/img4.jpeg', width: 420, height: 746 },
  { id: 'du-5', title: 'Dubai Gallery Photo 5', category: 'Dubai', image: '/images/gallery/dubai/img5.jpeg', width: 740, height: 493 },
  { id: 'sl-1', title: 'Sri Lanka Gallery Photo 1', category: 'Sri Lanka', image: '/images/gallery/srilanka/img1.jpeg', width: 780, height: 520 },
  { id: 'sl-2', title: 'Sri Lanka Gallery Photo 2', category: 'Sri Lanka', image: '/images/gallery/srilanka/img3.jpeg', width: 678, height: 452 },
  { id: 'sl-3', title: 'Sri Lanka Gallery Photo 3', category: 'Sri Lanka', image: '/images/gallery/srilanka/img4.jpeg', width: 736, height: 920 },
  { id: 'sl-4', title: 'Sri Lanka Gallery Photo 4', category: 'Sri Lanka', image: '/images/gallery/srilanka/img5.jpeg', width: 609, height: 360 },
  { id: 'sl-5', title: 'Sri Lanka Gallery Photo 5', category: 'Sri Lanka', image: '/images/gallery/srilanka/img6.jpeg', width: 541, height: 360 },
  { id: 'th-1', title: 'Thailand Gallery Photo 1', category: 'Thailand', image: '/images/gallery/thailand/img1.jpeg', width: 595, height: 335 },
  { id: 'th-2', title: 'Thailand Gallery Photo 2', category: 'Thailand', image: '/images/gallery/thailand/img2.jpeg', width: 750, height: 946 },
  { id: 'th-3', title: 'Thailand Gallery Photo 3', category: 'Thailand', image: '/images/gallery/thailand/img4.jpeg', width: 612, height: 407 },
  { id: 'th-4', title: 'Thailand Gallery Photo 4', category: 'Thailand', image: '/images/gallery/thailand/img5.jpeg', width: 540, height: 360 },
  { id: 'th-5', title: 'Thailand Gallery Photo 5', category: 'Thailand', image: '/images/gallery/thailand/img6.jpeg', width: 500, height: 834 },
  { id: 'vn-1', title: 'Vietnam Gallery Photo 1', category: 'Vietnam', image: '/images/gallery/vietnam/img1.jpeg', width: 1600, height: 979 },
  { id: 'vn-2', title: 'Vietnam Gallery Photo 2', category: 'Vietnam', image: '/images/gallery/vietnam/img2.jpeg', width: 678, height: 453 },
  { id: 'vn-3', title: 'Vietnam Gallery Photo 3', category: 'Vietnam', image: '/images/gallery/vietnam/img3.jpeg', width: 640, height: 479 },
  { id: 'vn-4', title: 'Vietnam Gallery Photo 4', category: 'Vietnam', image: '/images/gallery/vietnam/img4.jpeg', width: 1280, height: 720 },
  { id: 'vn-5', title: 'Vietnam Gallery Photo 5', category: 'Vietnam', image: '/images/gallery/vietnam/img6.jpeg', width: 1500, height: 876 },
  { id: 'np-1', title: 'Nepal Gallery Photo 1', category: 'Nepal', image: '/images/gallery/nepal/img1.jpeg', width: 588, height: 366 },
  { id: 'np-2', title: 'Nepal Gallery Photo 2', category: 'Nepal', image: '/images/gallery/nepal/img2.jpeg', width: 479, height: 640 },
  { id: 'np-3', title: 'Nepal Gallery Photo 3', category: 'Nepal', image: '/images/gallery/nepal/img3.jpeg', width: 479, height: 640 },
  { id: 'np-4', title: 'Nepal Gallery Photo 4', category: 'Nepal', image: '/images/gallery/nepal/img4.jpeg', width: 300, height: 450 },
  { id: 'np-5', title: 'Nepal Gallery Photo 5', category: 'Nepal', image: '/images/gallery/nepal/img5.jpeg', width: 387, height: 516 }
];

export const FAQ_ITEMS = [
  {
    id: 'faq1',
    question: 'Which destinations can I explore with Suvihar Global Tours?',
    answer:
      'We help travelers plan journeys across our six signature destinations: Bali, Dubai, Sri Lanka, Thailand (including Bangkok and Pattaya), Vietnam, and Nepal.'
  },
  {
    id: 'faq2',
    question: 'What types of holidays and tours do you help plan?',
    answer:
      'Whether you are planning a solo adventure, a romantic getaway, a family holiday, or a group tour, we create travel plans tailored around your interests and preferences.'
  },
  {
    id: 'faq3',
    question: 'Which arrangements are handled during the trip?',
    answer:
      'Depending on your chosen destination—such as Bali, Dubai, Sri Lanka, or Vietnam (including 4-star hotel accommodation options)—Suvihar Global Tours takes care of hotel/accommodation bookings, transfers, and travel arrangements.'
  },
  {
    id: 'faq4',
    question: 'How can I enquire about packages, dates, or pricing?',
    answer:
      'Click any WhatsApp button on the website to chat with us at +91 70133 92123, call us directly, email info@smarkitechglobal.com, or submit your travel details on the Contact Us page.'
  },
  {
    id: 'faq5',
    question: 'Where is the Suvihar Global Tours office located?',
    answer:
      'Our office is located at D.No. 5-261/12, SS Naidu Green City, Near SP Office, Mukteswaram Road, Amalapuram, Dr. B.R. Ambedkar Konaseema District, Andhra Pradesh – 533221.'
  },
  {
    id: 'faq6',
    question: 'Why Choose Suvihar Global Tours?',
    answer:
      'We make your trip easy and comfortable with Telugu-speaking and local Thai guides, tasty Indian food, comfortable 4-star hotels, and lunch and dinner included throughout your trip.',
    closingLine: "Enjoy your trip. We'll take care of the rest!"
  }
];

export const TESTIMONIALS = [];

export const FOUNDER_PROFILE = {
  eyebrow: 'Meet Our Founder',
  name: 'Sumanth Sade',
  role: 'Founder – Suvihar Global Tours',
  image: '/images/logo/founder.jpeg',
  imageAlt: 'Sumanth Sade, Founder of Suvihar Global Tours',
  paragraphs: [
    "Sumanth Sade is an M.Tech graduate and the founder of Suvihar Global Tours. He introduced Amalapuram's first digital marketing company, S Markitech Global, bringing digital marketing services to the local and global business community.",
    'With a passion for exploration and a vision to make travel more accessible, he founded Suvihar Global Tours to turn travel dreams into unforgettable experiences. Through Suvihar, he is transforming his love for exploring the world into opportunities for others to discover new destinations.',
    'He understands the needs and expectations of Telugu travellers and wants every traveller to feel comfortable, confident, and cared for wherever their journey takes them.',
    'His vision is simple: to make every journey exciting, stress-free, and memorable. Because exploring the world should feel exciting, not complicated.'
  ],
  quote: 'Our dream is to make the world feel closer to every Telugu traveller.'
};
