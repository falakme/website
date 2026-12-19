import { basePricingCurrency, currencyForCountry, supportedCurrencies, type PricingCurrency } from '../lib/currency';
import snapshot from './aed-rate-snapshot.json';

type WorkerRequest = Request & { cf?: { country?: string } };
type WorkerEnv = { ASSETS: { fetch(request: Request): Promise<Response> } };
type WorkerContext = { waitUntil(promise: Promise<unknown>): void };
type RateTable = Record<string, number>;
type CachedRates = { fetchedAt: number; rates: RateTable };

const source = 'https://api.frankfurter.dev/v2/rates?base=AED';
const fallbackRates: RateTable = snapshot;
const refreshAfterMs = 6 * 60 * 60 * 1000;

function parseRates(payload: unknown): RateTable {
  const rates: RateTable = {};
  if (!Array.isArray(payload)) return rates;

  for (const item of payload) {
    if (item && typeof item.quote === 'string' && supportedCurrencies.has(item.quote) &&
      typeof item.rate === 'number' && Number.isFinite(item.rate) && item.rate > 0) {
      rates[item.quote] = item.rate;
    }
  }
  return rates;
}

async function loadRates(request: Request, context: WorkerContext): Promise<RateTable> {
  const cache = (caches as CacheStorage & { default?: Cache }).default;
  const cacheKey = new URL('/__falak_fx_v1', request.url);
  let cached: CachedRates | undefined;

  try {
    const entry = await cache?.match(cacheKey);
    if (entry) cached = await entry.json() as CachedRates;
    if (cached && Date.now() - cached.fetchedAt < refreshAfterMs) return cached.rates;
  } catch {
    // A cache miss or a failed cache read can still use the live source.
  }

  try {
    const response = await fetch(source, { signal: AbortSignal.timeout(2500) });
    if (!response.ok) return cached?.rates ?? fallbackRates;

    const liveRates = parseRates(await response.json());
    if (!liveRates.USD) return cached?.rates ?? fallbackRates;

    if (cache) {
      const entry = Response.json({ fetchedAt: Date.now(), rates: liveRates }, {
        headers: { 'Cache-Control': 'public, max-age=604800' },
      });
      context.waitUntil(cache.put(cacheKey, entry).catch(() => {}));
    }
    return liveRates;
  } catch {
    return cached?.rates ?? fallbackRates;
  }
}

export default {
  async fetch(request: WorkerRequest, env: WorkerEnv, context: WorkerContext): Promise<Response> {
    const { pathname } = new URL(request.url);
    if (pathname !== '/api/pricing-currency') return env.ASSETS.fetch(request);

    if (request.method !== 'GET') return new Response(null, { status: 405, headers: { Allow: 'GET' } });

    const currency = currencyForCountry(request.cf?.country);
    const rates = currency === 'AED' ? null : await loadRates(request, context);
    const pricing: PricingCurrency = rates
      ? { currency, rate: rates[currency] ?? fallbackRates[currency] }
      : basePricingCurrency;

    return Response.json(pricing, { headers: { 'Cache-Control': 'private, no-store' } });
  },
};
