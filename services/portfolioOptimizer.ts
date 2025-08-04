
import { Asset, Portfolio, PortfolioAsset, RiskProfile, TimeHorizon } from '../types';

const BASE_ALLOCATIONS = {
    'conservative': { 'Stock': 20, 'ETF': 50, 'Crypto': 0, 'Bonds': 30, 'Commodities': 0 },
    'balanced': { 'Stock': 40, 'ETF': 40, 'Crypto': 5, 'Bonds': 10, 'Commodities': 5 },
    'aggressive': { 'Stock': 50, 'ETF': 30, 'Crypto': 15, 'Bonds': 0, 'Commodities': 5 },
};

const HORIZON_ADJUSTMENT = {
    'short': 0.8, // more conservative
    'medium': 1.0,
    'long': 1.2, // more aggressive
};

export const generatePortfolio = (
    selectedAssets: Asset[],
    riskProfileId: RiskProfile['id'],
    timeHorizonId: TimeHorizon['id']
): Portfolio => {
    let allocations: { [ticker: string]: number } = {};

    const base = BASE_ALLOCATIONS[riskProfileId];
    const adjustment = HORIZON_ADJUSTMENT[timeHorizonId];

    const targetAllocations = {
        'Stock': base['Stock'] * Math.min(adjustment, 1.5),
        'ETF': base['ETF'],
        'Crypto': base['Crypto'] * Math.min(adjustment, 2.0),
        'Bonds': base['Bonds'] / Math.max(adjustment, 0.5),
        'Commodities': base['Commodities'],
    };

    // Distribute allocations within asset types
    const assetGroups = {
        'Stock': selectedAssets.filter(a => a.type === 'Stock'),
        'ETF': selectedAssets.filter(a => a.type === 'ETF' && a.sector !== 'Bonds' && a.sector !== 'Commodities'),
        'Crypto': selectedAssets.filter(a => a.type === 'Crypto'),
        'Bonds': selectedAssets.filter(a => a.sector === 'Bonds'),
        'Commodities': selectedAssets.filter(a => a.sector === 'Commodities'),
    };
    
    Object.entries(assetGroups).forEach(([type, assets]) => {
        if (assets.length > 0 && targetAllocations[type as keyof typeof targetAllocations] > 0) {
            const totalTypeAllocation = targetAllocations[type as keyof typeof targetAllocations];
            const individualAllocation = totalTypeAllocation / assets.length;
            assets.forEach(asset => {
                allocations[asset.ticker] = (allocations[asset.ticker] || 0) + individualAllocation;
            });
        }
    });

    // Normalize allocations to sum to 100
    const totalAllocation = Object.values(allocations).reduce((sum, alloc) => sum + alloc, 0);
    if (totalAllocation > 0) {
        Object.keys(allocations).forEach(ticker => {
            allocations[ticker] = (allocations[ticker] / totalAllocation) * 100;
        });
    }

    const portfolioAssets: PortfolioAsset[] = selectedAssets
        .filter(asset => allocations[asset.ticker] > 0)
        .map(asset => ({
            ...asset,
            allocation: allocations[asset.ticker],
        }));

    return {
        assets: portfolioAssets.sort((a,b) => b.allocation - a.allocation),
        metrics: null, // Metrics will be calculated separately
    };
};
