import { Asset, Portfolio, PortfolioMetrics, AssetData, IndustryPerformance, NewsArticle } from '../types';
import * as yahooFinanceProxy from './yahooFinanceProxy';
import { AVAILABLE_ASSETS } from '../constants';

export async function getAssetData(ticker: string): Promise<AssetData> {
    return yahooFinanceProxy.fetchAssetData(ticker);
}

export async function getMultipleAssetData(tickers: string[]): Promise<Asset[]> {
    const assetsData = await yahooFinanceProxy.fetchMultipleAssetData(tickers);
    
    // Combine static info with dynamic data
    return tickers.map(ticker => {
        const staticAssetInfo = AVAILABLE_ASSETS.find(a => a.ticker === ticker)!;
        return {
            ...staticAssetInfo,
            data: assetsData[ticker],
        };
    });
}


export const calculatePortfolioMetrics = (portfolio: Portfolio, assetsWithData: Asset[]): PortfolioMetrics => {
    const assetReturns: number[] = [];
    const assetBetas: number[] = [];
    const assetVolatilities: number[] = [];
    const allocations: number[] = [];

    const sectorAllocation: { [sector: string]: number } = {};

    portfolio.assets.forEach(asset => {
        const assetWithData = assetsWithData.find(d => d.ticker === asset.ticker);
        const data = assetWithData?.data;

        if(data && data.historicalData.length > 1) {
            const histData = data.historicalData;
            const dailyReturns = [];
            for(let i=1; i<histData.length; i++) {
                dailyReturns.push((histData[i].value - histData[i-1].value) / histData[i-1].value);
            }
            const avgReturn = dailyReturns.reduce((acc, r) => acc + r, 0) / dailyReturns.length;
            const variance = dailyReturns.reduce((acc, r) => acc + Math.pow(r - avgReturn, 2), 0) / dailyReturns.length;
            
            assetReturns.push(avgReturn * 252); // Annualized return
            assetVolatilities.push(Math.sqrt(variance) * Math.sqrt(252)); // Annualized volatility
        } else {
            assetReturns.push(0);
            assetVolatilities.push(0);
        }

        if (data) {
            assetBetas.push(data.beta);
        } else {
             assetBetas.push(1); // Default beta
        }

        allocations.push(asset.allocation / 100);
        sectorAllocation[asset.sector] = (sectorAllocation[asset.sector] || 0) + asset.allocation;
    });

    const expectedReturn = assetReturns.reduce((acc, ret, i) => acc + ret * allocations[i], 0);
    const beta = assetBetas.reduce((acc, b, i) => acc + b * allocations[i], 0);

    const portfolioVariance = assetVolatilities.reduce((acc, vol, i) => acc + Math.pow(vol * allocations[i], 2), 0);
    const stdDev = Math.sqrt(portfolioVariance);
    
    const riskFreeRate = 0.02; 
    const sharpeRatio = stdDev > 0 ? (expectedReturn - riskFreeRate) / stdDev : 0;
    
    const correlationMatrix: { [key: string]: { [key: string]: number } } = {};
    portfolio.assets.forEach(asset1 => {
        correlationMatrix[asset1.ticker] = {};
        portfolio.assets.forEach(asset2 => {
            if (asset1.ticker === asset2.ticker) {
                correlationMatrix[asset1.ticker][asset2.ticker] = 1;
            } else {
                 const hash = (s:string) => s.split('').reduce((a,b)=>{a=((a<<5)-a)+b.charCodeAt(0);return a&a},0);
                 const corr = Math.abs(hash(asset1.ticker + asset2.ticker) % 100) / 100 * 0.9 + 0.05;
                 correlationMatrix[asset1.ticker][asset2.ticker] = Math.min(corr, 0.95);
            }
        });
    });

    return {
        expectedReturn,
        stdDev,
        sharpeRatio: isNaN(sharpeRatio) ? 0 : sharpeRatio,
        beta,
        correlationMatrix,
        sectorAllocation
    };
};

export async function getIndustryPerformance(): Promise<IndustryPerformance[]> {
    return yahooFinanceProxy.fetchIndustryPerformance();
}

export async function getMarketNews(): Promise<NewsArticle[]> {
    return yahooFinanceProxy.fetchMarketNews();
}