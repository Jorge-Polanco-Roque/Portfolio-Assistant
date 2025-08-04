import React, { useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Portfolio } from '../../types';

interface EvolutionLineChartProps {
    portfolio: Portfolio;
}

const CustomTooltip: React.FC<any> = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-brand-primary/80 backdrop-blur-sm border border-brand-border p-2 rounded-md shadow-lg">
                <p className="label text-white font-bold">{`Fecha: ${label}`}</p>
                <p className="intro text-brand-accent">{`Valor Normalizado: ${payload[0].value.toFixed(2)}`}</p>
            </div>
        );
    }
    return null;
};

const EvolutionLineChart: React.FC<EvolutionLineChartProps> = ({ portfolio }) => {
    
    const portfolioHistory = useMemo(() => {
        if (!portfolio || portfolio.assets.length === 0) return [];

        const allHistories = portfolio.assets.map(asset => {
            return {
                history: asset.data?.historicalData || [],
                allocation: asset.allocation / 100,
            };
        });
        
        const firstAssetHistory = allHistories.reduce((longest, current) => current.history.length > longest.length ? current.history : longest, allHistories[0].history);
        
        if (!firstAssetHistory || firstAssetHistory.length === 0) return [];

        return firstAssetHistory.map((_, i) => {
            let portfolioValue = 0;
            let isValidPoint = true;

            for (const assetInfo of allHistories) {
                const datePoint = assetInfo.history.find(h => h.date === firstAssetHistory[i].date);
                const initialDatePoint = assetInfo.history[0];

                if(datePoint && initialDatePoint){
                    const normalizedValue = (datePoint.value / initialDatePoint.value) * 100;
                    portfolioValue += normalizedValue * assetInfo.allocation;
                } else {
                   isValidPoint = false;
                }
            }
            
            return {
                date: firstAssetHistory[i].date,
                value: isValidPoint ? portfolioValue : 0, // Set to 0 if any asset is missing data to avoid gaps
            };
        }).filter(p => p.value > 0);

    }, [portfolio]);


    if (portfolioHistory.length === 0) {
        return <div className="text-center text-brand-subtle">No hay datos históricos suficientes.</div>;
    }

    return (
        <ResponsiveContainer width="100%" height={350}>
            <LineChart data={portfolioHistory} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#30363D" />
                <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#8B949E' }} tickFormatter={(str) => {
                    const date = new Date(str);
                    return date.toLocaleDateString('es-ES', { year: 'numeric', month: 'short'});
                }} interval={Math.floor(portfolioHistory.length / 5)} />
                <YAxis tick={{ fontSize: 10, fill: '#8B949E' }} domain={['auto', 'auto']} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{fontSize: '12px'}} />
                <Line type="monotone" dataKey="value" name="Portafolio (Normalizado a 100)" stroke="#2F81F7" strokeWidth={2} dot={false} />
            </LineChart>
        </ResponsiveContainer>
    );
};

export default EvolutionLineChart;