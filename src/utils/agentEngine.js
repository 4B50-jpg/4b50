import { DESTINATIONS } from '../data/destinations.js';

const EARTH_RADIUS_KM = 6371;
const CRUISE_SPEED_KMH = 840;
const CO2_KG_PER_KM = 0.115;

export function getDestinationById(id) {
  return DESTINATIONS.find((d) => d.id === id) || null;
}

export function haversineKm(a, b) {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLon = toRad(b.lon - a.lon);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);

  const sinDLat = Math.sin(dLat / 2);
  const sinDLon = Math.sin(dLon / 2);
  const h = sinDLat * sinDLat + Math.cos(lat1) * Math.cos(lat2) * sinDLon * sinDLon;
  return Math.round(2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(h)));
}

/**
 * Orders stops in an around-the-world circumnavigation sequence (eastbound or westbound)
 * starting from `origin` and returning to `origin`.
 */
export function optimizeRtwRoute(originId, stopIds, direction = 'eastbound') {
  const origin = getDestinationById(originId) || DESTINATIONS[0];
  const uniqueStops = [];
  const seen = new Set([origin.id]);

  for (const id of stopIds) {
    if (!seen.has(id)) {
      const dest = getDestinationById(id);
      if (dest) {
        seen.add(id);
        uniqueStops.push(dest);
      }
    }
  }

  const normalizeOffset = (lon) => {
    const raw = direction === 'eastbound' ? lon - origin.lon : origin.lon - lon;
    return ((raw % 360) + 360) % 360;
  };

  const orderedStops = [...uniqueStops].sort(
    (a, b) => normalizeOffset(a.lon) - normalizeOffset(b.lon)
  );

  const fullLoop = [origin, ...orderedStops, origin];
  const legs = [];
  let totalDistanceKm = 0;

  for (let i = 0; i < fullLoop.length - 1; i++) {
    const from = fullLoop[i];
    const to = fullLoop[i + 1];
    const distanceKm = haversineKm(from, to);
    const flightHours = Number((distanceKm / CRUISE_SPEED_KMH + 0.6).toFixed(1));
    const estFlightUsd = Math.round(95 + distanceKm * 0.082);
    totalDistanceKm += distanceKm;
    legs.push({
      legNumber: i + 1,
      from,
      to,
      distanceKm,
      flightHours,
      estFlightUsd
    });
  }

  const totalFlightHours = Number(
    legs.reduce((sum, leg) => sum + leg.flightHours, 0).toFixed(1)
  );
  const totalFlightCostUsd = legs.reduce((sum, leg) => sum + leg.estFlightUsd, 0);
  const continentsCovered = new Set([origin, ...orderedStops].map((d) => d.continent));

  return {
    origin,
    stops: orderedStops,
    legs,
    totalDistanceKm,
    totalFlightHours,
    totalFlightCostUsd,
    co2Kg: Math.round(totalDistanceKm * CO2_KG_PER_KM),
    continentsCount: continentsCovered.size,
    continents: Array.from(continentsCovered)
  };
}

/**
 * Parses a natural-language user prompt into structured trip parameters.
 */
export function parseTravelPrompt(promptText, fallbackOriginId = 'mumbai') {
  const text = (promptText || '').trim();
  const lower = text.toLowerCase();

  // Extract total days
  let totalDays = 21;
  const dayMatch = lower.match(/(\d{1,3})\s*(?:days?|nights?)/);
  const weekMatch = lower.match(/(\d{1,2})\s*weeks?/);
  if (dayMatch) {
    totalDays = Math.min(90, Math.max(4, parseInt(dayMatch[1], 10)));
  } else if (weekMatch) {
    totalDays = Math.min(90, Math.max(4, parseInt(weekMatch[1], 10) * 7));
  }

  // Extract travel style
  let style = 'balanced';
  if (/(budget|cheap|backpack|economical|shoestring)/.test(lower)) {
    style = 'budget';
  } else if (/(luxury|5-star|five star|honeymoon|first class|vip|premium)/.test(lower)) {
    style = 'luxury';
  }

  // Extract direction
  const direction = /westbound|west/.test(lower) ? 'westbound' : 'eastbound';

  // Extract budget in USD if mentioned
  let targetBudgetUsd = null;
  const usdMatch = lower.match(/\$\s*([\d,]+)/) || lower.match(/([\d,]+)\s*usd/);
  if (usdMatch) {
    targetBudgetUsd = parseInt(usdMatch[1].replace(/,/g, ''), 10);
  }

  // Match cities mentioned in prompt
  const aliases = {
    'new york': 'newyork',
    nyc: 'newyork',
    'mexico city': 'mexicocity',
    'cape town': 'capetown',
    'san francisco': 'sanfrancisco',
    sf: 'sanfrancisco',
    'new delhi': 'delhi',
    delhi: 'delhi',
    'machu picchu': 'cusco',
    cusco: 'cusco',
    'rio de janeiro': 'rio',
    rio: 'rio'
  };

  let originId = fallbackOriginId;
  const fromMatch = lower.match(/\bfrom\s+([a-z\s]{3,20}?)(?:\s+(?:to|visiting|under|for|in|around|with)|$)/);
  if (fromMatch) {
    const candidate = fromMatch[1].trim();
    const matchedOrigin =
      DESTINATIONS.find(
        (d) =>
          d.city.toLowerCase() === candidate ||
          d.country.toLowerCase() === candidate ||
          d.iata.toLowerCase() === candidate
      ) ||
      (aliases[candidate] ? getDestinationById(aliases[candidate]) : null);
    if (matchedOrigin) {
      originId = matchedOrigin.id;
    }
  }

  const matchedStops = [];
  for (const [alias, id] of Object.entries(aliases)) {
    if (lower.includes(alias) && id !== originId && !matchedStops.includes(id)) {
      matchedStops.push(id);
    }
  }
  for (const dest of DESTINATIONS) {
    const cityLower = dest.city.toLowerCase();
    const countryLower = dest.country.toLowerCase();
    if (
      (lower.includes(cityLower) || lower.includes(countryLower)) &&
      dest.id !== originId &&
      !matchedStops.includes(dest.id)
    ) {
      matchedStops.push(dest.id);
    }
  }

  // Ensure a rich around-the-world set if user didn't name enough stops
  const defaultStops = ['dubai', 'paris', 'newyork', 'tokyo', 'sydney'].filter(
    (id) => id !== originId
  );
  const stopIds = matchedStops.length >= 2 ? matchedStops : [...new Set([...matchedStops, ...defaultStops])].slice(0, 5);

  return {
    originId,
    stopIds,
    totalDays,
    style,
    direction,
    targetBudgetUsd
  };
}

/**
 * Generates a full day-by-day itinerary, budget breakdown, and packing checklist.
 */
export function buildTravelPlan({
  originId = 'mumbai',
  stopIds = ['dubai', 'paris', 'newyork', 'tokyo', 'singapore'],
  totalDays = 21,
  style = 'balanced',
  direction = 'eastbound',
  passport = 'IN',
  targetBudgetUsd = null
}) {
  const route = optimizeRtwRoute(originId, stopIds, direction);
  const stops = route.stops;
  const safeDays = Math.max(stops.length || 1, totalDays);

  // Allocate days evenly with remainder distributed to earlier major stops
  const baseDays = stops.length > 0 ? Math.floor(safeDays / stops.length) : 0;
  let extraDays = stops.length > 0 ? safeDays % stops.length : 0;

  let currentDay = 1;
  let groundCostUsd = 0;

  const stopPlans = stops.map((stop, idx) => {
    const allocatedDays = Math.max(1, baseDays + (extraDays > 0 ? 1 : 0));
    if (extraDays > 0) extraDays -= 1;

    const dailyRate = stop.avgDailyUsd[style] || stop.avgDailyUsd.balanced;
    const stopGroundCost = dailyRate * allocatedDays;
    groundCostUsd += stopGroundCost;

    const days = [];
    for (let d = 0; d < allocatedDays; d++) {
      const highlight = stop.highlights[d % stop.highlights.length];
      days.push({
        dayNumber: currentDay,
        localDay: d + 1,
        title:
          d === 0
            ? `Arrive in ${stop.city} (${stop.iata}) & Local Orientation`
            : d === allocatedDays - 1 && allocatedDays > 1
              ? `${stop.city} Signature Finale & Departure Prep`
              : `${stop.city} Deep-Dive Exploration`,
        morning: d === 0 ? `Airport arrival via ${stop.iata}, hotel check-in, and neighborhood coffee walk.` : highlight,
        afternoon:
          d === 0
            ? highlight
            : `Explore iconic districts and local markets (${stop.bestMonths} peak season tips).`,
        evening: `Dinner featuring ${stop.food.split(',')[0].trim()} and evening skyline stroll.`,
        transitTip: stop.transitTip
      });
      currentDay += 1;
    }

    return {
      order: idx + 1,
      stop,
      allocatedDays,
      dailyRateUsd: dailyRate,
      stopGroundCostUsd: stopGroundCost,
      visaRequirement: stop.visaFor[passport] || 'Check Embassy',
      days
    };
  });

  const totalEstimatedCostUsd = route.totalFlightCostUsd + groundCostUsd;
  const withinBudget = targetBudgetUsd ? totalEstimatedCostUsd <= targetBudgetUsd : null;

  // Climate-aware packing checklist
  const climates = new Set(stops.map((s) => s.climate));
  const packingList = [
    { id: 'pack-passport', item: 'Passport (6+ months validity) & printed visa/ETA copies', category: 'Documents' },
    { id: 'pack-cards', item: 'Zero-FX travel card + backup debit card + $150 emergency cash', category: 'Documents' },
    { id: 'pack-adapter', item: 'Universal GaN power adapter (Type A/C/G/I) & 20,000mAh power bank', category: 'Tech' },
    { id: 'pack-esim', item: 'Global eSIM plan + offline Google Maps downloaded for each hub', category: 'Tech' },
    { id: 'pack-meds', item: 'Travel pharmacy kit (electrolytes, pain relief, motion sickness)', category: 'Health' },
    { id: 'pack-shoes', item: 'Broken-in all-day walking sneakers + packable daypack', category: 'Apparel' }
  ];

  if (climates.has('cold')) {
    packingList.push(
      { id: 'pack-thermal', item: 'Thermal base layers, insulated puffer jacket & beanie', category: 'Cold Weather' },
      { id: 'pack-waterproof', item: 'Waterproof shell & wool socks for high-latitude stops', category: 'Cold Weather' }
    );
  }
  if (climates.has('tropical') || climates.has('arid')) {
    packingList.push(
      { id: 'pack-sun', item: 'SPF 50+ reef-safe sunscreen, polarized sunglasses & linen shirts', category: 'Warm Weather' },
      { id: 'pack-bottle', item: 'Insulated reusable water bottle & electrolyte packets', category: 'Warm Weather' }
    );
  }

  return {
    route,
    style,
    passport,
    totalDays: safeDays,
    targetBudgetUsd,
    budget: {
      flightsUsd: route.totalFlightCostUsd,
      groundUsd: groundCostUsd,
      totalUsd: totalEstimatedCostUsd,
      perDayUsd: Math.round(totalEstimatedCostUsd / safeDays),
      withinBudget
    },
    stopPlans,
    packingList
  };
}

export function formatPlanAsMarkdown(plan) {
  const { route, budget, stopPlans, passport, totalDays, style } = plan;
  const lines = [
    `# AtlasAgent — Around-the-World Itinerary`,
    ``,
    `- **Origin:** ${route.origin.city}, ${route.origin.country} (${route.origin.iata})`,
    `- **Total Duration:** ${totalDays} days (${style} tier)`,
    `- **Passport:** ${passport}`,
    `- **Total Distance:** ${route.totalDistanceKm.toLocaleString()} km (${route.continentsCount} continents)`,
    `- **Estimated Flights:** $${budget.flightsUsd.toLocaleString()} (${route.totalFlightHours} hrs total air time)`,
    `- **Estimated Ground & Stays:** $${budget.groundUsd.toLocaleString()}`,
    `- **Total Estimated Budget:** $${budget.totalUsd.toLocaleString()} (~$${budget.perDayUsd}/day)`,
    ``,
    `## Flight Route`,
    ...route.legs.map(
      (leg) =>
        `${leg.legNumber}. **${leg.from.city} (${leg.from.iata}) → ${leg.to.city} (${leg.to.iata})** — ${leg.distanceKm.toLocaleString()} km (~${leg.flightHours}h, est. $${leg.estFlightUsd})`
    ),
    ``,
    `## Stop-by-Stop Day Plan`
  ];

  for (const sp of stopPlans) {
    lines.push(
      ``,
      `### ${sp.order}. ${sp.stop.city}, ${sp.stop.country} (${sp.allocatedDays} days | Visa: ${sp.visaRequirement})`
    );
    for (const day of sp.days) {
      lines.push(
        `- **Day ${day.dayNumber} — ${day.title}**`,
        `  - Morning: ${day.morning}`,
        `  - Afternoon: ${day.afternoon}`,
        `  - Evening: ${day.evening}`
      );
    }
  }

  return lines.join('\n');
}
