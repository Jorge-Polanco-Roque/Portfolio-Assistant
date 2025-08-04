
import React from 'react';
import { IndustryPerformance } from '../types';

interface IndustryPerformanceProps {
    data: IndustryPerformance[];
}

const PerformanceCell: React.FC<{ value: number }> = ({ value }) => {
    const colorClass = value >= 0 ? 'text-brand-success' : 'text-brand-danger';
    const sign = value >= 0 ? '+' : '';
    return (
        <td className={`px-2 py-3 text-right text-sm font-mono ${colorClass}`}>
            {sign}{value.toFixed(2)}%
        </td>
    );
};

const IndustryPerformance: React.FC<IndustryPerformanceProps> = ({ data }) => {
    if (!data || data.length === 0) {
        return null;
    }

    return (
        <div className="bg-brand-secondary rounded-lg border border-brand-border p-5 shadow-lg">
            <h2 className="text-xl font-bold text-white mb-4">Desempeño por Sector</h2>
            <div className="overflow-x-auto">
                <table className="w-full min-w-max text-left">
                    <thead>
                        <tr className="border-b border-brand-border">
                            <th className="px-2 py-2 text-sm font-semibold text-brand-subtle">Sector</th>
                            <th className="px-2 py-2 text-sm font-semibold text-brand-subtle text-right" title="Última Semana">1S</th>
                            <th className="px-2 py-2 text-sm font-semibold text-brand-subtle text-right" title="Último Mes">1M</th>
                            <th className="px-2 py-2 text-sm font-semibold text-brand-subtle text-right" title="Último Año">1A</th>
                            <th className="px-2 py-2 text-sm font-semibold text-brand-subtle text-right" title="Últimos 2 Años">2A</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map(({ sector, performance }) => (
                            <tr key={sector} className="border-b border-brand-border/50 hover:bg-brand-primary/50">
                                <td className="px-2 py-3 text-sm font-medium text-white">{sector}</td>
                                <PerformanceCell value={performance.vs_week} />
                                <PerformanceCell value={performance.vs_month} />
                                <PerformanceCell value={performance.vs_year} />
                                <PerformanceCell value={performance.vs_2_years} />
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default IndustryPerformance;
