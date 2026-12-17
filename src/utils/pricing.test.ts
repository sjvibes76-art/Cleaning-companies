import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateQuoteEstimate, calculateCommercialEstimate } from './pricing';

test('calculates standard 2 bed / 2 bath one-time estimate correctly', () => {
  const res = calculateQuoteEstimate({
    serviceType: 'standard',
    bedrooms: 2,
    bathrooms: 2,
    frequency: 'onetime',
    extras: [],
  });
  // base 115 + 1 extra bed (22) + 1 extra bath (28) = 165
  assert.equal(res.subtotal, 165);
  assert.equal(res.estimatedTotal, 165);
  assert.equal(res.frequencyDiscountAmount, 0);
});

test('applies recurring frequency discount and CLEAN10 promo code accurately', () => {
  const res = calculateQuoteEstimate({
    serviceType: 'deep',
    bedrooms: 3,
    bathrooms: 2,
    frequency: 'biweekly',
    extras: ['inside-fridge', 'inside-oven'],
    promoCode: ' clean10 ',
  });
  // base 195 + 2*32 (64) + 1*38 (38) + 35 + 40 = 372
  assert.equal(res.subtotal, 372);
  // 15% of 372 = 55.8 -> 56
  assert.equal(res.frequencyDiscountAmount, 56);
  // afterFrequency = 316; 10% of 316 = 31.6 -> 32
  assert.equal(res.promoDiscountAmount, 32);
  assert.equal(res.estimatedTotal, 284);
});

test('ignores unknown promo codes and deduplicates extras', () => {
  const res = calculateQuoteEstimate({
    serviceType: 'standard',
    bedrooms: 1,
    bathrooms: 1,
    frequency: 'onetime',
    extras: ['inside-fridge', 'inside-fridge'],
    promoCode: 'INVALID50',
  });
  assert.equal(res.extrasTotal, 35);
  assert.equal(res.promoDiscountAmount, 0);
  assert.equal(res.estimatedTotal, 150);
});

test('calculates commercial estimates with multi-visit discounts', () => {
  const once = calculateCommercialEstimate({ facilityType: 'office', sqFt: 3000, visitsPerWeek: 1 });
  const daily = calculateCommercialEstimate({ facilityType: 'office', sqFt: 3000, visitsPerWeek: 5 });
  assert.ok(daily.perVisit < once.perVisit);
  assert.ok(daily.monthlyEstimate > once.monthlyEstimate);
});
