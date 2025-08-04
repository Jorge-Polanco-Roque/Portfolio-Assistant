
import { Asset, RiskProfile, TimeHorizon } from './types';

export const AVAILABLE_ASSETS: Asset[] = [
    // Technology
    { ticker: 'AAPL', name: 'Apple Inc.', type: 'Stock', sector: 'Technology' },
    { ticker: 'MSFT', name: 'Microsoft Corp.', type: 'Stock', sector: 'Technology' },
    { ticker: 'GOOGL', name: 'Alphabet Inc.', type: 'Stock', sector: 'Technology' },
    { ticker: 'NVDA', name: 'NVIDIA Corp.', type: 'Stock', sector: 'Technology' },
    { ticker: 'META', name: 'Meta Platforms, Inc.', type: 'Stock', sector: 'Technology' },
    { ticker: 'CRM', name: 'Salesforce, Inc.', type: 'Stock', sector: 'Technology' },
    { ticker: 'ADBE', name: 'Adobe Inc.', type: 'Stock', sector: 'Technology' },
    { ticker: 'ORCL', name: 'Oracle Corp.', type: 'Stock', sector: 'Technology' },
    { ticker: 'INTC', name: 'Intel Corp.', type: 'Stock', sector: 'Technology' },

    // Consumer Cyclical
    { ticker: 'AMZN', name: 'Amazon.com, Inc.', type: 'Stock', sector: 'Consumer Cyclical' },
    { ticker: 'TSLA', name: 'Tesla, Inc.', type: 'Stock', sector: 'Consumer Cyclical' },
    { ticker: 'NKE', name: 'NIKE, Inc.', type: 'Stock', sector: 'Consumer Cyclical' },
    { ticker: 'MCD', name: "McDonald's Corp.", type: 'Stock', sector: 'Consumer Cyclical' },
    { ticker: 'HD', name: 'The Home Depot, Inc.', type: 'Stock', sector: 'Consumer Cyclical' },
    { ticker: 'SBUX', name: 'Starbucks Corp.', type: 'Stock', sector: 'Consumer Cyclical' },
    
    // Financial Services
    { ticker: 'JPM', name: 'JPMorgan Chase & Co.', type: 'Stock', sector: 'Financial Services' },
    { ticker: 'V', name: 'Visa Inc.', type: 'Stock', sector: 'Financial Services' },
    { ticker: 'BAC', name: 'Bank of America Corp.', type: 'Stock', sector: 'Financial Services' },
    { ticker: 'BRK-B', name: 'Berkshire Hathaway', type: 'Stock', sector: 'Financial Services' },
    { ticker: 'GS', name: 'Goldman Sachs Group', type: 'Stock', sector: 'Financial Services' },

    // Healthcare
    { ticker: 'JNJ', name: 'Johnson & Johnson', type: 'Stock', sector: 'Healthcare' },
    { ticker: 'UNH', name: 'UnitedHealth Group', type: 'Stock', sector: 'Healthcare' },
    { ticker: 'PFE', name: 'Pfizer Inc.', type: 'Stock', sector: 'Healthcare' },
    { ticker: 'LLY', name: 'Eli Lilly and Company', type: 'Stock', sector: 'Healthcare' },
    { ticker: 'MRK', name: 'Merck & Co.', type: 'Stock', sector: 'Healthcare' },
    
    // Consumer Defensive
    { ticker: 'PG', name: 'Procter & Gamble', type: 'Stock', sector: 'Consumer Defensive' },
    { ticker: 'KO', name: 'The Coca-Cola Co.', type: 'Stock', sector: 'Consumer Defensive' },
    { ticker: 'WMT', name: 'Walmart Inc.', type: 'Stock', sector: 'Consumer Defensive' },
    { ticker: 'PEP', name: 'PepsiCo, Inc.', type: 'Stock', sector: 'Consumer Defensive' },
    { ticker: 'COST', name: 'Costco Wholesale Corp.', type: 'Stock', sector: 'Consumer Defensive' },

    // Energy
    { ticker: 'XOM', name: 'Exxon Mobil Corp.', type: 'Stock', sector: 'Energy' },
    { ticker: 'CVX', name: 'Chevron Corp.', type: 'Stock', sector: 'Energy' },
    { ticker: 'SHEL', name: 'Shell plc', type: 'Stock', sector: 'Energy' },

    // Industrials
    { ticker: 'BA', name: 'The Boeing Company', type: 'Stock', sector: 'Industrials' },
    { ticker: 'CAT', name: 'Caterpillar Inc.', type: 'Stock', sector: 'Industrials' },
    { ticker: 'DE', name: 'Deere & Company', type: 'Stock', sector: 'Industrials' },
    { ticker: 'HON', name: 'Honeywell International', type: 'Stock', sector: 'Industrials' },
    { ticker: 'UPS', name: 'United Parcel Service', type: 'Stock', sector: 'Industrials' },

    // Real Estate
    { ticker: 'AMT', name: 'American Tower Corp.', type: 'Stock', sector: 'Real Estate' },
    { ticker: 'PLD', name: 'Prologis, Inc.', type: 'Stock', sector: 'Real Estate' },
    { ticker: 'SPG', name: 'Simon Property Group', type: 'Stock', sector: 'Real Estate' },

    // Utilities
    { ticker: 'NEE', name: 'NextEra Energy', type: 'Stock', sector: 'Utilities' },
    { ticker: 'DUK', name: 'Duke Energy Corp.', type: 'Stock', sector: 'Utilities' },
    { ticker: 'SO', name: 'The Southern Company', type: 'Stock', sector: 'Utilities' },

    // Materials
    { ticker: 'LIN', name: 'Linde plc', type: 'Stock', sector: 'Materials' },
    { ticker: 'SHW', name: 'The Sherwin-Williams Co.', type: 'Stock', sector: 'Materials' },
    { ticker: 'DD', name: 'DuPont de Nemours, Inc.', type: 'Stock', sector: 'Materials' },
    
    // Broad Market ETFs
    { ticker: 'SPY', name: 'SPDR S&P 500 ETF', type: 'ETF', sector: 'Diversified' },
    { ticker: 'QQQ', name: 'Invesco QQQ Trust', type: 'ETF', sector: 'Diversified' },
    { ticker: 'VTI', name: 'Vanguard Total Stock Market', type: 'ETF', sector: 'Diversified' },
    { ticker: 'DIA', name: 'SPDR Dow Jones Industrial ETF', type: 'ETF', sector: 'Diversified' },

    // Bond & Commodity ETFs
    { ticker: 'BND', name: 'Vanguard Total Bond Market ETF', type: 'ETF', sector: 'Bonds' },
    { ticker: 'GLD', name: 'SPDR Gold Shares', type: 'ETF', sector: 'Commodities' },
    { ticker: 'SLV', name: 'iShares Silver Trust', type: 'ETF', sector: 'Commodities' },
    
    // International & Sector ETFs
    { ticker: 'EFA', name: 'iShares MSCI EAFE ETF', type: 'ETF', sector: 'International' },
    { ticker: 'EEM', name: 'iShares MSCI Emerging Markets', type: 'ETF', sector: 'International' },
    { ticker: 'XLF', name: 'Financial Select Sector SPDR', type: 'ETF', sector: 'Financial Services' },
    { ticker: 'XLV', name: 'Health Care Select Sector SPDR', type: 'ETF', sector: 'Healthcare' },
    { ticker: 'XLE', name: 'Energy Select Sector SPDR', type: 'ETF', sector: 'Energy' },
    { ticker: 'XLI', name: 'Industrial Select Sector SPDR', type: 'ETF', sector: 'Industrials' },
    { ticker: 'XLK', name: 'Technology Select Sector SPDR', type: 'ETF', sector: 'Technology' },
    { ticker: 'VNQ', name: 'Vanguard Real Estate ETF', type: 'ETF', sector: 'Real Estate' },
    
    // Crypto
    { ticker: 'BTC-USD', name: 'Bitcoin', type: 'Crypto', sector: 'Cryptocurrency' },
    { ticker: 'ETH-USD', name: 'Ethereum', type: 'Crypto', sector: 'Cryptocurrency' },
    { ticker: 'SOL-USD', name: 'Solana', type: 'Crypto', sector: 'Cryptocurrency' },
    { ticker: 'XRP-USD', name: 'XRP', type: 'Crypto', sector: 'Cryptocurrency' },
    { ticker: 'ADA-USD', name: 'Cardano', type: 'Crypto', sector: 'Cryptocurrency' },
    { ticker: 'DOGE-USD', name: 'Dogecoin', type: 'Crypto', sector: 'Cryptocurrency' },
];

export const SECTORS: string[] = [
    'Technology',
    'Consumer Cyclical',
    'Financial Services',
    'Healthcare',
    'Consumer Defensive',
    'Energy',
    'Industrials',
    'Real Estate',
    'Utilities',
    'Materials',
    'Diversified',
    'International',
    'Bonds',
    'Commodities',
    'Cryptocurrency'
];


export const RISK_PROFILES: RiskProfile[] = [
    { id: 'conservative', label: 'Conservador', description: 'Baja tolerancia al riesgo, prioriza la preservación del capital.' },
    { id: 'balanced', label: 'Balanceado', description: 'Tolerancia media al riesgo, busca un equilibrio entre crecimiento y seguridad.' },
    { id: 'aggressive', label: 'Agresivo', description: 'Alta tolerancia al riesgo, busca el máximo crecimiento posible.' },
];

export const TIME_HORIZONS: TimeHorizon[] = [
    { id: 'short', label: 'Corto Plazo', description: '0-2 años' },
    { id: 'medium', label: 'Mediano Plazo', description: '2-5 años' },
    { id: 'long', label: 'Largo Plazo', description: '5+ años' },
];
