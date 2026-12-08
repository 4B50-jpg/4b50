import React from 'react';
import { Plane, Plus, Check } from 'lucide-react';
import { DESTINATIONS } from '../data/destinations.js';

const WIDTH = 1000;
const HEIGHT = 480;

function project(lat, lon) {
  const x = ((lon + 180) / 360) * WIDTH;
  const y = ((90 - lat) / 180) * HEIGHT;
  return { x, y };
}

/**
 * Generates SVG path segments between two points, splitting cleanly if crossing
 * the +/-180 deg antimeridian so lines don't streak backwards across the map.
 */
function buildFlightSegments(from, to) {
  const p1 = project(from.lat, from.lon);
  const p2 = project(to.lat, to.lon);
  const dx = p2.x - p1.x;

  if (Math.abs(dx) <= WIDTH / 2) {
    const midX = (p1.x + p2.x) / 2;
    const dist = Math.hypot(dx, p2.y - p1.y);
    const midY = Math.max(14, (p1.y + p2.y) / 2 - Math.min(75, dist * 0.22));
    return [`M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} Q ${midX.toFixed(1)} ${midY.toFixed(1)} ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`];
  }

  // Wrap across antimeridian
  const wrapEast = dx < 0;
  const edge1X = wrapEast ? WIDTH : 0;
  const edge2X = wrapEast ? 0 : WIDTH;
  const span1 = Math.abs(edge1X - p1.x);
  const span2 = Math.abs(p2.x - edge2X);
  const ratio = span1 / Math.max(1, span1 + span2);
  const edgeY = p1.y + (p2.y - p1.y) * ratio;

  return [
    `M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} Q ${((p1.x + edge1X) / 2).toFixed(1)} ${Math.max(14, (p1.y + edgeY) / 2 - 22).toFixed(1)} ${edge1X} ${edgeY.toFixed(1)}`,
    `M ${edge2X} ${edgeY.toFixed(1)} Q ${((edge2X + p2.x) / 2).toFixed(1)} ${Math.max(14, (edgeY + p2.y) / 2 - 22).toFixed(1)} ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`
  ];
}

// Simplified lightweight continent polygons in SVG equirectangular coordinates (1000x480)
const CONTINENT_PATHS = [
  // North America
  'M 95,70 L 210,58 L 285,95 L 305,135 L 252,175 L 232,208 L 205,222 L 182,190 L 145,170 L 118,128 L 75,105 Z',
  // Greenland
  'M 325,28 L 395,24 L 410,60 L 365,84 L 330,68 Z',
  // South America
  'M 238,238 L 295,232 L 352,272 L 365,315 L 330,382 L 295,432 L 275,425 L 265,365 L 245,305 Z',
  // Europe
  'M 455,70 L 535,58 L 575,85 L 570,126 L 520,145 L 485,142 L 458,125 L 448,95 Z',
  // Africa
  'M 455,158 L 530,152 L 585,178 L 622,225 L 592,292 L 555,368 L 522,366 L 495,302 L 478,248 L 442,215 Z',
  // Asia
  'M 565,55 L 765,48 L 875,78 L 910,122 L 855,168 L 795,212 L 745,238 L 690,222 L 642,198 L 588,162 L 560,115 Z',
  // Japan
  'M 862,126 L 882,118 L 892,148 L 872,162 Z',
  // SE Asia Islands
  'M 758,248 L 802,252 L 812,274 L 764,270 Z',
  // Australia
  'M 805,302 L 892,298 L 928,340 L 908,386 L 845,388 L 802,356 Z'
];

export default function WorldRouteMap({ route, selectedStopId, onSelectStop, onToggleStop }) {
  const activeStopIds = new Set(route.stops.map((s) => s.id));

  return (
    <div className="glass rounded-2xl p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <Plane className="w-4 h-4 text-sky-400" />
          <h2 className="text-sm font-semibold text-white">Interactive Around-the-World Route Map</h2>
        </div>
        <p className="text-xs text-slate-400">
          Click any hub pin to add/remove from your loop • Origin:{' '}
          <span className="text-emerald-400 font-semibold">{route.origin.city}</span>
        </p>
      </div>

      <div className="relative w-full overflow-hidden rounded-xl bg-slate-950 border border-slate-800">
        <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="w-full h-auto block select-none">
          <defs>
            <radialGradient id="oceanGlow" cx="50%" cy="45%" r="65%">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="100%" stopColor="#020617" />
            </radialGradient>
            <linearGradient id="flightGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#a855f7" />
            </linearGradient>
          </defs>

          <rect width={WIDTH} height={HEIGHT} fill="url(#oceanGlow)" />

          {/* Graticule Grid */}
          {[120, 240, 360].map((y) => (
            <line key={`h-${y}`} x1="0" y1={y} x2={WIDTH} y2={y} stroke="#1e293b" strokeWidth="0.7" strokeDasharray="4 4" />
          ))}
          {[166, 333, 500, 666, 833].map((x) => (
            <line key={`v-${x}`} x1={x} y1="0" x2={x} y2={HEIGHT} stroke="#1e293b" strokeWidth="0.7" strokeDasharray="4 4" />
          ))}

          {/* Continents */}
          <g fill="#162238" stroke="#263859" strokeWidth="1.2">
            {CONTINENT_PATHS.map((d, i) => (
              <path key={i} d={d} />
            ))}
          </g>

          {/* Flight Legs */}
          {route.legs.map((leg) =>
            buildFlightSegments(leg.from, leg.to).map((d, idx) => (
              <path
                key={`${leg.legNumber}-${idx}`}
                d={d}
                fill="none"
                stroke="url(#flightGrad)"
                strokeWidth="2.2"
                strokeDasharray="6 4"
                opacity="0.9"
              />
            ))
          )}

          {/* Destination Pins */}
          {DESTINATIONS.map((dest) => {
            const { x, y } = project(dest.lat, dest.lon);
            const isOrigin = dest.id === route.origin.id;
            const stopIndex = route.stops.findIndex((s) => s.id === dest.id);
            const isStop = stopIndex !== -1;
            const isSelected = selectedStopId === dest.id;

            return (
              <g
                key={dest.id}
                transform={`translate(${x}, ${y})`}
                className="cursor-pointer group"
                onClick={() => {
                  if (isStop) onSelectStop(dest.id);
                  else if (!isOrigin) onToggleStop(dest.id);
                }}
              >
                {(isOrigin || isStop) && (
                  <circle
                    r={isSelected ? 12 : 9}
                    fill={isOrigin ? 'rgba(16,185,129,0.22)' : 'rgba(56,189,248,0.22)'}
                  />
                )}
                <circle
                  r={isOrigin || isStop ? 5.5 : 3.5}
                  fill={isOrigin ? '#10b981' : isStop ? '#38bdf8' : '#64748b'}
                  stroke="#020617"
                  strokeWidth="1.5"
                />
                {(isOrigin || isStop) && (
                  <text
                    y="-10"
                    textAnchor="middle"
                    className="fill-slate-100 text-[10px] font-semibold pointer-events-none"
                  >
                    {isOrigin ? `HOME · ${dest.iata}` : `${stopIndex + 1}. ${dest.city}`}
                  </text>
                )}
                {!isOrigin && !isStop && (
                  <title>{`Click to add ${dest.city} (${dest.country})`}</title>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Quick Stop Toggle Chips */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {DESTINATIONS.filter((d) => d.id !== route.origin.id).map((dest) => {
          const active = activeStopIds.has(dest.id);
          return (
            <button
              key={dest.id}
              type="button"
              onClick={() => onToggleStop(dest.id)}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium transition ${
                active
                  ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40 hover:bg-sky-500/30'
                  : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-slate-200 hover:border-slate-700'
              }`}
            >
              {active ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
              <span>{dest.city}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
