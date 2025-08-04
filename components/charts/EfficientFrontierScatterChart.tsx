import React, { useMemo } from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, ZAxis } from 'recharts';
import { Asset, Portfolio } from '../../types';

interface EfficientFrontierScatterChartProps {
    assets: Asset[];
    portfolio: Portfolio;
}

const CustomTooltip: React.FC<any> = ({ active, payload }) => {
    if (active && payload && payload.length) {
        const data = payload[0].payload;
        return (
            <div className="bg-brand-primary/80 backdrop-blur-sm border border-brand-border p-2 rounded-md shadow-lg text-white">
                <p className="font-bold">{data.name}</p>
                <p className="text-sm text-brand-subtle">Riesgo: <span className="font-semibold text-white">{(data.x * 100).toFixed(2)}%</span></p>
                <p className="text-sm text-brand-subtle">Retorno: <span className="font-semibold text-white">{(data.y * 100).toFixed(2)}%</span></p>
            </div>
        );
    }
    return null;
};

const EfficientFrontierScatterChart: React.FC<EfficientFrontierScatterChartProps> = ({ assets, portfolio }) => {
    
    const chartData = useMemo(() => {
        const assetPoints = assets.map(asset => {
            const data = asset.data;
            if (!data || !data.historicalData || data.historicalData.length < 2) return null;

            const histData = data.historicalData;
            const dailyReturns = [];
            for (let i = 1; i < histData.length; i++) {
                dailyReturns.push((histData[i].value - histData[i - 1].value) / histData[i - 1].value);
            }
            const avgReturn = dailyReturns.reduce((acc, r) => acc + r, 0) / dailyReturns.length;
            const variance = dailyReturns.reduce((acc, r) => acc + Math.pow(r - avgReturn, 2), 0) / dailyReturns.length;
            
            return {
                x: Math.sqrt(variance) * Math.sqrt(252), // risk
                y: avgReturn * 252, // return
                name: asset.ticker
            };
        }).filter((p): p is {x: number, y: number, name: string} => p !== null);

        const portfolioPoint = portfolio.metrics ? {
            x: portfolio.metrics.stdDev,
            y: portfolio.metrics.expectedReturn,
            name: 'Mi Portafolio',
            z: 150, // Use `z` for size property, controlled by ZAxis
        } : null;

        return { assetPoints, portfolioPoint };

    }, [assets, portfolio]);

    if (!chartData.portfolioPoint) return null;

    return (
        <ResponsiveContainer width="100%" height={300}>
            <ScatterChart margin={{ top: 20, right: 30, bottom: 20, left: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#30363D" />
                <XAxis 
                    type="number" 
                    dataKey="x" 
                    name="Riesgo (Volatilidad)" 
                    unit="%" 
                    tickFormatter={(v) => `${(v * 100).toFixed(0)}%`}
                    label={{ value: 'Riesgo (Volatilidad Anualizada)', position: 'insideBottom', offset: -15, fill: '#8B949E', fontSize: 12 }}
                    tick={{ fontSize: 10, fill: '#8B949E' }}
                />
                <YAxis 
                    type="number" 
                    dataKey="y" 
                    name="Retorno Esperado" 
                    unit="%" 
                    tickFormatter={(v) => `${(v * 100).toFixed(0)}%`}
                    label={{ value: 'Retorno Anualizado', angle: -90, position: 'insideLeft', offset: 0, fill: '#8B949E', fontSize: 12 }}
                    tick={{ fontSize: 10, fill: '#8B949E' }}
                />
                <ZAxis dataKey="z" range={[60, 200]} />
                <Tooltip cursor={{ strokeDasharray: '3 3' }} content={<CustomTooltip />} />
                <Legend wrapperStyle={{fontSize: '12px', paddingTop: '20px'}}/>
                <Scatter name="Activos" data={chartData.assetPoints} fill="#00C49F" shape="circle" />
                <Scatter name="Mi Portafolio" data={[chartData.portfolioPoint]} fill="#FFBB28" shape="star"/>
            </ScatterChart>
        </ResponsiveContainer>
    );
};

export default EfficientFrontierScatterChart;