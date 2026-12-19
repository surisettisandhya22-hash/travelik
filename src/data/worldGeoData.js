// Simplified continent & major island coastline polygons in [longitude, latitude] degrees.
// Used by the pure HTML5 Canvas 3D Globe renderer for authentic Earth geography.

export const CONTINENT_POLYGONS = [
  // North America
  [
    [-168, 65], [-162, 70], [-140, 70], [-125, 71], [-110, 73], [-95, 74], [-80, 70],
    [-65, 62], [-55, 52], [-64, 44], [-70, 41], [-75, 35], [-81, 30], [-80, 25],
    [-83, 28], [-90, 29], [-97, 26], [-96, 19], [-88, 21], [-84, 15], [-78, 8],
    [-82, 8], [-86, 11], [-92, 14], [-105, 19], [-110, 24], [-117, 32], [-123, 40],
    [-125, 49], [-135, 57], [-150, 60], [-162, 58], [-168, 65]
  ],
  // Greenland
  [
    [-52, 60], [-42, 60], [-22, 70], [-18, 81], [-45, 83], [-68, 77], [-56, 68], [-52, 60]
  ],
  // South America
  [
    [-78, 9], [-72, 12], [-62, 10], [-50, 2], [-35, -6], [-38, -14], [-40, -22],
    [-48, -28], [-53, -34], [-62, -41], [-66, -50], [-68, -55], [-74, -52],
    [-74, -42], [-71, -30], [-70, -18], [-77, -12], [-81, -5], [-78, 2], [-78, 9]
  ],
  // Europe (mainland + Scandinavia)
  [
    [-9, 37], [-9, 43], [-2, 43], [-4, 48], [2, 51], [8, 54], [9, 58],
    [5, 61], [14, 68], [25, 71], [32, 69], [42, 66], [58, 69], [60, 56],
    [48, 46], [38, 45], [29, 41], [23, 37], [18, 40], [15, 38], [12, 42],
    [8, 44], [3, 42], [-5, 36], [-9, 37]
  ],
  // UK & Ireland
  [
    [-6, 50], [1, 51], [0, 54], [-3, 58], [-7, 57], [-6, 52], [-6, 50]
  ],
  // Iceland
  [
    [-24, 64], [-22, 66], [-14, 66], [-14, 64], [-20, 63], [-24, 64]
  ],
  // Africa
  [
    [-6, 36], [10, 37], [15, 32], [25, 32], [33, 31], [38, 22], [43, 12],
    [51, 12], [47, 2], [40, -10], [35, -24], [28, -33], [18, -35],
    [14, -22], [12, -12], [9, 4], [2, 6], [-8, 5], [-17, 15], [-16, 23], [-10, 31], [-6, 36]
  ],
  // Madagascar
  [
    [44, -25], [47, -25], [50, -15], [49, -12], [44, -18], [44, -25]
  ],
  // Asia (mainland + Middle East + India + SE Asia)
  [
    [29, 41], [40, 42], [50, 40], [54, 46], [60, 56], [68, 70], [95, 76],
    [125, 73], [155, 67], [175, 66], [162, 56], [142, 54], [135, 44],
    [128, 35], [121, 31], [118, 24], [109, 20], [108, 12], [103, 2],
    [99, 8], [96, 16], [90, 22], [82, 16], [77, 8], [72, 20],
    [66, 25], [56, 26], [50, 29], [58, 22], [52, 15], [43, 12],
    [38, 22], [35, 31], [35, 36], [27, 37], [29, 41]
  ],
  // Japan
  [
    [130, 32], [135, 34], [140, 36], [142, 41], [145, 44], [141, 45],
    [138, 39], [133, 35], [130, 32]
  ],
  // Indonesia / Borneo / Sumatra
  [
    [95, 5], [104, -2], [106, -6], [114, -8], [116, -3], [110, 1], [100, 1], [95, 5]
  ],
  // Australia
  [
    [114, -22], [122, -17], [131, -12], [136, -12], [142, -11], [146, -18],
    [153, -27], [150, -37], [141, -38], [135, -34], [129, -32], [121, -34],
    [115, -34], [113, -26], [114, -22]
  ],
  // New Zealand
  [
    [167, -46], [173, -41], [178, -37], [174, -35], [171, -42], [167, -46]
  ]
];

export const INDIA_HUB = {
  id: 'india',
  name: 'India',
  city: 'India',
  country: 'India',
  lat: 21.15,
  lon: 79.09,
  region: 'South Asia',
  code: null,
  flag: '🇮🇳',
  countryCode: 'IN',
  isOriginOnly: true
};

export const DESTINATION_HUBS = [
  { id: 'bali', name: 'Bali', city: 'Bali Island', country: 'Indonesia', lat: -8.41, lon: 115.19, region: 'Southeast Asia', code: 'DPS', flag: '🇮🇩', countryCode: 'ID' },
  { id: 'dubai', name: 'Dubai', city: 'Dubai', country: 'UAE', lat: 25.20, lon: 55.27, region: 'Middle East', code: 'DXB', flag: '🇦🇪', countryCode: 'AE' },
  { id: 'srilanka', name: 'Sri Lanka', city: 'Colombo & Hills', country: 'Sri Lanka', lat: 6.93, lon: 79.86, region: 'South Asia', code: 'CMB', flag: '🇱🇰', countryCode: 'LK' },
  { id: 'thailand', name: 'Thailand', city: 'Bangkok & Pattaya', country: 'Thailand', lat: 13.76, lon: 100.50, region: 'Southeast Asia', code: 'BKK', flag: '🇹🇭', countryCode: 'TH' },
  { id: 'vietnam', name: 'Vietnam', city: 'Vietnam', country: 'Vietnam', lat: 21.03, lon: 105.85, region: 'Southeast Asia', code: 'HAN', flag: '🇻🇳', countryCode: 'VN' },
  { id: 'nepal', name: 'Nepal', city: 'Himalayas', country: 'Nepal', lat: 27.72, lon: 85.32, region: 'South Asia', code: 'KTM', flag: '🇳🇵', countryCode: 'NP' }
];

export const FROM_HUBS = [INDIA_HUB];

export const GLOBE_HUBS = [INDIA_HUB, ...DESTINATION_HUBS];

export const FLIGHT_ROUTES = [
  { id: 'in-bali', from: 'india', to: 'bali', duration: 'Custom Plan', distance: 'India → Bali', aircraft: 'Tailored Travel Route', price: 'Enquire' },
  { id: 'in-dubai', from: 'india', to: 'dubai', duration: 'Custom Plan', distance: 'India → Dubai', aircraft: 'Tailored Travel Route', price: 'Enquire' },
  { id: 'in-srilanka', from: 'india', to: 'srilanka', duration: 'Custom Plan', distance: 'India → Sri Lanka', aircraft: 'Tailored Travel Route', price: 'Enquire' },
  { id: 'in-thailand', from: 'india', to: 'thailand', duration: 'Custom Plan', distance: 'India → Thailand', aircraft: 'Tailored Travel Route', price: 'Enquire' },
  { id: 'in-vietnam', from: 'india', to: 'vietnam', duration: 'Custom Plan', distance: 'India → Vietnam', aircraft: 'Tailored Travel Route', price: 'Enquire' },
  { id: 'in-nepal', from: 'india', to: 'nepal', duration: 'Custom Plan', distance: 'India → Nepal', aircraft: 'Tailored Travel Route', price: 'Enquire' }
];
