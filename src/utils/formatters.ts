import type { MarketRegion } from '../types';

export function formatMoney(usdAmount: number, _region?: MarketRegion): string {
  return `$${usdAmount.toFixed(2)}`;
}

export function convertPrice(usdAmount: number, _region?: MarketRegion): number {
  return Number(usdAmount.toFixed(2));
}

export function getCurrencySymbol(_region?: MarketRegion): string {
  return '$';
}

export function getFreeShippingThresholdUsd(region: MarketRegion): number {
  return region === 'UK' ? 99 : 99;
}

export function getStandardShippingUsd(region: MarketRegion): number {
  return region === 'UK' ? 12 : 12;
}
