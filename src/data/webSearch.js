// Fast, CORS-enabled, zero-API-key live internet tools for Robo:
// 1) Wikipedia single-shot search + extract (English, Arabic, German + English fallback)
// 2) Live GitHub profile & repositories for Y1522
// 3) Live weather via Open-Meteo (defaulting to Alexandria, Egypt)
// All calls use AbortController timeouts and an in-memory TTL cache for instant repeat replies.

const CACHE = new Map();
const WIKI_TTL = 15 * 60 * 1000;
const LIVE_TTL = 5 * 60 * 1000;

const getCached = (key, ttl) => {
  const entry = CACHE.get(key);
  if (!entry) return null;
  if (Date.now() - entry.ts > ttl) {
    CACHE.delete(key);
    return null;
  }
  return entry.data;
};

const setCached = (key, data) => {
  CACHE.set(key, { ts: Date.now(), data });
  if (CACHE.size > 60) {
    const firstKey = CACHE.keys().next().value;
    CACHE.delete(firstKey);
  }
};

async function fetchJsonWithTimeout(url, timeoutMs = 5500) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

export function cleanSearchQuery(raw) {
  let q = (raw || '').trim();
  const prefixes = [
    /^(please\s+)?(search|google|look\s*up|find|web\s*search)(\s+(for|about|up))?\s+/i,
    /^(what('?s|\s+is|\s+are)|who('?s|\s+is|\s+was|\s+invented|\s+created)|explain|define|tell\s+me\s+about|how\s+does|how\s+do|meaning\s+of)\s+/i,
    /^(ابحث|دور|سرش|قولي|اشرحلي|احكيلي|عرفني)\s+(عن|علي|على|لي)?\s*/i,
    /^(يعني\s+ايه|ايه\s+هو|ايه\s+هي|ايه\s+معني|ايه\s+معنى|مين\s+هو|مين\s+هي|ازاي|كيف)\s+/i,
    /^(ya3ni\s+eh|eh\s+hwa|eh\s+hya|meen\s+hwa|dawer\s+3ala|eb7as\s+3an)\s+/i,
    /^(bitte\s+)?(suche?|recherchiere|google|finde|erklaer\w*|erklär\w*|definiere)(\s+(nach|ueber|über|mir))?\s+/i,
    /^(was\s+ist|was\s+sind|wer\s+ist|wer\s+war|wer\s+hat|wie\s+funktioniert|bedeutung\s+von)\s+/i,
  ];

  for (const re of prefixes) {
    q = q.replace(re, '');
  }
  q = q.replace(/[?!؟.،,]+$/g, '').replace(/\b(work|erfunden|gebaut)\s*$/i, '').trim();
  return q || (raw || '').trim();
}

export function buildSearchLinks(query) {
  const encoded = encodeURIComponent(query);
  return {
    google: `https://www.google.com/search?q=${encoded}`,
    duckduckgo: `https://duckduckgo.com/?q=${encoded}`,
  };
}

async function queryWikiOnce(langCode, term) {
  const url =
    `https://${langCode}.wikipedia.org/w/api.php` +
    `?action=query&generator=search&gsrsearch=${encodeURIComponent(term)}` +
    `&gsrlimit=2&prop=extracts|info&inprop=url&exintro=1&explaintext=1&exsentences=3&format=json&origin=*`;

  const json = await fetchJsonWithTimeout(url, 5500);
  const pagesObj = json && json.query && json.query.pages;
  if (!pagesObj) return null;

  const pages = Object.values(pagesObj).sort((a, b) => (a.index || 99) - (b.index || 99));
  const best = pages.find((p) => p.extract && p.extract.trim().length > 25);
  if (!best) return null;

  let extract = best.extract.trim();
  if (extract.length > 460) {
    extract = `${extract.slice(0, 457).replace(/\s+\S*$/, '')}…`;
  }

  return {
    title: best.title,
    extract,
    url: best.fullurl || `https://${langCode}.wikipedia.org/wiki/${encodeURIComponent(best.title)}`,
    wikiLang: langCode,
  };
}

export async function searchWikipedia(rawQuery, lang = 'en') {
  const cleaned = cleanSearchQuery(rawQuery);
  const cacheKey = `wiki:${lang}:${cleaned.toLowerCase()}`;
  const cached = getCached(cacheKey, WIKI_TTL);
  if (cached) return { ...cached, cached: true };

  const primary = ['ar', 'de', 'en'].includes(lang) ? lang : 'en';
  let result = null;
  try {
    result = await queryWikiOnce(primary, cleaned);
    if (!result && primary !== 'en') {
      result = await queryWikiOnce('en', cleaned);
    }
  } catch {
    if (primary !== 'en') {
      try {
        result = await queryWikiOnce('en', cleaned);
      } catch {
        result = null;
      }
    }
  }

  if (result) {
    setCached(cacheKey, result);
  }
  return result;
}

export async function fetchGitHubLive() {
  const cacheKey = 'gh:Y1522';
  const cached = getCached(cacheKey, LIVE_TTL);
  if (cached) return { ...cached, cached: true };

  const [profile, repos] = await Promise.all([
    fetchJsonWithTimeout('https://api.github.com/users/Y1522', 5500),
    fetchJsonWithTimeout('https://api.github.com/users/Y1522/repos?sort=updated&per_page=6', 5500),
  ]);

  const data = {
    publicRepos: profile.public_repos ?? 0,
    followers: profile.followers ?? 0,
    following: profile.following ?? 0,
    htmlUrl: profile.html_url || 'https://github.com/Y1522',
    repos: Array.isArray(repos)
      ? repos.slice(0, 5).map((r) => ({
          name: r.name,
          description: r.description || '',
          language: r.language || '',
          stars: r.stargazers_count || 0,
          url: r.html_url,
          updatedAt: r.pushed_at ? r.pushed_at.slice(0, 10) : '',
        }))
      : [],
  };

  setCached(cacheKey, data);
  return data;
}

const WMO_LABELS = {
  0: { emoji: '☀️', en: 'Clear sky', ar: 'الجو صافي', de: 'Klarer Himmel' },
  1: { emoji: '🌤️', en: 'Mainly clear', ar: 'صافي مع شوية سحب خفيفة', de: 'Überwiegend klar' },
  2: { emoji: '⛅', en: 'Partly cloudy', ar: 'غائم جزئياً', de: 'Teilweise bewölkt' },
  3: { emoji: '☁️', en: 'Overcast', ar: 'غائم', de: 'Bedeckt' },
  45: { emoji: '🌫️', en: 'Foggy', ar: 'في شبورة', de: 'Neblig' },
  48: { emoji: '🌫️', en: 'Rime fog', ar: 'ضباب كثيف', de: 'Raureifnebel' },
  51: { emoji: '🌦️', en: 'Light drizzle', ar: 'رذاذ خفيف', de: 'Leichter Nieselregen' },
  53: { emoji: '🌦️', en: 'Drizzle', ar: 'مطر خفيف', de: 'Nieselregen' },
  55: { emoji: '🌧️', en: 'Dense drizzle', ar: 'رذاذ تقيل', de: 'Starker Nieselregen' },
  61: { emoji: '🌧️', en: 'Slight rain', ar: 'مطر خفيف', de: 'Leichter Regen' },
  63: { emoji: '🌧️', en: 'Moderate rain', ar: 'مطر متوسط', de: 'Mäßiger Regen' },
  65: { emoji: '🌧️', en: 'Heavy rain', ar: 'مطر تقيل', de: 'Starker Regen' },
  71: { emoji: '🌨️', en: 'Light snow', ar: 'تلج خفيف', de: 'Leichter Schneefall' },
  80: { emoji: '🌦️', en: 'Rain showers', ar: 'زخات مطر', de: 'Regenschauer' },
  95: { emoji: '⛈️', en: 'Thunderstorm', ar: 'عاصفة رعدية', de: 'Gewitter' },
};

export function describeWeatherCode(code, lang = 'en') {
  const entry = WMO_LABELS[code] || {
    emoji: '🌤️',
    en: 'Mixed conditions',
    ar: 'طقس متقلب',
    de: 'Wechselhaft',
  };
  return `${entry.emoji} ${entry[lang] || entry.en}`;
}

export async function fetchWeather(cityQuery = '') {
  const trimmed = (cityQuery || '').trim();
  const isDefault =
    !trimmed ||
    /^(alex|alexandria|الاسكندريه|الاسكندرية|اسكندريه|اسكندرية|eskendria)$/i.test(trimmed);

  const cacheKey = `weather:${isDefault ? 'alexandria' : trimmed.toLowerCase()}`;
  const cached = getCached(cacheKey, LIVE_TTL);
  if (cached) return { ...cached, cached: true };

  let lat = 31.2001;
  let lon = 29.9187;
  let city = 'Alexandria';
  let country = 'Egypt';

  if (!isDefault) {
    const geo = await fetchJsonWithTimeout(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(trimmed)}&count=1&format=json`,
      5500
    );
    const hit = geo && geo.results && geo.results[0];
    if (!hit) return null;
    lat = hit.latitude;
    lon = hit.longitude;
    city = hit.name;
    country = hit.country || '';
  }

  const w = await fetchJsonWithTimeout(
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`,
    5500
  );

  const current = w && w.current;
  if (!current) return null;

  const data = {
    city,
    country,
    temp: Math.round(current.temperature_2m),
    humidity: Math.round(current.relative_humidity_2m),
    wind: Math.round(current.wind_speed_10m),
    code: current.weather_code,
  };
  setCached(cacheKey, data);
  return data;
}
