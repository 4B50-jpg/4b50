const FALLBACK_FX = {
  USD: 1,
  INR: 84.5,
  EUR: 0.92,
  GBP: 0.79,
  JPY: 151.0,
  AUD: 1.54,
  SGD: 1.34,
  AED: 3.67
};

export async function fetchDestinationWeather(lat, lon) {
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=3`;
    const res = await fetch(url, { signal: AbortSignal.timeout(4500) });
    if (!res.ok) throw new Error('Weather API unavailable');
    const data = await res.json();
    return {
      source: 'live',
      tempC: Math.round(data.current?.temperature_2m ?? 22),
      windKmh: Math.round(data.current?.wind_speed_10m ?? 12),
      weatherCode: data.current?.weather_code ?? 0,
      highC: Math.round(data.daily?.temperature_2m_max?.[0] ?? 25),
      lowC: Math.round(data.daily?.temperature_2m_min?.[0] ?? 16)
    };
  } catch {
    return {
      source: 'estimated',
      tempC: Math.round(24 - Math.abs(lat) * 0.25),
      windKmh: 14,
      weatherCode: 1,
      highC: Math.round(27 - Math.abs(lat) * 0.25),
      lowC: Math.round(18 - Math.abs(lat) * 0.25)
    };
  }
}

export async function fetchExchangeRates(base = 'USD') {
  try {
    const targets = ['INR', 'EUR', 'GBP', 'JPY', 'AUD', 'SGD'].join(',');
    const res = await fetch(
      `https://api.frankfurter.app/latest?from=${base}&to=${targets}`,
      { signal: AbortSignal.timeout(4500) }
    );
    if (!res.ok) throw new Error('FX API unavailable');
    const data = await res.json();
    return { source: 'live', rates: { USD: 1, ...data.rates } };
  } catch {
    return { source: 'offline-cache', rates: FALLBACK_FX };
  }
}

export async function askGeminiConcierge({ apiKey, userMessage, planSummary }) {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`;
  const systemText = `You are AtlasAgent, an expert Around-the-World Travel Agent. Give concise, practical, accurate advice on flights, timing, jet-lag strategy, neighborhoods, visas, and local food based on this route summary:\n${planSummary}`;

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [
        {
          role: 'user',
          parts: [{ text: `${systemText}\n\nTraveler request: ${userMessage}` }]
        }
      ],
      generationConfig: { temperature: 0.4, maxOutputTokens: 500 }
    }),
    signal: AbortSignal.timeout(12000)
  });

  if (!res.ok) {
    throw new Error(`Gemini request failed (${res.status})`);
  }
  const json = await res.json();
  const reply = json?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!reply) throw new Error('Empty Gemini response');
  return reply;
}

export function weatherLabel(code) {
  if (code === 0) return 'Clear sky';
  if (code <= 3) return 'Partly cloudy';
  if (code <= 48) return 'Misty / Foggy';
  if (code <= 67) return 'Rain showers';
  if (code <= 77) return 'Snowfall';
  return 'Thunderstorms';
}
