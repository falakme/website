const countryCurrencies: Record<string, string> = {
  // Middle East and North Africa
  AE: 'AED', BH: 'BHD', DZ: 'DZD', EG: 'EGP', IL: 'ILS', IQ: 'IQD', IR: 'IRR',
  JO: 'JOD', KW: 'KWD', LB: 'LBP', LY: 'LYD', MA: 'MAD', OM: 'OMR', PS: 'ILS',
  QA: 'QAR', SA: 'SAR', SD: 'SDG', SY: 'SYP', TN: 'TND', TR: 'TRY', YE: 'YER',

  // Europe and the Caucasus
  AD: 'EUR', AL: 'ALL', AM: 'AMD', AT: 'EUR', AX: 'EUR', AZ: 'AZN', BA: 'BAM',
  BE: 'EUR', BG: 'EUR', BY: 'BYN', CH: 'CHF', CY: 'EUR', CZ: 'CZK', DE: 'EUR',
  DK: 'DKK', EE: 'EUR', ES: 'EUR', FI: 'EUR', FO: 'DKK', FR: 'EUR', GB: 'GBP',
  GE: 'GEL', GG: 'GBP', GI: 'GIP', GR: 'EUR', HR: 'EUR', HU: 'HUF', IE: 'EUR',
  IM: 'GBP', IS: 'ISK', IT: 'EUR', JE: 'GBP', LI: 'CHF', LT: 'EUR', LU: 'EUR',
  LV: 'EUR', MC: 'EUR', MD: 'MDL', ME: 'EUR', MK: 'MKD', MT: 'EUR', NL: 'EUR',
  NO: 'NOK', PL: 'PLN', PT: 'EUR', RO: 'RON', RS: 'RSD', RU: 'RUB', SE: 'SEK',
  SI: 'EUR', SJ: 'NOK', SK: 'EUR', SM: 'EUR', UA: 'UAH', VA: 'EUR', XK: 'EUR',

  // North America, Central America and the Caribbean
  AG: 'XCD', AI: 'XCD', AW: 'AWG', BB: 'BBD', BL: 'EUR', BM: 'BMD', BQ: 'USD',
  BS: 'BSD', BZ: 'BZD', CA: 'CAD', CR: 'CRC', CU: 'CUP', CW: 'XCG', DM: 'XCD',
  DO: 'DOP', GD: 'XCD', GL: 'DKK', GP: 'EUR', GT: 'GTQ', HN: 'HNL', HT: 'HTG',
  JM: 'JMD', KN: 'XCD', KY: 'KYD', LC: 'XCD', MF: 'EUR', MQ: 'EUR', MS: 'XCD',
  MX: 'MXN', NI: 'NIO', PA: 'PAB', PM: 'EUR', PR: 'USD', SV: 'USD', SX: 'XCG',
  TC: 'USD', TT: 'TTD', US: 'USD', VC: 'XCD', VG: 'USD', VI: 'USD',

  // Major South, East and Southeast Asian markets
  BD: 'BDT', CN: 'CNY', HK: 'HKD', ID: 'IDR', IN: 'INR', JP: 'JPY', KR: 'KRW',
  LK: 'LKR', MO: 'MOP', MY: 'MYR', PH: 'PHP', PK: 'PKR', SG: 'SGD', TH: 'THB',
  TW: 'TWD', VN: 'VND',
};

export const supportedCurrencies = new Set(Object.values(countryCurrencies));

export type PricingCurrency = { currency: string; rate: number };
export const basePricingCurrency: PricingCurrency = { currency: 'AED', rate: 1 };

export function currencyForCountry(country: string | undefined) {
  const code = country?.toUpperCase();
  return code && Object.hasOwn(countryCurrencies, code) ? countryCurrencies[code] : 'USD';
}

const tiers = [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10];

export function convertPrice(aed: number, { currency, rate }: PricingCurrency) {
  if (currency === 'AED' || aed === 0) return aed;

  const amount = aed * rate;
  const magnitude = 10 ** Math.floor(Math.log10(amount));
  const tier = tiers.find((value) => value * magnitude >= amount) ?? 10;
  return Math.ceil(tier * magnitude);
}

const nativeSymbols: Record<string, string> = {
  USD: '$', EUR: '€', GBP: '£', INR: '₹', JPY: '¥', KRW: '₩', RUB: '₽', TRY: '₺',
  AED: 'د.إ', BHD: 'د.ب.', CHF: 'CHF', CNY: '¥', CZK: 'Kč', DKK: 'kr',
  HUF: 'Ft', IDR: 'Rp', IQD: 'ع.د.', IRR: '﷼', JOD: 'د.أ.', KWD: 'د.ك.',
  LBP: 'ل.ل.', MAD: 'د.م.', MYR: 'RM', OMR: 'ر.ع.', PAB: 'B/.',
  PLN: 'zł', QAR: 'ر.ق.', SAR: 'ر.س.', SYP: 'ل.س.', TND: 'د.ت.',
  TWD: 'NT$', UAH: '₴', XCG: 'Cg.', YER: '﷼',
};

export function getCurrencyMark(currency: string) {
  return nativeSymbols[currency] ??
    new Intl.NumberFormat('en', { style: 'currency', currency, currencyDisplay: 'narrowSymbol' })
      .formatToParts(0).find(({ type }) => type === 'currency')?.value ??
    currency;
}

export function isPricingCurrency(value: unknown): value is PricingCurrency {
  if (!value || typeof value !== 'object') return false;
  const { currency, rate } = value as Partial<PricingCurrency>;
  return typeof currency === 'string' && supportedCurrencies.has(currency) &&
    typeof rate === 'number' && Number.isFinite(rate) && rate > 0;
}
