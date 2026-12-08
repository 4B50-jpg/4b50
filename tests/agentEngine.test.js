import test from 'node:test';
import assert from 'node:assert/strict';
import {
  haversineKm,
  optimizeRtwRoute,
  parseTravelPrompt,
  buildTravelPlan,
  formatPlanAsMarkdown
} from '../src/utils/agentEngine.js';
import { getDestinationById } from '../src/utils/agentEngine.js';

test('haversineKm computes realistic distance between Mumbai and London', () => {
  const bom = getDestinationById('mumbai');
  const lon = getDestinationById('london');
  const km = haversineKm(bom, lon);
  assert.ok(km > 7000 && km < 7400, `Expected ~7200 km, got ${km}`);
});

test('optimizeRtwRoute orders eastbound loop and returns to origin', () => {
  const route = optimizeRtwRoute('mumbai', ['newyork', 'tokyo', 'paris'], 'eastbound');
  assert.equal(route.origin.id, 'mumbai');
  assert.equal(route.stops.length, 3);
  assert.deepEqual(
    route.stops.map((s) => s.id),
    ['tokyo', 'newyork', 'paris']
  );
  assert.equal(route.legs.length, 4);
  assert.equal(route.legs[0].from.id, 'mumbai');
  assert.equal(route.legs[route.legs.length - 1].to.id, 'mumbai');
  assert.ok(route.continentsCount >= 3);
});

test('parseTravelPrompt extracts days, style, budget, origin, and stops', () => {
  const parsed = parseTravelPrompt(
    'Plan a 25 day budget around-the-world trip from Delhi under $4,200 visiting Bangkok, Paris, New York, and Tokyo'
  );
  assert.equal(parsed.originId, 'delhi');
  assert.equal(parsed.totalDays, 25);
  assert.equal(parsed.style, 'budget');
  assert.equal(parsed.targetBudgetUsd, 4200);
  assert.ok(parsed.stopIds.includes('bangkok'));
  assert.ok(parsed.stopIds.includes('paris'));
  assert.ok(parsed.stopIds.includes('newyork'));
  assert.ok(parsed.stopIds.includes('tokyo'));
});

test('buildTravelPlan allocates all days and generates markdown export', () => {
  const plan = buildTravelPlan({
    originId: 'mumbai',
    stopIds: ['dubai', 'paris', 'newyork', 'tokyo'],
    totalDays: 18,
    style: 'balanced',
    passport: 'IN',
    targetBudgetUsd: 10000
  });
  const sumDays = plan.stopPlans.reduce((acc, s) => acc + s.allocatedDays, 0);
  assert.equal(sumDays, 18);
  assert.ok(plan.budget.totalUsd > plan.budget.flightsUsd);
  assert.equal(plan.budget.withinBudget, true);
  assert.ok(plan.packingList.length >= 6);

  const md = formatPlanAsMarkdown(plan);
  assert.ok(md.includes('AtlasAgent — Around-the-World Itinerary'));
  assert.ok(md.includes('Tokyo'));
});
