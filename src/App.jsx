import React, { useEffect, useMemo, useState } from 'react';
import { Compass, Globe2, Clock, Route, DollarSign } from 'lucide-react';
import { DESTINATIONS, PASSPORTS } from './data/destinations.js';
import { buildTravelPlan, parseTravelPrompt } from './utils/agentEngine.js';
import { askGeminiConcierge, fetchDestinationWeather, fetchExchangeRates } from './utils/liveApis.js';
import WorldRouteMap from './components/WorldRouteMap.jsx';
import AgentChatPanel from './components/AgentChatPanel.jsx';
import ItineraryPanel from './components/ItineraryPanel.jsx';

export default function App() {
  const [originId, setOriginId] = useState('mumbai');
  const [stopIds, setStopIds] = useState(['dubai', 'paris', 'newyork', 'tokyo', 'singapore']);
  const [totalDays, setTotalDays] = useState(21);
  const [style, setStyle] = useState('balanced');
  const [direction, setDirection] = useState('eastbound');
  const [passport, setPassport] = useState('IN');
  const [targetBudgetUsd, setTargetBudgetUsd] = useState(null);

  const [selectedStopId, setSelectedStopId] = useState('dubai');
  const [currency, setCurrency] = useState('USD');
  const [fxData, setFxData] = useState(null);
  const [weatherByStop, setWeatherByStop] = useState({});
  const [isThinking, setIsThinking] = useState(false);

  const [geminiKey, setGeminiKey] = useState(
    () => localStorage.getItem('atlas_gemini_key') || ''
  );
  const [checkedPacking, setCheckedPacking] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('atlas_packing') || '{}');
    } catch {
      return {};
    }
  });

  const [messages, setMessages] = useState([
    {
      role: 'agent',
      text: 'Welcome aboard AtlasAgent! Tell me your starting city, number of days, budget, or dream cities around the world—or pick a quick template above to generate a complete circumnavigation plan.'
    }
  ]);

  const plan = useMemo(
    () =>
      buildTravelPlan({
        originId,
        stopIds,
        totalDays,
        style,
        direction,
        passport,
        targetBudgetUsd
      }),
    [originId, stopIds, totalDays, style, direction, passport, targetBudgetUsd]
  );

  // Keep selected stop valid
  useEffect(() => {
    if (plan.stopPlans.length > 0 && !plan.stopPlans.some((s) => s.stop.id === selectedStopId)) {
      setSelectedStopId(plan.stopPlans[0].stop.id);
    }
  }, [plan.stopPlans, selectedStopId]);

  // Fetch live exchange rates once
  useEffect(() => {
    fetchExchangeRates('USD').then(setFxData);
  }, []);

  // Fetch live weather for active selected stop
  useEffect(() => {
    const activeStop = plan.route.stops.find((s) => s.id === selectedStopId);
    if (!activeStop || weatherByStop[activeStop.id]) return;

    fetchDestinationWeather(activeStop.lat, activeStop.lon).then((w) => {
      setWeatherByStop((prev) => ({ ...prev, [activeStop.id]: w }));
    });
  }, [selectedStopId, plan.route.stops, weatherByStop]);

  const handleSaveGeminiKey = (key) => {
    setGeminiKey(key);
    localStorage.setItem('atlas_gemini_key', key);
  };

  const handleTogglePacking = (id) => {
    setCheckedPacking((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      localStorage.setItem('atlas_packing', JSON.stringify(next));
      return next;
    });
  };

  const handleToggleStop = (id) => {
    if (id === originId) return;
    setStopIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleSelectPreset = (preset) => {
    setOriginId(preset.originId);
    setStopIds(preset.stopIds);
    setTotalDays(preset.days);
    setStyle(preset.style);
    setTargetBudgetUsd(null);
    setMessages((prev) => [
      ...prev,
      { role: 'user', text: preset.prompt },
      {
        role: 'agent',
        text: `Loaded "${preset.name}" — ${preset.days} days from ${preset.originId.toUpperCase()} across ${preset.stopIds.length} global hubs (${preset.style} tier).`
      }
    ]);
  };

  const handlePromptSubmit = async (promptText) => {
    setMessages((prev) => [...prev, { role: 'user', text: promptText }]);
    setIsThinking(true);

    const parsed = parseTravelPrompt(promptText, originId);
    setOriginId(parsed.originId);
    setStopIds(parsed.stopIds);
    setTotalDays(parsed.totalDays);
    setStyle(parsed.style);
    setDirection(parsed.direction);
    setTargetBudgetUsd(parsed.targetBudgetUsd);

    const nextPlan = buildTravelPlan({
      ...parsed,
      passport
    });

    const summary = `Planned a ${nextPlan.totalDays}-day ${nextPlan.route.origin.city} ${parsed.direction} loop covering ${nextPlan.route.stops.map((s) => s.city).join(' → ')} (${nextPlan.route.totalDistanceKm.toLocaleString()} km across ${nextPlan.route.continentsCount} continents). Estimated total: $${nextPlan.budget.totalUsd.toLocaleString()} ($${nextPlan.budget.perDayUsd}/day).`;

    if (geminiKey) {
      try {
        const aiText = await askGeminiConcierge({
          apiKey: geminiKey,
          userMessage: promptText,
          planSummary: summary
        });
        setMessages((prev) => [...prev, { role: 'agent', text: `${summary}\n\n${aiText}` }]);
        setIsThinking(false);
        return;
      } catch {
        // Seamless fallback to deterministic concierge summary
      }
    }

    setMessages((prev) => [
      ...prev,
      {
        role: 'agent',
        text: `${summary}${
          parsed.targetBudgetUsd
            ? nextPlan.budget.withinBudget
              ? `\nGood news: this fits inside your $${parsed.targetBudgetUsd.toLocaleString()} budget!`
              : `\nTip: this estimates $${(nextPlan.budget.totalUsd - parsed.targetBudgetUsd).toLocaleString()} over your $${parsed.targetBudgetUsd.toLocaleString()} target—try switching to Budget tier or trimming 1 long-haul leg.`
            : ''
        }`
      }
    ]);
    setIsThinking(false);
  };

  const rate = fxData?.rates?.[currency] || 1;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Top Navbar */}
      <header className="sticky top-0 z-20 border-b border-slate-800/80 bg-slate-950/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500 to-purple-600 flex items-center justify-center shadow-lg shadow-sky-500/20">
              <Globe2 className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-base font-extrabold tracking-tight text-white">
                AtlasAgent <span className="text-sky-400 font-semibold">RTW</span>
              </h1>
              <p className="text-[11px] text-slate-400">Around-the-World Travel Agent</p>
            </div>
          </div>

          {/* Trip Controls */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <select
              value={originId}
              onChange={(e) => {
                const nextOrigin = e.target.value;
                setOriginId(nextOrigin);
                setStopIds((prev) => prev.filter((id) => id !== nextOrigin));
              }}
              className="bg-slate-900 border border-slate-800 rounded-xl px-2.5 py-1.5 text-slate-200"
              title="Home / Origin City"
            >
              {DESTINATIONS.map((d) => (
                <option key={d.id} value={d.id}>
                  From: {d.city} ({d.iata})
                </option>
              ))}
            </select>

            <select
              value={passport}
              onChange={(e) => setPassport(e.target.value)}
              className="bg-slate-900 border border-slate-800 rounded-xl px-2.5 py-1.5 text-slate-200"
              title="Passport for Visa Checks"
            >
              {PASSPORTS.map((p) => (
                <option key={p.code} value={p.code}>
                  Passport: {p.code}
                </option>
              ))}
            </select>

            <select
              value={style}
              onChange={(e) => setStyle(e.target.value)}
              className="bg-slate-900 border border-slate-800 rounded-xl px-2.5 py-1.5 text-slate-200"
            >
              <option value="budget">Style: Budget</option>
              <option value="balanced">Style: Balanced</option>
              <option value="luxury">Style: Luxury</option>
            </select>

            <select
              value={direction}
              onChange={(e) => setDirection(e.target.value)}
              className="bg-slate-900 border border-slate-800 rounded-xl px-2.5 py-1.5 text-slate-200"
            >
              <option value="eastbound">Eastbound Loop</option>
              <option value="westbound">Westbound Loop</option>
            </select>

            <div className="inline-flex items-center gap-1.5 bg-slate-900 border border-slate-800 rounded-xl px-2.5 py-1">
              <span className="text-slate-400">Days:</span>
              <input
                type="number"
                min="4"
                max="90"
                value={totalDays}
                onChange={(e) => setTotalDays(Math.max(4, Math.min(90, Number(e.target.value) || 14)))}
                className="w-12 bg-transparent text-white font-mono focus:outline-none"
              />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* KPI Strip */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            {
              label: 'Total Loop Distance',
              value: `${plan.route.totalDistanceKm.toLocaleString()} km`,
              sub: `${plan.route.continentsCount} continents • ${plan.route.stops.length} stops`,
              icon: Route,
              color: 'text-sky-400'
            },
            {
              label: 'Total Air Time',
              value: `${plan.route.totalFlightHours} hrs`,
              sub: `${plan.route.legs.length} flight segments`,
              icon: Clock,
              color: 'text-purple-400'
            },
            {
              label: 'Estimated Total Cost',
              value: `${currency} ${Math.round(plan.budget.totalUsd * rate).toLocaleString()}`,
              sub: `~${currency} ${Math.round(plan.budget.perDayUsd * rate).toLocaleString()} / day`,
              icon: DollarSign,
              color: 'text-emerald-400'
            },
            {
              label: 'Trip Duration',
              value: `${plan.totalDays} Days`,
              sub: `${direction} • ${style} tier`,
              icon: Compass,
              color: 'text-amber-400'
            }
          ].map((kpi, idx) => {
            const Icon = kpi.icon;
            return (
              <div key={idx} className="glass rounded-2xl p-4 flex items-center justify-between gap-3">
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                    {kpi.label}
                  </div>
                  <div className="text-xl font-extrabold text-white font-mono mt-0.5">{kpi.value}</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">{kpi.sub}</div>
                </div>
                <Icon className={`w-6 h-6 ${kpi.color} shrink-0`} />
              </div>
            );
          })}
        </section>

        {/* Map + Concierge Chat */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7">
            <WorldRouteMap
              route={plan.route}
              selectedStopId={selectedStopId}
              onSelectStop={setSelectedStopId}
              onToggleStop={handleToggleStop}
            />
          </div>
          <div className="lg:col-span-5">
            <AgentChatPanel
              messages={messages}
              onPromptSubmit={handlePromptSubmit}
              onSelectPreset={handleSelectPreset}
              geminiKey={geminiKey}
              onSaveGeminiKey={handleSaveGeminiKey}
              isThinking={isThinking}
            />
          </div>
        </section>

        {/* Itinerary, Flights & Packing */}
        <ItineraryPanel
          plan={plan}
          selectedStopId={selectedStopId}
          onSelectStop={setSelectedStopId}
          weatherByStop={weatherByStop}
          fxData={fxData}
          currency={currency}
          onCurrencyChange={setCurrency}
          checkedPacking={checkedPacking}
          onTogglePacking={handleTogglePacking}
        />
      </main>
    </div>
  );
}
