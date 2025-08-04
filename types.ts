export interface Asset {
    ticker: string;
    name: string;
    type: 'Stock' | 'ETF' | 'Crypto';
    sector: string;
    data?: AssetData;
}

export interface AssetData {
    price: number;
    change: number;
    changePercent: number;
    historicalData: { date: string; value: number }[];
    beta: number;
    peRatio: number | null;
    dividendYield: number | null;
}

export interface PortfolioAsset extends Asset {
    allocation: number; // percentage
}

export interface PortfolioMetrics {
    expectedReturn: number;
    stdDev: number; // Volatility
    sharpeRatio: number;
    beta: number;
    correlationMatrix: { [key: string]: { [key: string]: number } };
    sectorAllocation: { [sector: string]: number };
}

export interface Portfolio {
    id?: string;
    name?: string;
    assets: PortfolioAsset[];
    metrics: PortfolioMetrics | null;
}

export interface RiskProfile {
    id: 'conservative' | 'balanced' | 'aggressive';
    label: string;
    description: string;
}

export interface TimeHorizon {
    id: 'short' | 'medium' | 'long';
    label: string;
    description: string;
}

export interface Message {
    sender: 'user' | 'ai';
    text: string;
}

export interface GeminiContext {
    portfolio: Portfolio | null;
    assets: Asset[];
}

export interface IndustryPerformance {
  sector: string;
  performance: {
    vs_week: number;
    vs_month: number;
    vs_year:number;
    vs_2_years: number;
  };
}

export type Theme = 'dark' | 'light' | 'neon-sunset';

export interface NewsArticle {
    id: string;
    source: string;
    headline: string;
    summary: string;
    publishedAt: string;
}