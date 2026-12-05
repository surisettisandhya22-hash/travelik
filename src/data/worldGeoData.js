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

export const GLOBE_HUBS = [
  { id: 'manali', name: 'Manali', city: 'Kullu & Solang', country: 'India', lat: 32.24, lon: 77.19, region: 'Asia', code: 'KUU' },
  { id: 'zermatt', name: 'Swiss Alps', city: 'Zermatt', country: 'Switzerland', lat: 46.02, lon: 7.75, region: 'Europe', code: 'ZRH' },
  { id: 'santorini', name: 'Santorini', city: 'Oia', country: 'Greece', lat: 36.46, lon: 25.37, region: 'Europe', code: 'JTR' },
  { id: 'amalfi', name: 'Amalfi Coast', city: 'Positano', country: 'Italy', lat: 40.63, lon: 14.48, region: 'Europe', code: 'NAP' },
  { id: 'iceland', name: 'Reykjavik', city: 'Vik & Lagoon', country: 'Iceland', lat: 64.14, lon: -21.94, region: 'Expedition', code: 'KEF' },
  { id: 'kyoto', name: 'Kyoto', city: 'Higashiyama', country: 'Japan', lat: 35.01, lon: 135.77, region: 'Asia', code: 'KIX' },
  { id: 'maldives', name: 'Maldives', city: 'Baa Atoll', country: 'Maldives', lat: 5.11, lon: 73.07, region: 'Islands', code: 'MLE' },
  { id: 'marrakech', name: 'Marrakech', city: 'Atlas & Sahara', country: 'Morocco', lat: 31.63, lon: -7.98, region: 'Expedition', code: 'RAK' },
  { id: 'patagonia', name: 'Patagonia', city: 'Torres del Paine', country: 'Chile', lat: -50.94, lon: -73.40, region: 'Expedition', code: 'PNT' },
  { id: 'newyork', name: 'New York', city: 'Manhattan Hub', country: 'USA', lat: 40.71, lon: -74.01, region: 'Hub', code: 'JFK' },
  { id: 'dubai', name: 'Dubai', city: 'Skyline Hub', country: 'UAE', lat: 25.20, lon: 55.27, region: 'Hub', code: 'DXB' }
];

export const FLIGHT_ROUTES = [
  { id: 'r0', from: 'dubai', to: 'manali', duration: '4h 15m', distance: '2,290 km', aircraft: 'Himalayan Charter + SUV', price: '$690' },
  { id: 'r1', from: 'newyork', to: 'iceland', duration: '5h 40m', distance: '4,210 km', aircraft: 'Dreamliner 787-9', price: '$1,480' },
  { id: 'r2', from: 'iceland', to: 'zermatt', duration: '3h 35m', distance: '2,390 km', aircraft: 'Airbus A350', price: '$1,120' },
  { id: 'r3', from: 'zermatt', to: 'amalfi', duration: '1h 35m', distance: '840 km', aircraft: 'Alpine Express + Jet', price: '$790' },
  { id: 'r4', from: 'amalfi', to: 'santorini', duration: '1h 55m', distance: '1,090 km', aircraft: 'Private Charter', price: '$960' },
  { id: 'r5', from: 'santorini', to: 'dubai', duration: '4h 15m', distance: '3,080 km', aircraft: 'Emirates First', price: '$1,840' },
  { id: 'r6', from: 'dubai', to: 'maldives', duration: '4h 10m', distance: '3,040 km', aircraft: 'Seaplane Transfer', price: '$2,150' },
  { id: 'r7', from: 'maldives', to: 'kyoto', duration: '9h 20m', distance: '7,410 km', aircraft: 'ANA Suite Class', price: '$2,890' },
  { id: 'r8', from: 'newyork', to: 'patagonia', duration: '11h 15m', distance: '9,180 km', aircraft: 'Polar Charter', price: '$3,140' },
  { id: 'r9', from: 'manali', to: 'kyoto', duration: '7h 45m', distance: '5,480 km', aircraft: 'Silk Sky Corridor', price: '$1,790' }
];
