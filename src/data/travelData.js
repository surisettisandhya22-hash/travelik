export const WHATSAPP_BASE_URL = 'https://wa.me/917013392123';

export const WHATSAPP_ENQUIRY_MESSAGE = [
  'Hello SUVVIHAR GLOBAL TOURS!',
  '',
  "I'm interested in your travel packages. Please share more details about your destinations, available packages and pricing.",
  '',
  'Thank you!'
].join('\n');

export const WHATSAPP_URL = `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(
  WHATSAPP_ENQUIRY_MESSAGE
)}`;

export const UPCOMING_TRIP = {
  id: 'manali',
  badge: 'UPCOMING TRIP',
  name: 'Manali Trip',
  title: 'Manali Trip',
  destination: 'Manali',
  subtitle: 'Snowy Solang Peaks, Cedar Valleys & Boutique Mountain Chalets',
  departureDateLabel: 'December 20, 2026',
  startDate: '2026-12-20T00:00:00+05:30',
  endDate: '2026-12-25T23:59:59+05:30',
  // CONFIGURABLE PLACEHOLDER FOR ADMIN PANEL: Replace with exact client booking closing date & time
  bookingClosingDate: '2026-12-18',
  bookingClosingTime: '23:59:59+05:30',
  isPlaceholderClosingDate: true,
  whatsappUrl: WHATSAPP_URL,
  tripStatus: 'upcoming',
  duration: '5 Days / 4 Nights',
  bookingsClosedMessage: 'Booking Closed — Bookings for this trip are now closed.',
  price: 690
};

export const SCHEDULED_TRIPS = [
  {
    id: 'trip-manali-dec',
    name: 'Manali Trip',
    destination: 'Manali, Himachal Pradesh, India',
    startDate: '2026-12-20T00:00:00+05:30',
    endDate: '2026-12-25T23:59:59+05:30',
    duration: '5 Days / 4 Nights',
    price: 690,
    image: '/images/manali.jpg',
    summary: 'Heated timber chalets, Solang Valley snowfields, Atal Tunnel views, and riverside bonfires.'
  },
  {
    id: 'trip-iceland-jan',
    name: 'Iceland Aurora Winter Chase',
    destination: 'Reykjavik & Vik, Iceland',
    startDate: '2027-01-12T09:00:00+05:30',
    endDate: '2027-01-18T21:00:00+05:30',
    duration: '7 Days / 6 Nights',
    price: 3680,
    image: '/images/iceland-aurora.jpg',
    summary: 'Dark-sky glass lodges, glacier ice caves, and geothermal lagoon escapes.'
  },
  {
    id: 'trip-dubai-feb',
    name: 'Make Your Dubai Holiday Special',
    destination: 'Dubai, UAE',
    startDate: '2027-02-05T08:00:00+05:30',
    endDate: '2027-02-11T20:00:00+05:30',
    duration: '7 Days / 6 Nights',
    price: 1490,
    image: '/images/gallery/dubai/img1.jpeg',
    summary:
      'Make your Dubai holiday special with stunning city views, beautiful beaches, desert experiences and unforgettable attractions.'
  },
  {
    id: 'trip-swiss-ongoing',
    name: 'Swiss Alps Glacier Express',
    destination: 'Zermatt & St. Moritz, Switzerland',
    startDate: '2026-12-03T08:00:00+05:30',
    endDate: '2026-12-10T20:00:00+05:30',
    duration: '8 Days / 7 Nights',
    price: 3450,
    image: '/images/swiss-alps.jpg',
    summary: 'First-class panoramic mountain rail across alpine viaducts and Matterhorn ridge views.'
  },
  {
    id: 'trip-srilanka-ongoing',
    name: 'Discover the Beauty of Sri Lanka',
    destination: 'Sri Lanka',
    startDate: '2026-12-04T07:00:00+05:30',
    endDate: '2026-12-11T22:00:00+05:30',
    duration: '8 Days / 7 Nights',
    price: 1290,
    image: '/images/gallery/srilanka/img1.jpeg',
    summary:
      'Discover the beauty of Sri Lanka with its beautiful beaches, green tea gardens, scenic hills and rich culture.'
  },
  {
    id: 'trip-kyoto-done',
    name: 'Kyoto Autumn Pagoda Odyssey',
    destination: 'Kyoto & Nara, Japan',
    startDate: '2026-11-10T08:00:00+05:30',
    endDate: '2026-11-17T20:00:00+05:30',
    duration: '8 Days / 7 Nights',
    price: 4120,
    image: '/images/kyoto.jpg',
    summary: 'Private dawn temple visits, autumn maple shrines, and authentic ryokan onsen stays.'
  },
  {
    id: 'trip-santorini-done',
    name: 'Santorini Caldera Autumn Escape',
    destination: 'Oia & Fira, Greece',
    startDate: '2026-10-14T09:00:00+05:30',
    endDate: '2026-10-19T20:00:00+05:30',
    duration: '6 Days / 5 Nights',
    price: 2980,
    image: '/images/santorini.jpg',
    summary: 'Volcanic cliffside suites, Aegean sunset catamaran cruises, and island vineyard tastings.'
  },
  {
    id: 'trip-thailand-done',
    name: 'Thailand Golden Temple & Bay Tour',
    destination: 'Bangkok & Pattaya, Thailand',
    startDate: '2026-09-18T08:00:00+05:30',
    endDate: '2026-09-23T21:00:00+05:30',
    duration: '6 Days / 5 Nights',
    price: 1150,
    image: '/images/gallery/thailand/img1.jpeg',
    summary:
      'Experience the vibrant beauty of Thailand, a destination filled with tropical beaches, crystal-clear waters, golden temples and lively city experiences.'
  }
];

export const DESTINATIONS = [
  {
    id: 'manali',
    name: 'Manali Himalayan Retreat',
    country: 'India',
    region: 'Asia',
    style: 'Alpine Rail',
    code: 'KUU',
    image: '/images/manali.jpg',
    tagline: 'Snow-draped Himalayan ridges, pine valleys & cozy timber chalets',
    windowCaption: 'Solang Valley Panorama • Elevation 2,560 m • Himalayan Winter Dawn',
    flightTime: 'Global Hub Connect (KUU)',
    temperature: '2°C / 36°F',
    bestSeason: 'Dec – Feb & Apr – Jun',
    currency: 'INR',
    startingPrice: 690,
    days: 5,
    rating: 4.95,
    reviews: 312,
    badge: 'Upcoming • Dec 20',
    description:
      'Escape to the crisp pine air of the Kullu-Manali valley—featuring boutique mountain chalets, Solang snow adventures, riverside bonfires, and serene Atal Tunnel drives.',
    highlights: [
      'Boutique heated timber chalet overlooking cedar-lined valleys',
      'Guided Solang Valley snow ridge & Rohtang scenic pass excursion',
      'Old Manali artisan café walk & riverside Himachali tasting dinner',
      'Private sunrise tea session facing snow-dusted Pir Panjal peaks'
    ],
    itinerary: [
      { day: 'Day 01', title: 'Kullu Arrival & Chalet Welcome', detail: 'Private mountain SUV transfer to your cedar chalet and evening bonfire.' },
      { day: 'Day 02', title: 'Solang Valley & Atal Tunnel', detail: 'Ascend into crisp snowfields and explore high-altitude Lahaul vistas.' },
      { day: 'Day 03', title: 'Old Manali & Hadimba Cedar Forest', detail: 'Walk ancient deodar groves and sample curated local mountain cuisine.' },
      { day: 'Day 04', title: 'Naggar Castle & Riverside Retreat', detail: 'Heritage ridge viewpoints followed by a relaxed sunset spa ritual.' }
    ],
    perks: ['Mountain SUV Transfers', 'Heated Valley Chalet', 'Local Trek Curator', '24/7 WhatsApp Support']
  },
  {
    id: 'zermatt',
    name: 'Swiss Alps & Zermatt',
    country: 'Switzerland',
    region: 'Europe',
    style: 'Alpine Rail',
    code: 'ZRH',
    image: '/images/swiss-alps.jpg',
    tagline: 'Glacier peaks, panoramic rail viaducts & alpine chalets',
    windowCaption: 'Glacier Express Panorama • Elevation 2,033 m • Sunrise over Matterhorn',
    flightTime: '7h 45m from NYC',
    temperature: '-2°C / 28°F',
    bestSeason: 'Dec – Apr & Jul – Sep',
    currency: 'CHF',
    startingPrice: 3450,
    days: 7,
    rating: 4.96,
    reviews: 284,
    badge: 'Signature Rail',
    description:
      'Glide across dramatic stone viaducts aboard glass-domed alpine carriages before retreating to timber-and-stone sanctuaries tucked beneath the Matterhorn.',
    highlights: [
      'First-class Excellence Class seating aboard the Glacier Express',
      'Private helicopter glacier landing & champagne ridge picnic',
      'Architectural thermal spa overlooking snow-dusted valleys',
      'Guided alpine twilight snowshoe & fondue chalet evening'
    ],
    itinerary: [
      { day: 'Day 01', title: 'Zurich Arrival & Lakeside Suite', detail: 'Private chauffeur transfer to Baur au Lac and sunset promenade walk.' },
      { day: 'Day 02', title: 'St. Moritz Panoramic Rail', detail: 'Board the glass-roofed train through the Albula UNESCO viaducts.' },
      { day: 'Day 03', title: 'Zermatt & Gornergrat Dawn', detail: 'Cogwheel ascent at first light facing the golden Matterhorn ridge.' },
      { day: 'Day 04', title: 'Glacier Flight & Alpine Spa', detail: 'Private heli-tour over Monte Rosa followed by cedar sauna rituals.' }
    ],
    perks: ['Private Rail Transfers', '5-Star Chalet Suites', 'Helicopter Excursion', '24/7 Mountain Concierge']
  },
  {
    id: 'santorini',
    name: 'Santorini Caldera',
    country: 'Greece',
    region: 'Europe',
    style: 'Island Hop',
    code: 'JTR',
    image: '/images/santorini.jpg',
    tagline: 'Volcanic cliffside suites carved high above the Aegean sapphire',
    windowCaption: 'Aegean Twilight Approach • Caldera Rim 300 m • Sunset 20:14 EEST',
    flightTime: '3h 20m from London',
    temperature: '24°C / 75°F',
    bestSeason: 'May – Oct',
    currency: 'EUR',
    startingPrice: 2980,
    days: 5,
    rating: 4.94,
    reviews: 412,
    badge: 'Twilight Escape',
    description:
      'Wake inside whitewashed cave sanctuaries carved directly into volcanic cliffs, then sail across submerged calderas as twilight paints the Aegean in molten gold.',
    highlights: [
      'Private infinity plunge-pool cliff suite in Oia',
      'Golden-hour catamaran charter past the Red & White beaches',
      'Volcanic Assyrtiko private vineyard tasting with cellar master',
      'Chef-curated cliffside candlelit Aegean tasting menu'
    ],
    itinerary: [
      { day: 'Day 01', title: 'Caldera Arrival & Sunset Plunge', detail: 'Helicopter or VIP port transfer into your Oia cliffside residence.' },
      { day: 'Day 02', title: 'Private Catamaran Odyssey', detail: 'Anchor in hot thermal springs and dine fresh off the Aegean grill.' },
      { day: 'Day 03', title: 'Ancient Akrotiri & Vineyards', detail: 'Archaeologist-led tour followed by sunset volcanic wine pairing.' },
      { day: 'Day 04', title: 'Pyrgos Morning & Departure', detail: 'Espresso on medieval terraces before your onward island flight.' }
    ],
    perks: ['Private Catamaran Day', 'Infinity Cave Suite', 'Sommelier Tasting', 'VIP Airport Fast-Track']
  },
  {
    id: 'kyoto',
    name: 'Kyoto & Arashiyama',
    country: 'Japan',
    region: 'Asia',
    style: 'Cultural Odyssey',
    code: 'KIX',
    image: '/images/kyoto.jpg',
    tagline: 'Misty temple pagodas, private tea houses & serene bamboo groves',
    windowCaption: 'Shinkansen Nozomi Window • Mt. Fuji Corridor • Dawn Mist Kyoto',
    flightTime: '11h 30m from SFO',
    temperature: '16°C / 61°F',
    bestSeason: 'Mar – May & Oct – Nov',
    currency: 'JPY',
    startingPrice: 4120,
    days: 8,
    rating: 4.98,
    reviews: 356,
    badge: 'Editor’s Choice',
    description:
      'Experience Kyoto behind closed temple gates at sunrise—where centuries-old cedar pagodas meet Michelin kaiseki artistry and tranquil moss gardens.',
    highlights: [
      'Before-hours private entry to Zen temple gardens in Higashiyama',
      'Authentic Machiya townhouse & luxury ryokan onsen stay',
      'Private tea ceremony with a 15th-generation Kyoto tea master',
      'Gran Class Shinkansen journey & Arashiyama river boat glide'
    ],
    itinerary: [
      { day: 'Day 01', title: 'Gion Lantern Dusk', detail: 'Settle into your cedar ryokan and stroll lantern-lit stone alleys.' },
      { day: 'Day 02', title: 'Higashiyama Dawn & Tea', detail: 'Private temple meditation before public hours and matcha ritual.' },
      { day: 'Day 03', title: 'Arashiyama Bamboo & Kaiseki', detail: 'Morning boat ride on the Hozu River and 9-course kaiseki dinner.' },
      { day: 'Day 04', title: 'Nara Heritage Excursion', detail: 'Private craft workshops with swordsmiths and indigo dyers.' }
    ],
    perks: ['Ryokan Private Onsen', 'After-Hours Temple Access', 'Shinkansen Green Car', 'Cultural Historian']
  },
  {
    id: 'maldives',
    name: 'Baa Atoll Lagoon',
    country: 'Maldives',
    region: 'Islands',
    style: 'Luxury Escape',
    code: 'MLE',
    image: '/images/maldives.jpg',
    tagline: 'Overwater sanctuaries floating over UNESCO coral reefs',
    windowCaption: 'Seaplane Low-Altitude Approach • 1,200 ft • Indian Ocean Atolls',
    flightTime: '4h 10m from Dubai',
    temperature: '29°C / 84°F',
    bestSeason: 'Nov – Apr',
    currency: 'MVR / USD',
    startingPrice: 4890,
    days: 6,
    rating: 4.97,
    reviews: 229,
    badge: 'Overwater Bliss',
    description:
      'Descend by private seaplane onto glass-calm turquoise lagoons where overwater villas open directly onto vibrant coral gardens and starlit sandbanks.',
    highlights: [
      'Private seaplane transfer from Male direct to your villa jetty',
      'Overwater sunset pool villa with direct reef ladder',
      'Marine biologist-guided manta ray snorkeling in Hanifaru Bay',
      'Private castaway sandbank dinner beneath the Milky Way'
    ],
    itinerary: [
      { day: 'Day 01', title: 'Seaplane Flight & Jetty Welcome', detail: 'Soar low over emerald ring atolls to your private lagoon sanctuary.' },
      { day: 'Day 02', title: 'Hanifaru Bay Coral Drift', detail: 'Swim alongside gentle manta rays with a resident marine biologist.' },
      { day: 'Day 03', title: 'Overwater Spa & Sandbank', detail: 'Glass-floor spa ritual followed by private torchlit sandbank dining.' },
      { day: 'Day 04', title: 'Dolphin Cruise & Farewell', detail: 'Sunrise dhoni sailing before seamless VIP lounge departure.' }
    ],
    perks: ['Private Seaplane', 'All-Inclusive Gourmet', 'Marine Biologist Guide', 'Overwater Spa Ritual']
  },
  {
    id: 'iceland',
    name: 'Reykjavik & Aurora',
    country: 'Iceland',
    region: 'Expedition',
    style: 'Cultural Odyssey',
    code: 'KEF',
    image: '/images/iceland-aurora.jpg',
    tagline: 'Glacial lagoons, volcanic black sands & dancing northern lights',
    windowCaption: 'Arctic Horizon Window • 64°N Latitude • KP-6 Aurora Forecast',
    flightTime: '5h 40m from NYC',
    temperature: '-1°C / 30°F',
    bestSeason: 'Sep – Mar',
    currency: 'ISK',
    startingPrice: 3680,
    days: 7,
    rating: 4.95,
    reviews: 198,
    badge: 'Aurora Season',
    description:
      'Chase emerald aurora ribbons across crystal ice caves, steaming geothermal lagoons, and dramatic volcanic coastlines in tailored Arctic comfort.',
    highlights: [
      'Glass-roofed boutique lodge positioned for dark-sky aurora viewing',
      'Super-Jeep expedition into blue crystal glacier ice caves',
      'Private geothermal lagoon access away from main crowds',
      'Helicopter overflight of active volcanic ridges & waterfalls'
    ],
    itinerary: [
      { day: 'Day 01', title: 'Reykjavik & Geothermal Soak', detail: 'Private soak in mineral-rich volcanic waters under crisp Arctic air.' },
      { day: 'Day 02', title: 'South Coast & Diamond Beach', detail: 'Walk glistening black basalt shores scattered with glacial ice.' },
      { day: 'Day 03', title: 'Vatnajökull Ice Cave', detail: 'Enter luminous sapphire glacier tunnels with an alpine specialist.' },
      { day: 'Day 04', title: 'Aurora Watch & Farewell', detail: 'Late-night astrophysicist aurora chase with hot spiced cider.' }
    ],
    perks: ['Glass-Roof Suite', 'Super-Jeep Specialist', 'Private Geothermal Entry', 'Aurora Alert Service']
  },
  {
    id: 'amalfi',
    name: 'Amalfi & Positano',
    country: 'Italy',
    region: 'Europe',
    style: 'Luxury Escape',
    code: 'NAP',
    image: '/images/amalfi-coast.jpg',
    tagline: 'Sun-drenched lemon terraces, cliffside villas & classic wooden yachts',
    windowCaption: 'Tyrrhenian Coastline View • 14:30 CEST • Positano Bay',
    flightTime: '2h 40m from Paris',
    temperature: '25°C / 77°F',
    bestSeason: 'May – Sep',
    currency: 'EUR',
    startingPrice: 3290,
    days: 6,
    rating: 4.93,
    reviews: 318,
    badge: 'Mediterranean Icon',
    description:
      'Cruise past vertical pastel villages aboard a polished mahogany Riva yacht, stopping at hidden coves, Ravello cliff gardens, and family-run trattorias.',
    highlights: [
      'Full-day private vintage wooden yacht charter to Capri & Nerano',
      'Cliffside heritage palazzo suite with terraced sea views',
      'Private cooking masterclass inside an Amalfi lemon grove',
      'Evening string concert overlooking Villa Cimbrone in Ravello'
    ],
    itinerary: [
      { day: 'Day 01', title: 'Naples to Positano Drive', detail: 'Convertible coastal transfer with scenic espresso stop in Sorrento.' },
      { day: 'Day 02', title: 'Capri Riva Yacht Day', detail: 'Cruise the Faraglioni sea stacks and dock at secluded lunch coves.' },
      { day: 'Day 03', title: 'Ravello Gardens & Lemon Grove', detail: 'Private botanical tour and hand-rolled pasta terrace lunch.' },
      { day: 'Day 04', title: 'Path of the Gods Sunrise', detail: 'Guided coastal ridge walk before private departure.' }
    ],
    perks: ['Riva Yacht Charter', 'Heritage Sea Suite', 'Private Culinary Class', 'Chauffeured Transfers']
  },
  {
    id: 'marrakech',
    name: 'Marrakech & Sahara',
    country: 'Morocco',
    region: 'Expedition',
    style: 'Cultural Odyssey',
    code: 'RAK',
    image: '/images/marrakech.jpg',
    tagline: 'Lantern-lit desert pavilions, Atlas peaks & ancient spice souks',
    windowCaption: 'Atlas Range Overflight • Erg Chebbi Dunes • Golden Twilight',
    flightTime: '3h 30m from Madrid',
    temperature: '23°C / 73°F',
    bestSeason: 'Mar – May & Sep – Nov',
    currency: 'MAD',
    startingPrice: 2790,
    days: 5,
    rating: 4.92,
    reviews: 176,
    badge: 'Desert Mirage',
    description:
      'Journey from private courtyard riads perfumed with orange blossom to candlelit Berber luxury camps nestled beneath towering amber Sahara dunes.',
    highlights: [
      'Restored 19th-century riad suite with rooftop Atlas views',
      'Private sunrise hot-air balloon flight over the palm oasis',
      'Luxury desert camp with stargazing telescope & acoustic oud music',
      'Insider artisan & spice market tour with local curator'
    ],
    itinerary: [
      { day: 'Day 01', title: 'Medina Riad Welcome', detail: 'Mint tea courtyard welcome and private hammam restoration.' },
      { day: 'Day 02', title: 'Atlas Valleys & Kasbahs', detail: 'Traverse High Atlas passes into sculpted canyon oases.' },
      { day: 'Day 03', title: 'Sahara Sunset Dunes', detail: 'Camel or 4x4 ridge traverse to a lantern-lit desert sanctuary.' },
      { day: 'Day 04', title: 'Dawn Over the Dunes', detail: 'Sunrise breakfast on golden sand before charter return.' }
    ],
    perks: ['Private Riad Buyout Option', 'Hot-Air Balloon', 'Luxury Desert Camp', 'Hammam Spa Ritual']
  },
  {
    id: 'patagonia',
    name: 'Patagonia & Torres',
    country: 'Chile',
    region: 'Expedition',
    style: 'Alpine Rail',
    code: 'PNT',
    image: '/images/patagonia.jpg',
    tagline: 'Granite spires, turquoise glacial lakes & wild southern horizons',
    windowCaption: 'Andean Crossing Window • 51°S Latitude • Alpenglow Dawn',
    flightTime: '3h 15m from Santiago',
    temperature: '9°C / 48°F',
    bestSeason: 'Nov – Mar',
    currency: 'CLP',
    startingPrice: 4350,
    days: 9,
    rating: 4.97,
    reviews: 164,
    badge: 'End of the World',
    description:
      'Stand at the edge of the Americas inside an architectural eco-lodge facing the granite horns of Torres del Paine and glistening southern ice fields.',
    highlights: [
      'Architect-designed glass lodge facing the Paine Massif',
      'Private naturalist-led treks across French Valley & Grey Glacier',
      'Ice-edge navigation aboard an expedition catamaran',
      'Patagonian fire-roasted estancia dining with fine Chilean vintages'
    ],
    itinerary: [
      { day: 'Day 01', title: 'Arrival on the Pampas', detail: 'Spot wild guanacos en route to your lakeside architectural lodge.' },
      { day: 'Day 02', title: 'Base of the Towers', detail: 'Private guided trek to the emerald glacial tarn beneath the spires.' },
      { day: 'Day 03', title: 'Grey Glacier Navigation', detail: 'Sail among floating cobalt icebergs fed by the Southern Ice Field.' },
      { day: 'Day 04', title: 'Estancia Horseback & Return', detail: 'Morning ride across golden steppe before scenic flight north.' }
    ],
    perks: ['All-Inclusive Eco-Lodge', 'Private Mountain Guide', 'Glacier Boat Passage', 'Expedition Transfers']
  }
];

export const TOUR_PACKAGES = [
  {
    id: 'pkg-manali-winter',
    title: 'Manali Himalayan Winter Retreat',
    duration: '5 Days / 4 Nights',
    style: 'Alpine Rail',
    route: ['International Arrival', 'Kullu', 'Old Manali', 'Solang Valley', 'Atal Tunnel'],
    price: 690,
    badge: 'Dec 20 Departure',
    image: '/images/manali.jpg',
    summary: 'Join our signature December 20 international Himalayan departure featuring heated cedar chalets, Solang snow excursions, and private mountain SUVs.',
    inclusions: ['Boutique Heated Chalet', 'Private Mountain SUV', 'Solang & Atal Tunnel Tour', 'Bonfire & Curated Dining']
  },
  {
    id: 'pkg-alpine-riviera',
    title: 'Grand Alpine Rail & Amalfi Riviera',
    duration: '10 Days / 9 Nights',
    style: 'Alpine Rail',
    route: ['Zurich', 'St. Moritz', 'Zermatt', 'Milan', 'Positano'],
    price: 6890,
    badge: 'Bestseller 2026',
    image: '/images/swiss-alps.jpg',
    summary: 'Pair snowy glass-domed Swiss mountain railways with sunlit Mediterranean yachting along the Amalfi cliffs.',
    inclusions: ['Glacier Express Excellence Class', 'Private Riva Yacht Day', '5-Star Heritage Suites', 'Door-to-Door Luggage Concierge']
  },
  {
    id: 'pkg-aegean-oasis',
    title: 'Aegean Twilight to Maldivian Lagoon',
    duration: '11 Days / 10 Nights',
    style: 'Island Hop',
    route: ['Athens', 'Santorini', 'Dubai', 'Baa Atoll'],
    price: 8450,
    badge: 'Honeymoon & Luxury',
    image: '/images/maldives.jpg',
    summary: 'Two iconic water worlds connected seamlessly in Business Class: whitewashed Greek calderas and coral overwater villas.',
    inclusions: ['Cliffside Infinity Cave Suite', 'Private Seaplane Transfer', 'Sunset Catamaran Charter', 'Sandbank Candlelit Dinner']
  },
  {
    id: 'pkg-kyoto-horizon',
    title: 'Imperial Kyoto & Sacred Horizons',
    duration: '8 Days / 7 Nights',
    style: 'Cultural Odyssey',
    route: ['Tokyo', 'Hakone', 'Kyoto', 'Nara'],
    price: 5940,
    badge: 'Small Group / Private',
    image: '/images/kyoto.jpg',
    summary: 'An intimate journey through Japan’s spiritual heart featuring private temple dawn openings, onsen ryokans, and Shinkansen transit.',
    inclusions: ['Green Car Shinkansen Pass', 'Private Tea Master Session', '2-Night Luxury Onsen Ryokan', 'Michelin Kaiseki Tasting']
  },
  {
    id: 'pkg-aurora-expedition',
    title: 'Arctic Aurora & Glacial Expedition',
    duration: '7 Days / 6 Nights',
    style: 'Luxury Escape',
    route: ['Reykjavik', 'Golden Circle', 'Vik', 'Vatnajökull'],
    price: 5290,
    badge: 'Winter Limited',
    image: '/images/iceland-aurora.jpg',
    summary: 'Hunt the Northern Lights from heated glass lodges while exploring crystal blue glacier caves and volcanic lagoons.',
    inclusions: ['Glass-Roof Aurora Suites', 'Super-Jeep Ice Cave Guide', 'Helicopter Volcano Flight', 'Private Geothermal Passes']
  },
  {
    id: 'pkg-mediterranean-pearl',
    title: 'Amalfi Cliffside & Capri Charter',
    duration: '6 Days / 5 Nights',
    style: 'Luxury Escape',
    route: ['Naples', 'Sorrento', 'Positano', 'Capri', 'Ravello'],
    price: 4650,
    badge: 'Coastal Classic',
    image: '/images/amalfi-coast.jpg',
    summary: 'Bask in la dolce vita with vintage coastal convertibles, private sea-stack boat charters, and cliff-edge gastronomy.',
    inclusions: ['2 Days Private Yacht', 'Palazzo Sea-View Suite', 'Amalfi Lemon Grove Lunch', 'VIP Airport Fast-Track']
  },
  {
    id: 'pkg-andes-sahara',
    title: 'Patagonia Spires & Southern Skies',
    duration: '9 Days / 8 Nights',
    style: 'Alpine Rail',
    route: ['Santiago', 'Puerto Natales', 'Torres del Paine', 'Grey Glacier'],
    price: 6490,
    badge: 'Explorer Tier',
    image: '/images/patagonia.jpg',
    summary: 'Cross vast golden pampas to Chile’s dramatic granite towers with expert mountaineers and lakeside design lodges.',
    inclusions: ['Architectural Design Lodge', 'Private Naturalist Guides', 'Glacier Catamaran', 'Domestic Charter Flights']
  }
];

export const EXPERIENCES = [
  {
    id: 'exp-aviation',
    title: 'First-Class & Private Windows',
    subtitle: 'Seamless Sky Passages',
    description: 'Curated long-haul cabins, private tarmac transfers, and scenic seaplane landings engineered around golden-hour arrivals.',
    metric: '140+ Sky Routes',
    icon: 'plane',
    image: '/images/maldives.jpg'
  },
  {
    id: 'exp-rail',
    title: 'Panoramic Luxury Rail',
    subtitle: 'Slow Scenic Immersion',
    description: 'Glass-walled alpine coaches, Belle Époque dining cars, and Shinkansen corridors that turn transit into pure cinema.',
    metric: '18 Iconic Railways',
    icon: 'train',
    image: '/images/swiss-alps.jpg'
  },
  {
    id: 'exp-yacht',
    title: 'Aegean & Coastal Yachting',
    subtitle: 'Private Horizon Charters',
    description: 'Skip-the-crowds mahogany launches and sailing catamarans anchored in volcanic coves and coral atolls.',
    metric: '32 Private Vessels',
    icon: 'compass',
    image: '/images/amalfi-coast.jpg'
  },
  {
    id: 'exp-culture',
    title: 'After-Hours Cultural Access',
    subtitle: 'Curated Insider Doors',
    description: 'Dawn temple blessings in Kyoto, private vineyard cellars in Santorini, and desert stargazing with local astronomers.',
    metric: '65 Master Curators',
    icon: 'sparkles',
    image: '/images/kyoto.jpg'
  }
];

export const STATS = [
  { id: 's1', target: 48, suffix: '+', label: 'International Countries' },
  { id: 's2', target: 140, suffix: '+', label: 'Curated Window Routes' },
  { id: 's3', target: 18, suffix: 'k+', label: 'Journeys Crafted' },
  { id: 's4', target: 99, suffix: '%', label: 'Traveler Delight Index' }
];

export const WHY_CHOOSE_US = [
  {
    id: 'w1',
    title: 'Every Window Handpicked',
    description: 'From glass-domed alpine trains to front-row sea suites, we choose rooms and seats for the view.',
    icon: 'window'
  },
  {
    id: 'w2',
    title: 'Instant WhatsApp Concierge',
    description: 'Real travel architects reachable in seconds before, during, and after departure.',
    icon: 'whatsapp'
  },
  {
    id: 'w3',
    title: 'Transparent Curated Pricing',
    description: 'Clear itineraries with boutique stays, private transfers, and insider access included upfront.',
    icon: 'shield'
  },
  {
    id: 'w4',
    title: 'Worldwide Expedition Network',
    description: 'Seamless international itineraries spanning iconic Himalayan peaks, European capitals, and 48+ countries worldwide.',
    icon: 'globe'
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
  hours: 'Mon – Sun: 24/7 International Travel Desk'
};

export const SPECIAL_OFFERS = [
  {
    id: 'offer-manali',
    title: 'Manali Winter Early-Bird',
    badge: 'Save 15% • Dec 20 Departure',
    destinationName: 'Manali Himalayan Retreat',
    originalPrice: 820,
    offerPrice: 690,
    validUntil: 'Limited Chalet Seats',
    image: '/images/manali.jpg',
    perk: 'Complimentary Solang Valley Snow Tour & Riverside Bonfire Dinner'
  },
  {
    id: 'offer-alpine',
    title: 'Swiss Rail & Amalfi Duo',
    badge: 'Couple Upgrade Included',
    destinationName: 'Grand Alpine Rail & Amalfi Riviera',
    originalPrice: 7490,
    offerPrice: 6890,
    validUntil: 'Autumn / Winter Season',
    image: '/images/swiss-alps.jpg',
    perk: 'Complimentary Glacier Express Excellence Class Seat Upgrade'
  },
  {
    id: 'offer-maldives',
    title: 'Maldives Lagoon Bonus Night',
    badge: 'Stay 4, Pay 3 Nights',
    destinationName: 'Baa Atoll Lagoon',
    originalPrice: 5650,
    offerPrice: 4890,
    validUntil: 'Nov – Apr Coral Season',
    image: '/images/maldives.jpg',
    perk: 'Includes Private Seaplane Transfer & Sunset Sandbank Dinner'
  }
];

export const TRUST_BADGES = [
  { id: 'tb1', title: '100% Verified Stays', detail: 'Hand-inspected boutique chalets, riads & resorts', icon: 'shield' },
  { id: 'tb2', title: 'Instant WhatsApp Desk', detail: 'Real travel architects reachable in minutes', icon: 'whatsapp' },
  { id: 'tb3', title: 'Flexible Date Changes', detail: 'Zero-fee rescheduling up to 14 days prior', icon: 'calendar' },
  { id: 'tb4', title: '4.9★ Rated Experiences', detail: '2,400+ verified international travelers across 6 continents', icon: 'star' }
];

export const DESTINATION_GALLERY_CONTENT = {
  Bali: {
    name: 'Bali',
    heading: 'Experience the Beauty of Bali',
    paragraphs: [
      'Wake up in Bali with no alarm, no emails, just beautiful rice fields and a delicious breakfast.',
      'At SUVVIHAR GLOBAL TOURS, we take care of your hotels, transfers, and travel arrangements so you can relax, explore, and enjoy your Bali holiday without the hassle.'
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
  { id: 'du-1', title: 'Dubai Gallery Photo 1', category: 'Dubai', image: '/images/gallery/dubai/img1.jpeg', width: 612, height: 402 },
  { id: 'du-2', title: 'Dubai Gallery Photo 2', category: 'Dubai', image: '/images/gallery/dubai/img2.jpeg', width: 800, height: 600 },
  { id: 'du-3', title: 'Dubai Gallery Photo 3', category: 'Dubai', image: '/images/gallery/dubai/img3.jpeg', width: 588, height: 441 },
  { id: 'du-4', title: 'Dubai Gallery Photo 4', category: 'Dubai', image: '/images/gallery/dubai/img4.jpeg', width: 640, height: 800 },
  { id: 'du-5', title: 'Dubai Gallery Photo 5', category: 'Dubai', image: '/images/gallery/dubai/img5.jpeg', width: 420, height: 746 },
  { id: 'du-6', title: 'Dubai Gallery Photo 6', category: 'Dubai', image: '/images/gallery/dubai/img6.jpeg', width: 740, height: 493 },
  { id: 'du-7', title: 'Dubai Gallery Photo 7', category: 'Dubai', image: '/images/gallery/dubai/img7.jpeg', width: 415, height: 738 },
  { id: 'du-8', title: 'Dubai Gallery Photo 8', category: 'Dubai', image: '/images/gallery/dubai/img8.jpeg', width: 1500, height: 1000 },
  { id: 'sl-1', title: 'Sri Lanka Gallery Photo 1', category: 'Sri Lanka', image: '/images/gallery/srilanka/img1.jpeg', width: 780, height: 520 },
  { id: 'sl-2', title: 'Sri Lanka Gallery Photo 2', category: 'Sri Lanka', image: '/images/gallery/srilanka/img2.jpeg', width: 495, height: 619 },
  { id: 'sl-3', title: 'Sri Lanka Gallery Photo 3', category: 'Sri Lanka', image: '/images/gallery/srilanka/img3.jpeg', width: 678, height: 452 },
  { id: 'sl-4', title: 'Sri Lanka Gallery Photo 4', category: 'Sri Lanka', image: '/images/gallery/srilanka/img4.jpeg', width: 736, height: 920 },
  { id: 'sl-5', title: 'Sri Lanka Gallery Photo 5', category: 'Sri Lanka', image: '/images/gallery/srilanka/img5.jpeg', width: 609, height: 360 },
  { id: 'sl-6', title: 'Sri Lanka Gallery Photo 6', category: 'Sri Lanka', image: '/images/gallery/srilanka/img6.jpeg', width: 541, height: 360 },
  { id: 'sl-7', title: 'Sri Lanka Gallery Photo 7', category: 'Sri Lanka', image: '/images/gallery/srilanka/img7.jpeg', width: 609, height: 360 },
  { id: 'th-1', title: 'Thailand Gallery Photo 1', category: 'Thailand', image: '/images/gallery/thailand/img1.jpeg', width: 595, height: 335 },
  { id: 'th-2', title: 'Thailand Gallery Photo 2', category: 'Thailand', image: '/images/gallery/thailand/img2.jpeg', width: 750, height: 946 },
  { id: 'th-3', title: 'Thailand Gallery Photo 3', category: 'Thailand', image: '/images/gallery/thailand/img3.jpeg', width: 612, height: 412 },
  { id: 'th-4', title: 'Thailand Gallery Photo 4', category: 'Thailand', image: '/images/gallery/thailand/img4.jpeg', width: 612, height: 407 },
  { id: 'th-5', title: 'Thailand Gallery Photo 5', category: 'Thailand', image: '/images/gallery/thailand/img5.jpeg', width: 540, height: 360 },
  { id: 'th-6', title: 'Thailand Gallery Photo 6', category: 'Thailand', image: '/images/gallery/thailand/img6.jpeg', width: 500, height: 834 },
  { id: 'ba-1', title: 'Bali Gallery Photo 1', category: 'Bali', image: '/images/gallery/bali/img1.jpeg', width: 1066, height: 1600 },
  { id: 'ba-2', title: 'Bali Gallery Photo 2', category: 'Bali', image: '/images/gallery/bali/img2.jpeg', width: 740, height: 493 },
  { id: 'ba-3', title: 'Bali Gallery Photo 3', category: 'Bali', image: '/images/gallery/bali/img3.jpeg', width: 800, height: 544 },
  { id: 'ba-4', title: 'Bali Gallery Photo 4', category: 'Bali', image: '/images/gallery/bali/img4.jpeg', width: 541, height: 360 },
  { id: 'ba-5', title: 'Bali Gallery Photo 5', category: 'Bali', image: '/images/gallery/bali/img5.jpeg', width: 804, height: 1428 },
  { id: 'ba-6', title: 'Bali Gallery Photo 6', category: 'Bali', image: '/images/gallery/bali/img6.jpeg', width: 625, height: 350 },
  { id: 'ba-7', title: 'Bali Gallery Photo 7', category: 'Bali', image: '/images/gallery/bali/img7.jpeg', width: 500, height: 375 },
  { id: 'ba-8', title: 'Bali Gallery Photo 8', category: 'Bali', image: '/images/gallery/bali/img8.jpeg', width: 541, height: 360 },
  { id: 'ba-9', title: 'Bali Gallery Photo 9', category: 'Bali', image: '/images/gallery/bali/img9.jpeg', width: 736, height: 1104 },
  { id: 'ba-10', title: 'Bali Gallery Photo 10', category: 'Bali', image: '/images/gallery/bali/img10.jpeg', width: 612, height: 407 },
  { id: 'vn-1', title: 'Vietnam Gallery Photo 1', category: 'Vietnam', image: '/images/gallery/vietnam/img1.jpeg', width: 1600, height: 979 },
  { id: 'vn-2', title: 'Vietnam Gallery Photo 2', category: 'Vietnam', image: '/images/gallery/vietnam/img2.jpeg', width: 678, height: 453 },
  { id: 'vn-3', title: 'Vietnam Gallery Photo 3', category: 'Vietnam', image: '/images/gallery/vietnam/img3.jpeg', width: 640, height: 479 },
  { id: 'vn-4', title: 'Vietnam Gallery Photo 4', category: 'Vietnam', image: '/images/gallery/vietnam/img4.jpeg', width: 1280, height: 720 },
  { id: 'vn-5', title: 'Vietnam Gallery Photo 5', category: 'Vietnam', image: '/images/gallery/vietnam/img5.jpeg', width: 612, height: 408 },
  { id: 'vn-6', title: 'Vietnam Gallery Photo 6', category: 'Vietnam', image: '/images/gallery/vietnam/img6.jpeg', width: 1500, height: 876 },
  { id: 'vn-7', title: 'Vietnam Gallery Photo 7', category: 'Vietnam', image: '/images/gallery/vietnam/img7.jpeg', width: 800, height: 544 },
  { id: 'np-1', title: 'Nepal Gallery Photo 1', category: 'Nepal', image: '/images/gallery/nepal/img1.jpeg', width: 588, height: 366 },
  { id: 'np-2', title: 'Nepal Gallery Photo 2', category: 'Nepal', image: '/images/gallery/nepal/img2.jpeg', width: 479, height: 640 },
  { id: 'np-3', title: 'Nepal Gallery Photo 3', category: 'Nepal', image: '/images/gallery/nepal/img3.jpeg', width: 588, height: 366 },
  { id: 'np-4', title: 'Nepal Gallery Photo 4', category: 'Nepal', image: '/images/gallery/nepal/img4.jpeg', width: 479, height: 640 },
  { id: 'np-5', title: 'Nepal Gallery Photo 5', category: 'Nepal', image: '/images/gallery/nepal/img5.jpeg', width: 300, height: 450 },
  { id: 'np-6', title: 'Nepal Gallery Photo 6', category: 'Nepal', image: '/images/gallery/nepal/img6.jpeg', width: 387, height: 516 }
];

export const FAQ_ITEMS = [
  {
    id: 'faq1',
    question: 'How do I book the upcoming December 20 Manali Trip?',
    answer: 'Click Book Now on the Upcoming Trips bar or message our international desk on WhatsApp (+91 70133 92123). Our travel curators arrange your heated chalet, airport transfers, and Solang Valley excursions within minutes.'
  },
  {
    id: 'faq2',
    question: 'Can I customize multi-destination packages or departure dates?',
    answer: 'Yes. Every SUVVIHAR GLOBAL TOURS trip and multi-country package can be tailored around your preferred countries, cabin class, hotel tier, and group size—whether solo, couple, family, or corporate retreat.'
  },
  {
    id: 'faq3',
    question: 'What is included in SUVVIHAR GLOBAL TOURS trip prices?',
    answer: 'All listed starting prices cover handpicked boutique accommodation, private airport/station transfers, curated cultural excursions, and 24/7 live WhatsApp & concierge support. International flights can be bundled on request.'
  },
  {
    id: 'faq4',
    question: 'What is your rescheduling and cancellation flexibility?',
    answer: 'We offer zero-fee date rescheduling up to 14 days before departure on most international land and rail packages, along with transparent airline fare rules for global flight itineraries.'
  },
  {
    id: 'faq5',
    question: 'Do you assist with visas, travel insurance, and local guides?',
    answer: 'Yes. Our international travel architects provide end-to-end visa documentation guidance, global travel protection options, and vetted local curators across 48+ destinations worldwide.'
  }
];

export const TESTIMONIALS = [
  {
    id: 't1',
    quote:
      'Watching sunrise hit the Matterhorn from our Glacier Express dome, then stepping onto a private Positano Riva boat three days later—SUVVIHAR GLOBAL TOURS choreographed every window seamlessly.',
    author: 'Elena & Marcus Vance',
    trip: 'Grand Alpine Rail & Amalfi Riviera',
    origin: 'New York, USA'
  },
  {
    id: 't2',
    quote:
      'Having private dawn entry to Kyoto’s oldest pagoda while mist lingered over the cedars felt like stepping inside a living painting. Their local curator knew every hidden craft studio.',
    author: 'Dr. Arjun Mehta',
    trip: 'Imperial Kyoto & Sacred Horizons',
    origin: 'London, UK'
  },
  {
    id: 't3',
    quote:
      'From our seaplane descent into Baa Atoll to the private aurora alert in Reykjavik on our next trip, SUVVIHAR GLOBAL TOURS makes the entire planet feel wonderfully close and effortless.',
    author: 'Claire Laurent',
    trip: 'Baa Atoll & Arctic Aurora',
    origin: 'Paris, France'
  }
];
