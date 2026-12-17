export type ServiceTypeId =
  | 'standard'
  | 'deep'
  | 'move'
  | 'commercial'
  | 'post-construction'
  | 'airbnb'
  | 'carpet-window';

export type FrequencyId = 'onetime' | 'weekly' | 'biweekly' | 'monthly';

export type ExtraId =
  | 'inside-fridge'
  | 'inside-oven'
  | 'interior-windows'
  | 'laundry-fold'
  | 'baseboards-blinds'
  | 'cabinet-interiors'
  | 'patio-sweep';

export interface QuoteInput {
  serviceType: ServiceTypeId;
  bedrooms: number;
  bathrooms: number;
  frequency: FrequencyId;
  extras: ExtraId[];
  promoCode?: string;
}

export interface QuoteBreakdown {
  basePrice: number;
  roomAdjustment: number;
  extrasTotal: number;
  subtotal: number;
  frequencyDiscountRate: number;
  frequencyDiscountAmount: number;
  promoDiscountRate: number;
  promoDiscountAmount: number;
  estimatedTotal: number;
  estimatedHours: number;
  teamSize: number;
}

export const SERVICE_BASE_PRICES: Record<ServiceTypeId, number> = {
  standard: 115,
  deep: 195,
  move: 255,
  commercial: 185,
  'post-construction': 310,
  airbnb: 125,
  'carpet-window': 145,
};

export const FREQUENCY_DISCOUNT_RATES: Record<FrequencyId, number> = {
  onetime: 0,
  weekly: 0.2,
  biweekly: 0.15,
  monthly: 0.1,
};

export const EXTRA_PRICES: Record<ExtraId, { label: string; price: number; minutes: number }> = {
  'inside-fridge': { label: 'Inside Refrigerator', price: 35, minutes: 30 },
  'inside-oven': { label: 'Inside Oven', price: 40, minutes: 35 },
  'interior-windows': { label: 'Interior Windows (up to 12)', price: 55, minutes: 45 },
  'laundry-fold': { label: 'Laundry Wash & Fold (1 load)', price: 30, minutes: 30 },
  'baseboards-blinds': { label: 'Detailed Baseboards & Blinds', price: 45, minutes: 40 },
  'cabinet-interiors': { label: 'Inside Empty Cabinets', price: 50, minutes: 45 },
  'patio-sweep': { label: 'Patio / Porch Sweep & Wipe', price: 35, minutes: 25 },
};

export function normalizePromoCode(code?: string): string {
  return (code ?? '').trim().toUpperCase();
}

export function calculateQuoteEstimate(input: QuoteInput): QuoteBreakdown {
  const bedrooms = Math.max(1, Math.min(8, Math.round(input.bedrooms)));
  const bathrooms = Math.max(1, Math.min(7, input.bathrooms));

  const basePrice = SERVICE_BASE_PRICES[input.serviceType] ?? SERVICE_BASE_PRICES.standard;
  const extraBedrooms = Math.max(0, bedrooms - 1);
  const extraBathrooms = Math.max(0, bathrooms - 1);

  const bedroomRate = input.serviceType === 'deep' || input.serviceType === 'move' || input.serviceType === 'post-construction' ? 32 : 22;
  const bathroomRate = input.serviceType === 'deep' || input.serviceType === 'move' || input.serviceType === 'post-construction' ? 38 : 28;

  const roomAdjustment = Math.round(extraBedrooms * bedroomRate + extraBathrooms * bathroomRate);

  const uniqueExtras = Array.from(new Set(input.extras));
  const extrasTotal = uniqueExtras.reduce((sum, id) => sum + (EXTRA_PRICES[id]?.price ?? 0), 0);

  const subtotal = basePrice + roomAdjustment + extrasTotal;

  // Recurring discounts apply to recurring residential/commercial cleanings
  const frequencyDiscountRate = FREQUENCY_DISCOUNT_RATES[input.frequency] ?? 0;
  const frequencyDiscountAmount = Math.round(subtotal * frequencyDiscountRate);

  const afterFrequency = subtotal - frequencyDiscountAmount;

  const promoNormalized = normalizePromoCode(input.promoCode);
  const promoDiscountRate = promoNormalized === 'CLEAN10' ? 0.1 : 0;
  const promoDiscountAmount = Math.round(afterFrequency * promoDiscountRate);

  const estimatedTotal = Math.max(75, afterFrequency - promoDiscountAmount);

  const baseMinutes =
    input.serviceType === 'deep'
      ? 180
      : input.serviceType === 'move' || input.serviceType === 'post-construction'
        ? 220
        : 120;
  const extraMinutes = uniqueExtras.reduce((sum, id) => sum + (EXTRA_PRICES[id]?.minutes ?? 0), 0);
  const totalLaborMinutes = baseMinutes + extraBedrooms * 25 + extraBathrooms * 30 + extraMinutes;
  const teamSize = bedrooms >= 4 || input.serviceType === 'move' || input.serviceType === 'post-construction' ? 3 : 2;
  const estimatedHours = Number((totalLaborMinutes / 60 / teamSize).toFixed(1));

  return {
    basePrice,
    roomAdjustment,
    extrasTotal,
    subtotal,
    frequencyDiscountRate,
    frequencyDiscountAmount,
    promoDiscountRate,
    promoDiscountAmount,
    estimatedTotal,
    estimatedHours: Math.max(1.5, estimatedHours),
    teamSize,
  };
}

export interface CommercialEstimateInput {
  facilityType: 'office' | 'clinic' | 'gym' | 'retail' | 'school';
  sqFt: number;
  visitsPerWeek: number;
}

export function calculateCommercialEstimate(input: CommercialEstimateInput): {
  perVisit: number;
  monthlyEstimate: number;
} {
  const sqFt = Math.max(500, Math.min(50000, input.sqFt));
  const visitsPerWeek = Math.max(1, Math.min(7, input.visitsPerWeek));

  const ratePerSqFt: Record<CommercialEstimateInput['facilityType'], number> = {
    office: 0.085,
    retail: 0.09,
    school: 0.095,
    gym: 0.115,
    clinic: 0.125,
  };

  const basePerVisit = Math.max(135, Math.round(sqFt * (ratePerSqFt[input.facilityType] ?? 0.09)));
  const frequencyMultiplier = visitsPerWeek >= 5 ? 0.85 : visitsPerWeek >= 3 ? 0.92 : 1;
  const perVisit = Math.round(basePerVisit * frequencyMultiplier);
  const monthlyEstimate = Math.round(perVisit * visitsPerWeek * 4.33);

  return { perVisit, monthlyEstimate };
}
