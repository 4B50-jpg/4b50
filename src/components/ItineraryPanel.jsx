import React, { useState } from 'react';
import {
  Calendar,
  CloudSun,
  Download,
  FileJson,
  Luggage,
  PlaneTakeoff,
  ShieldCheck,
  Utensils,
  Wallet
} from 'lucide-react';
import { weatherLabel } from '../utils/liveApis.js';
import { formatPlanAsMarkdown } from '../utils/agentEngine.js';

export default function ItineraryPanel({
  plan,
  selectedStopId,
  onSelectStop,
  weatherByStop,
  fxData,
  currency,
  onCurrencyChange,
  checkedPacking,
  onTogglePacking
}) {
  const [activeTab, setActiveTab] = useState('itinerary'); // 'itinerary' | 'flights' | 'packing'

  const rate = fxData?.rates?.[currency] || 1;
  const formatMoney = (usd) => {
    const val = Math.round(usd * rate);
    return `${currency} ${val.toLocaleString()}`;
  };

  const downloadMarkdown = () => {
    const md = formatPlanAsMarkdown(plan);
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `AtlasAgent_RTW_${plan.route.origin.iata}_${plan.totalDays}d.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const downloadJson = () => {
    const blob = new Blob([JSON.stringify(plan, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `AtlasAgent_RTW_${plan.route.origin.iata}_${plan.totalDays}d.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const activeStopPlan =
    plan.stopPlans.find((sp) => sp.stop.id === selectedStopId) || plan.stopPlans[0];
  const activeWeather = activeStopPlan ? weatherByStop[activeStopPlan.stop.id] : null;

  return (
    <div className="glass rounded-2xl p-4 sm:p-5">
      {/* Header & Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-2">
          {[
            { id: 'itinerary', label: 'Day-by-Day Plan', icon: Calendar },
            { id: 'flights', label: 'Flight Legs & Budget', icon: PlaneTakeoff },
            { id: 'packing', label: 'Smart Packing', icon: Luggage }
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                  active
                    ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40'
                    : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-1.5 bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-1">
            <Wallet className="w-3.5 h-3.5 text-emerald-400" />
            <select
              value={currency}
              onChange={(e) => onCurrencyChange(e.target.value)}
              className="bg-transparent text-xs text-slate-200 focus:outline-none"
            >
              {Object.keys(fxData?.rates || { USD: 1 }).map((cur) => (
                <option key={cur} value={cur} className="bg-slate-900">
                  {cur}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={downloadMarkdown}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-medium text-slate-200 transition"
          >
            <Download className="w-3.5 h-3.5 text-sky-400" />
            <span>Export .MD</span>
          </button>
          <button
            type="button"
            onClick={downloadJson}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-medium text-slate-200 transition"
          >
            <FileJson className="w-3.5 h-3.5 text-purple-400" />
            <span>JSON</span>
          </button>
        </div>
      </div>

      {/* Tab 1: Itinerary */}
      {activeTab === 'itinerary' && (
        <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Stop Selector List */}
          <div className="lg:col-span-4 space-y-2">
            {plan.stopPlans.map((sp) => {
              const isSelected = activeStopPlan?.stop.id === sp.stop.id;
              return (
                <button
                  key={sp.stop.id}
                  type="button"
                  onClick={() => onSelectStop(sp.stop.id)}
                  className={`w-full text-left p-3 rounded-xl border transition ${
                    isSelected
                      ? 'bg-sky-500/15 border-sky-500/40'
                      : 'bg-slate-950/70 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-white">
                      {sp.order}. {sp.stop.city}, {sp.stop.country}
                    </span>
                    <span className="text-[11px] font-mono text-sky-300">
                      {sp.allocatedDays}d
                    </span>
                  </div>
                  <div className="mt-1 flex items-center justify-between text-[11px] text-slate-400">
                    <span>Visa: {sp.visaRequirement}</span>
                    <span>{formatMoney(sp.stopGroundCostUsd)}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Stop Details & Days */}
          <div className="lg:col-span-8 space-y-3">
            {activeStopPlan ? (
              <>
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-bold text-white">
                        {activeStopPlan.stop.city} ({activeStopPlan.stop.iata})
                      </h3>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 inline-flex items-center gap-1">
                        <ShieldCheck className="w-3 h-3" />
                        {activeStopPlan.visaRequirement}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1">
                      Best season: {activeStopPlan.stop.bestMonths} • Transit:{' '}
                      {activeStopPlan.stop.transitTip}
                    </p>
                  </div>

                  {activeWeather && (
                    <div className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 flex items-center gap-2.5">
                      <CloudSun className="w-5 h-5 text-amber-400" />
                      <div>
                        <div className="text-sm font-bold text-white">
                          {activeWeather.tempC}°C{' '}
                          <span className="text-[11px] font-normal text-slate-400">
                            ({activeWeather.lowC}° / {activeWeather.highC}°)
                          </span>
                        </div>
                        <div className="text-[10px] text-slate-400">
                          {weatherLabel(activeWeather.weatherCode)} • {activeWeather.source}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 flex items-center gap-2 text-xs text-slate-300">
                  <Utensils className="w-4 h-4 text-rose-400 shrink-0" />
                  <span>
                    <strong className="text-white">Must-try local food:</strong>{' '}
                    {activeStopPlan.stop.food}
                  </span>
                </div>

                <div className="space-y-2.5">
                  {activeStopPlan.days.map((day) => (
                    <div
                      key={day.dayNumber}
                      className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5"
                    >
                      <div className="text-xs font-bold text-sky-300">
                        Day {day.dayNumber} — {day.title}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px] text-slate-300">
                        <div className="p-2 rounded-lg bg-slate-900/70">
                          <span className="font-semibold text-amber-300 block mb-0.5">Morning</span>
                          {day.morning}
                        </div>
                        <div className="p-2 rounded-lg bg-slate-900/70">
                          <span className="font-semibold text-sky-300 block mb-0.5">Afternoon</span>
                          {day.afternoon}
                        </div>
                        <div className="p-2 rounded-lg bg-slate-900/70">
                          <span className="font-semibold text-purple-300 block mb-0.5">Evening</span>
                          {day.evening}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="p-8 text-center text-xs text-slate-400">
                Add at least one destination stop on the map to generate a daily schedule.
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab 2: Flight Legs & Budget */}
      {activeTab === 'flights' && (
        <div className="mt-4 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
              <div className="text-[11px] text-slate-400">Estimated Flights</div>
              <div className="text-lg font-bold text-white font-mono">
                {formatMoney(plan.budget.flightsUsd)}
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
              <div className="text-[11px] text-slate-400">Stays, Food & Local</div>
              <div className="text-lg font-bold text-white font-mono">
                {formatMoney(plan.budget.groundUsd)}
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
              <div className="text-[11px] text-slate-400">Total Trip Cost</div>
              <div className="text-lg font-bold text-emerald-400 font-mono">
                {formatMoney(plan.budget.totalUsd)}
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
              <div className="text-[11px] text-slate-400">CO2 Footprint</div>
              <div className="text-lg font-bold text-sky-300 font-mono">
                {plan.route.co2Kg.toLocaleString()} kg
              </div>
            </div>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-800">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-950 text-slate-400 border-b border-slate-800">
                <tr>
                  <th className="py-2.5 px-3">Leg</th>
                  <th className="py-2.5 px-3">Route</th>
                  <th className="py-2.5 px-3">Distance</th>
                  <th className="py-2.5 px-3">Est. Air Time</th>
                  <th className="py-2.5 px-3">Est. Fare</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70 bg-slate-950/50">
                {plan.route.legs.map((leg) => (
                  <tr key={leg.legNumber}>
                    <td className="py-2.5 px-3 font-mono text-slate-400">#{leg.legNumber}</td>
                    <td className="py-2.5 px-3 font-medium text-white">
                      {leg.from.city} ({leg.from.iata}) → {leg.to.city} ({leg.to.iata})
                    </td>
                    <td className="py-2.5 px-3 font-mono text-slate-300">
                      {leg.distanceKm.toLocaleString()} km
                    </td>
                    <td className="py-2.5 px-3 font-mono text-slate-300">{leg.flightHours} hrs</td>
                    <td className="py-2.5 px-3 font-mono text-emerald-400">
                      {formatMoney(leg.estFlightUsd)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 3: Smart Packing */}
      {activeTab === 'packing' && (
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {plan.packingList.map((item) => {
            const done = Boolean(checkedPacking[item.id]);
            return (
              <label
                key={item.id}
                className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition ${
                  done
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-slate-400 line-through'
                    : 'bg-slate-950 border-slate-800 text-slate-200 hover:border-slate-700'
                }`}
              >
                <input
                  type="checkbox"
                  checked={done}
                  onChange={() => onTogglePacking(item.id)}
                  className="mt-0.5 accent-emerald-500"
                />
                <div>
                  <div className="text-xs font-medium">{item.item}</div>
                  <div className="text-[10px] text-slate-500">{item.category}</div>
                </div>
              </label>
            );
          })}
        </div>
      )}
    </div>
  );
}
