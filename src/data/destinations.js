export const PASSPORTS = [
  { code: 'IN', label: 'India (IN)' },
  { code: 'US', label: 'United States (US)' },
  { code: 'UK', label: 'United Kingdom (UK)' },
  { code: 'EU', label: 'European Union (EU)' },
  { code: 'AU', label: 'Australia (AU)' }
];

export const DESTINATIONS = [
  {
    id: 'mumbai',
    city: 'Mumbai',
    country: 'India',
    continent: 'Asia',
    iata: 'BOM',
    lat: 19.076,
    lon: 72.8777,
    currency: 'INR',
    climate: 'tropical',
    avgDailyUsd: { budget: 45, balanced: 110, luxury: 310 },
    bestMonths: 'Nov – Feb',
    highlights: [
      'Sunrise walk at Gateway of India & Colaba Causeway',
      'Elephanta Caves ferry & heritage architecture tour',
      'Marine Drive sunset & Bandra street art trail'
    ],
    food: 'Vada Pav, Pav Bhaji, Bombay Duck curry, Irani chai',
    transitTip: 'Use Mumbai Metro + Uber/Ola; avoid peak suburban rail hours (8–11 AM).',
    visaFor: { IN: 'Home Country', US: 'e-Visa', UK: 'e-Visa', EU: 'e-Visa', AU: 'e-Visa' }
  },
  {
    id: 'delhi',
    city: 'New Delhi',
    country: 'India',
    continent: 'Asia',
    iata: 'DEL',
    lat: 28.6139,
    lon: 77.209,
    currency: 'INR',
    climate: 'arid',
    avgDailyUsd: { budget: 40, balanced: 100, luxury: 290 },
    bestMonths: 'Oct – Mar',
    highlights: [
      'Humayun’s Tomb & Qutub Minar heritage circuit',
      'Old Delhi rickshaw ride through Chandni Chowk',
      'Day excursion to Taj Mahal in Agra via Gatimaan Express'
    ],
    food: 'Chole Bhature, Paranthe Wali Gali, Butter Chicken, Jalebi',
    transitTip: 'Delhi Metro Airport Express connects T3 to New Delhi in 20 minutes.',
    visaFor: { IN: 'Home Country', US: 'e-Visa', UK: 'e-Visa', EU: 'e-Visa', AU: 'e-Visa' }
  },
  {
    id: 'dubai',
    city: 'Dubai',
    country: 'UAE',
    continent: 'Asia',
    iata: 'DXB',
    lat: 25.2048,
    lon: 55.2708,
    currency: 'AED',
    climate: 'arid',
    avgDailyUsd: { budget: 95, balanced: 210, luxury: 580 },
    bestMonths: 'Nov – Mar',
    highlights: [
      'Burj Khalifa At The Top & Dubai Fountain evening show',
      'Al Fahidi Historical Neighbourhood & Dubai Creek abra crossing',
      'Red dunes desert safari & stargazing camp'
    ],
    food: 'Shawarma, Luqaimat, Machboos, Arabic coffee',
    transitTip: 'Grab a silver Nol card for Dubai Metro, trams, and water buses.',
    visaFor: { IN: 'e-Visa / VOA*', US: 'Visa-Free', UK: 'Visa-Free', EU: 'Visa-Free', AU: 'Visa-Free' }
  },
  {
    id: 'bangkok',
    city: 'Bangkok',
    country: 'Thailand',
    continent: 'Asia',
    iata: 'BKK',
    lat: 13.7563,
    lon: 100.5018,
    currency: 'THB',
    climate: 'tropical',
    avgDailyUsd: { budget: 45, balanced: 105, luxury: 300 },
    bestMonths: 'Nov – Feb',
    highlights: [
      'Grand Palace, Wat Pho & Chao Phraya river ferry to Wat Arun',
      'Chatuchak Weekend Market & Yaowarat Chinatown night tour',
      'Jim Thompson House & rooftop skyline dining'
    ],
    food: 'Pad Thai, Som Tum, Mango Sticky Rice, Boat Noodles',
    transitTip: 'BTS Skytrain + MRT + Chao Phraya express boat beat Bangkok traffic.',
    visaFor: { IN: 'Visa-Free', US: 'Visa-Free', UK: 'Visa-Free', EU: 'Visa-Free', AU: 'Visa-Free' }
  },
  {
    id: 'singapore',
    city: 'Singapore',
    country: 'Singapore',
    continent: 'Asia',
    iata: 'SIN',
    lat: 1.3521,
    lon: 103.8198,
    currency: 'SGD',
    climate: 'tropical',
    avgDailyUsd: { budget: 95, balanced: 195, luxury: 490 },
    bestMonths: 'Feb – Aug',
    highlights: [
      'Gardens by the Bay Cloud Forest & Supertree light show',
      'Kampong Glam, Little India & Chinatown cultural walk',
      'Jewel Changi Rain Vortex & Sentosa coastal trail'
    ],
    food: 'Hainanese Chicken Rice, Laksa, Chili Crab, Kaya Toast',
    transitTip: 'Tap any contactless card directly at MRT and bus fare gates.',
    visaFor: { IN: 'e-Visa Required', US: 'Visa-Free', UK: 'Visa-Free', EU: 'Visa-Free', AU: 'Visa-Free' }
  },
  {
    id: 'tokyo',
    city: 'Tokyo',
    country: 'Japan',
    continent: 'Asia',
    iata: 'TYO',
    lat: 35.6762,
    lon: 139.6503,
    currency: 'JPY',
    climate: 'temperate',
    avgDailyUsd: { budget: 90, balanced: 185, luxury: 480 },
    bestMonths: 'Mar – May, Oct – Nov',
    highlights: [
      'Senso-ji Temple in Asakusa & Meiji Jingu forest shrine',
      'Shibuya Crossing, Harajuku & Shinjuku Omoide Yokocho',
      'TeamLab Planets digital art & Tsukiji Outer Market morning walk'
    ],
    food: 'Ramen, Tsukiji sushi, Matcha sweets, Izakaya yakitori',
    transitTip: 'Load a digital Suica/Pasmo in Apple/Google Wallet for seamless rail travel.',
    visaFor: { IN: 'e-Visa Required', US: 'Visa-Free', UK: 'Visa-Free', EU: 'Visa-Free', AU: 'Visa-Free' }
  },
  {
    id: 'sydney',
    city: 'Sydney',
    country: 'Australia',
    continent: 'Oceania',
    iata: 'SYD',
    lat: -33.8688,
    lon: 151.2093,
    currency: 'AUD',
    climate: 'temperate',
    avgDailyUsd: { budget: 105, balanced: 215, luxury: 520 },
    bestMonths: 'Sep – Nov, Mar – May',
    highlights: [
      'Sydney Opera House & Circular Quay Harbour Bridge walk',
      'Bondi to Coogee coastal cliff trail',
      'Manly Ferry across Sydney Harbour & The Rocks'
    ],
    food: 'Flat White coffee, Sydney rock oysters, Fish & chips, Meat pies',
    transitTip: 'Opal contactless tap works on ferries, trains, and light rail with daily caps.',
    visaFor: { IN: 'e-Visa Required', US: 'ETA (App)', UK: 'eVisitor', EU: 'eVisitor', AU: 'Home Country' }
  },
  {
    id: 'istanbul',
    city: 'Istanbul',
    country: 'Turkey',
    continent: 'Europe',
    iata: 'IST',
    lat: 41.0082,
    lon: 28.9784,
    currency: 'TRY',
    climate: 'temperate',
    avgDailyUsd: { budget: 60, balanced: 135, luxury: 340 },
    bestMonths: 'Apr – Jun, Sep – Oct',
    highlights: [
      'Hagia Sophia, Blue Mosque & Basilica Cistern in Sultanahmet',
      'Bosphorus sunset ferry between Europe and Asia',
      'Grand Bazaar, Spice Bazaar & Karakoy cafe alleys'
    ],
    food: 'Simit, Iskender Kebab, Baklava, Turkish breakfast & tea',
    transitTip: 'Get an Istanbulkart for trams, Marmaray undersea rail, and public ferries.',
    visaFor: { IN: 'Sticker / Conditional e-Visa', US: 'Visa-Free', UK: 'Visa-Free', EU: 'Visa-Free', AU: 'e-Visa' }
  },
  {
    id: 'cairo',
    city: 'Cairo',
    country: 'Egypt',
    continent: 'Africa',
    iata: 'CAI',
    lat: 30.0444,
    lon: 31.2357,
    currency: 'EGP',
    climate: 'arid',
    avgDailyUsd: { budget: 45, balanced: 110, luxury: 290 },
    bestMonths: 'Oct – Apr',
    highlights: [
      'Giza Plateau Pyramids, Great Sphinx & Grand Egyptian Museum',
      'Khan el-Khalili historic bazaar & Al-Muizz Street walk',
      'Nile felucca sunset sail & Citadel of Saladin'
    ],
    food: 'Koshari, Ful Medames, Taameya, Mint tea',
    transitTip: 'Use Uber/Careem for transparent fares and book Giza entry online ahead.',
    visaFor: { IN: 'e-Visa / Visa Required', US: 'Visa on Arrival', UK: 'Visa on Arrival', EU: 'Visa on Arrival', AU: 'Visa on Arrival' }
  },
  {
    id: 'capetown',
    city: 'Cape Town',
    country: 'South Africa',
    continent: 'Africa',
    iata: 'CPT',
    lat: -33.9249,
    lon: 18.4241,
    currency: 'ZAR',
    climate: 'temperate',
    avgDailyUsd: { budget: 65, balanced: 150, luxury: 390 },
    bestMonths: 'Nov – Mar',
    highlights: [
      'Table Mountain aerial cableway & Bo-Kaap colorful streets',
      'Cape Peninsula drive to Boulders Beach penguins & Cape Point',
      'Kirstenbosch Botanical Gardens & V&A Waterfront'
    ],
    food: 'Bobotie, Gatsby sandwich, Cape Malay curry, Rooibos',
    transitTip: 'Use Uber between neighborhoods and check Table Mountain wind status early.',
    visaFor: { IN: 'e-Visa Required', US: 'Visa-Free', UK: 'Visa-Free', EU: 'Visa-Free', AU: 'Visa-Free' }
  },
  {
    id: 'rome',
    city: 'Rome',
    country: 'Italy',
    continent: 'Europe',
    iata: 'ROM',
    lat: 41.9028,
    lon: 12.4964,
    currency: 'EUR',
    climate: 'temperate',
    avgDailyUsd: { budget: 95, balanced: 200, luxury: 500 },
    bestMonths: 'Apr – Jun, Sep – Oct',
    highlights: [
      'Colosseum, Roman Forum & Palatine Hill morning pass',
      'Vatican Museums, Sistine Chapel & St. Peter’s Basilica',
      'Trevi Fountain, Pantheon & Trastevere evening stroll'
    ],
    food: 'Cacio e Pepe, Carbonara, Supplì, Artisanal Gelato',
    transitTip: 'Reserve Colosseum & Vatican timed tickets 3–4 weeks ahead; walk the centro.',
    visaFor: { IN: 'Schengen Visa', US: 'Visa-Free / ETIAS', UK: 'Visa-Free / ETIAS', EU: 'Freedom of Movement', AU: 'Visa-Free / ETIAS' }
  },
  {
    id: 'paris',
    city: 'Paris',
    country: 'France',
    continent: 'Europe',
    iata: 'PAR',
    lat: 48.8566,
    lon: 2.3522,
    currency: 'EUR',
    climate: 'temperate',
    avgDailyUsd: { budget: 110, balanced: 230, luxury: 590 },
    bestMonths: 'Apr – Jun, Sep – Oct',
    highlights: [
      'Louvre Museum, Tuileries Garden & Musée d’Orsay',
      'Montmartre Sacré-Cœur climb & Le Marais courtyard walk',
      'Seine River twilight cruise & Eiffel Tower Champ de Mars'
    ],
    food: 'Croissants, Steak Frites, Falafel in Le Marais, Macarons',
    transitTip: 'Buy Navigo Easy or mobile tickets for Metro; RER B links CDG to central Paris.',
    visaFor: { IN: 'Schengen Visa', US: 'Visa-Free / ETIAS', UK: 'Visa-Free / ETIAS', EU: 'Freedom of Movement', AU: 'Visa-Free / ETIAS' }
  },
  {
    id: 'london',
    city: 'London',
    country: 'United Kingdom',
    continent: 'Europe',
    iata: 'LON',
    lat: 51.5072,
    lon: -0.1276,
    currency: 'GBP',
    climate: 'temperate',
    avgDailyUsd: { budget: 115, balanced: 240, luxury: 610 },
    bestMonths: 'May – Sep',
    highlights: [
      'British Museum, Covent Garden & South Bank Thames walk',
      'Tower of London, Borough Market & Sky Garden views',
      'West End theatre night & Notting Hill / Hyde Park'
    ],
    food: 'Borough Market street eats, Fish & Chips, Sunday Roast, Dishoom',
    transitTip: 'Tap contactless card on Tube & buses with automatic Zone 1–2 daily fare cap.',
    visaFor: { IN: 'UK Standard Visa', US: 'UK ETA', UK: 'Home Country', EU: 'UK ETA', AU: 'UK ETA' }
  },
  {
    id: 'reykjavik',
    city: 'Reykjavik',
    country: 'Iceland',
    continent: 'Europe',
    iata: 'KEF',
    lat: 64.1466,
    lon: -21.9426,
    currency: 'ISK',
    climate: 'cold',
    avgDailyUsd: { budget: 135, balanced: 270, luxury: 620 },
    bestMonths: 'Jun – Aug (Midnight Sun), Sep – Mar (Aurora)',
    highlights: [
      'Golden Circle: Thingvellir, Geysir & Gullfoss waterfall',
      'South Coast black sand beaches & Skógafoss',
      'Sky Lagoon geothermal soak & Northern Lights hunt'
    ],
    food: 'Icelandic lamb soup, Rye bread, Fresh Arctic char, Hot dogs',
    transitTip: 'Flybus connects KEF airport (45 min); book small-group ring tours early.',
    visaFor: { IN: 'Schengen Visa', US: 'Visa-Free / ETIAS', UK: 'Visa-Free / ETIAS', EU: 'Freedom of Movement', AU: 'Visa-Free / ETIAS' }
  },
  {
    id: 'newyork',
    city: 'New York',
    country: 'United States',
    continent: 'North America',
    iata: 'NYC',
    lat: 40.7128,
    lon: -74.006,
    currency: 'USD',
    climate: 'temperate',
    avgDailyUsd: { budget: 125, balanced: 265, luxury: 650 },
    bestMonths: 'Apr – Jun, Sep – Nov',
    highlights: [
      'Central Park, The Met & Fifth Avenue architectural walk',
      'Brooklyn Bridge sunrise crossing & DUMBO waterfront',
      'High Line, Chelsea Market & Top of the Rock skyline'
    ],
    food: 'NY Bagels & lox, Dollar slice pizza, Halal carts, Ramen in East Village',
    transitTip: 'Use OMNY contactless tap on the 24/7 Subway (weekly fare cap after 12 rides).',
    visaFor: { IN: 'US B1/B2 Visa', US: 'Home Country', UK: 'ESTA', EU: 'ESTA', AU: 'ESTA' }
  },
  {
    id: 'mexicocity',
    city: 'Mexico City',
    country: 'Mexico',
    continent: 'North America',
    iata: 'MEX',
    lat: 19.4326,
    lon: -99.1332,
    currency: 'MXN',
    climate: 'temperate',
    avgDailyUsd: { budget: 55, balanced: 135, luxury: 360 },
    bestMonths: 'Mar – May, Oct – Nov',
    highlights: [
      'Chapultepec Castle, Anthropology Museum & Roma Norte',
      'Frida Kahlo Museum in Coyoacán & Xochimilco trajineras',
      'Sunrise hot-air balloon or walk at Teotihuacan pyramids'
    ],
    food: 'Tacos al Pastor, Chilaquiles, Tamales, Churros at El Moro',
    transitTip: 'Metrobus + Uber are cheap and reliable; bring cash for street taco stands.',
    visaFor: { IN: 'Visa (Free w/ valid US/UK/Schengen)', US: 'Visa-Free', UK: 'Visa-Free', EU: 'Visa-Free', AU: 'Visa-Free' }
  },
  {
    id: 'rio',
    city: 'Rio de Janeiro',
    country: 'Brazil',
    continent: 'South America',
    iata: 'RIO',
    lat: -22.9068,
    lon: -43.1729,
    currency: 'BRL',
    climate: 'tropical',
    avgDailyUsd: { budget: 65, balanced: 145, luxury: 380 },
    bestMonths: 'May – Oct',
    highlights: [
      'Christ the Redeemer (Corcovado) & Tijuca Forest viewpoints',
      'Sugarloaf Mountain sunset cable car',
      'Copacabana, Ipanema beach walk & Selarón Steps'
    ],
    food: 'Feijoada, Pão de Queijo, Açaí bowls, Churrasco',
    transitTip: 'Use Rio Metro + licensed ride-share apps at night; keep valuables minimal at beaches.',
    visaFor: { IN: 'Visa Required', US: 'e-Visa', UK: 'Visa-Free', EU: 'Visa-Free', AU: 'e-Visa' }
  },
  {
    id: 'cusco',
    city: 'Cusco & Machu Picchu',
    country: 'Peru',
    continent: 'South America',
    iata: 'CUZ',
    lat: -13.5319,
    lon: -71.9675,
    currency: 'PEN',
    climate: 'cold',
    avgDailyUsd: { budget: 55, balanced: 130, luxury: 350 },
    bestMonths: 'May – Sep',
    highlights: [
      'Machu Picchu sunrise circuit via Sacred Valley rail',
      'Cusco Plaza de Armas, San Pedro Market & Sacsayhuamán',
      'Rainbow Mountain (Vinicunca) or Maras Salt Mines'
    ],
    food: 'Ceviche, Lomo Saltado, Rocoto Relleno, Coca tea (for altitude)',
    transitTip: 'Spend 2 days acclimatizing at 3,400m in Sacred Valley/Cusco before hiking.',
    visaFor: { IN: 'Visa Required (Free w/ valid US/Schengen)', US: 'Visa-Free', UK: 'Visa-Free', EU: 'Visa-Free', AU: 'Visa-Free' }
  },
  {
    id: 'sanfrancisco',
    city: 'San Francisco',
    country: 'United States',
    continent: 'North America',
    iata: 'SFO',
    lat: 37.7749,
    lon: -122.4194,
    currency: 'USD',
    climate: 'temperate',
    avgDailyUsd: { budget: 120, balanced: 250, luxury: 590 },
    bestMonths: 'Sep – Nov, Apr – May',
    highlights: [
      'Golden Gate Bridge cycle to Sausalito & Crissy Field',
      'Alcatraz Island ferry & Fisherman’s Wharf sea lions',
      'Chinatown, Cable Cars & Mission District murals'
    ],
    food: 'Mission burritos, Clam chowder sourdough, Dim sum, Tartine bakery',
    transitTip: 'BART connects SFO airport downtown in 30 min; pack a windbreaker year-round.',
    visaFor: { IN: 'US B1/B2 Visa', US: 'Home Country', UK: 'ESTA', EU: 'ESTA', AU: 'ESTA' }
  }
];

export const RTW_PRESETS = [
  {
    id: 'classic-rtw',
    name: 'Classic Around-the-World Loop',
    tagline: '6 Continents • Eastbound Circumnavigation',
    originId: 'mumbai',
    stopIds: ['dubai', 'rome', 'london', 'newyork', 'sanfrancisco', 'tokyo', 'singapore'],
    days: 28,
    style: 'balanced',
    prompt: 'Plan a 28-day classic around-the-world trip from Mumbai covering Dubai, Rome, London, New York, San Francisco, Tokyo, and Singapore'
  },
  {
    id: 'backpacker-circuit',
    name: 'Global Budget Backpacker',
    tagline: 'High-value culture, street food & scenic wonders',
    originId: 'delhi',
    stopIds: ['bangkok', 'istanbul', 'cairo', 'mexicocity', 'cusco', 'tokyo'],
    days: 24,
    style: 'budget',
    prompt: 'Plan a 24-day budget around-the-world trip from New Delhi visiting Bangkok, Istanbul, Cairo, Mexico City, Cusco, and Tokyo'
  },
  {
    id: 'icons-express',
    name: 'Global Icons Express',
    tagline: '2-week power sprint across world capitals',
    originId: 'london',
    stopIds: ['newyork', 'tokyo', 'singapore', 'dubai'],
    days: 14,
    style: 'balanced',
    prompt: 'Plan a 14-day around-the-world express trip from London visiting New York, Tokyo, Singapore, and Dubai'
  },
  {
    id: 'southern-hemisphere',
    name: 'Southern Skies & Continents',
    tagline: 'Africa, South America, Oceania & Asia',
    originId: 'singapore',
    stopIds: ['sydney', 'cusco', 'rio', 'capetown', 'dubai'],
    days: 25,
    style: 'luxury',
    prompt: 'Plan a 25-day luxury southern hemisphere world tour from Singapore visiting Sydney, Cusco, Rio de Janeiro, Cape Town, and Dubai'
  }
];
