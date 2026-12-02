import type { MarketRegion } from '../types';

export const UK_EXCHANGE_RATE = 0.79;

export function formatMoney(usdAmount: number, region: MarketRegion): string {
  const converted = region === 'UK' ? usdAmount * UK_EXCHANGE_RATE : usdAmount;
  const symbol = region === 'UK' ? '£' : '$';
  return `${symbol}${converted.toFixed(2)}`;
}

export function convertPrice(usdAmount: number, region: MarketRegion): number {
  return Number((region === 'UK' ? usdAmount * UK_EXCHANGE_RATE : usdAmount).toFixed(2));
}

export function getCurrencySymbol(region: MarketRegion): string {
  return region === 'UK' ? '£' : '$';
}

export function getFreeShippingThresholdUsd(region: MarketRegion): number {
  // $99 in US, ~£75 ($95 USD equiv) in UK
  return region === 'UK' ? 95 : 99;
}

export function getStandardShippingUsd(region: MarketRegion): number {
  return region === 'UK' ? 10 : 12;
}
