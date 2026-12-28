import rawPortfolio from './portfolio.json';
import type { PortfolioData } from '../types/portfolio';

export const portfolio = rawPortfolio as PortfolioData;

export function isPlaceholderUrl(value: string): boolean {
  const trimmed = value.trim();
  return trimmed.length === 0 || /^TODO_/i.test(trimmed);
}
