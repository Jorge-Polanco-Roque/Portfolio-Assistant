import React, { useState } from 'react';
import { Portfolio, Asset, NewsArticle } from '../types';
import AllocationPieChart from './charts/AllocationPieChart';
import EvolutionLineChart from './charts/EvolutionLineChart';
import CorrelationHeatmap from './CorrelationHeatmap';
import MetricsCard from './MetricsCard';
import EfficientFrontierScatterChart from './charts/EfficientFrontierScatterChart';
import DashboardSkeleton from './DashboardSkeleton';
import NewsPanel from './NewsPanel';

interface DashboardProps {
    portfolio: Portfolio | null;
    assets: Asset[];
    onSavePortfolio: () => void;
    isGenerating: boolean;
    news: NewsArticle[];
}

export const ChartContainer: React.FC<{ title: string; children: React.ReactNode; className?: string }> = ({ title, children, className }) => (
    <div className={`bg-brand-secondary rounded-lg border border-brand-border p-4 shadow-lg h-full flex flex-col ${className}`}>
        <h3 className="text-lg font-semibold text-brand-text mb-4">{title}</h3>
        <div className="flex-grow flex items-center justify-center">{children}</div>
    </div>
);

type Tab = 'summary' | 'risk' | 'performance' | 'news';

const Dashboard: React.FC<DashboardProps> = ({ portfolio, assets, onSavePortfolio, isGenerating, news }) => {
    const [activeTab, setActiveTab] = useState<Tab>('summary');

    if (isGenerating) {
        return <DashboardSkeleton />;
    }
    
    if (!portfolio || !portfolio.metrics) {
        return (
            <div className="flex items-center justify-center h-full bg-brand-secondary rounded-lg border border-brand-border p-8 text-center">
                <div>
                     <svg className="mx-auto h-12 w-12 text-brand-subtle" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <h3 className="mt-2 text-lg font-medium text-brand-text">Error al generar el portafolio</h3>
                    <p className="mt-1 text-sm text-brand-subtle">
                        No se pudo generar el portafolio. Por favor, verifica tu selección de activos e inténtalo de nuevo.
                    </p>
                </div>
            </div>
        );
    }
    
    const { metrics } = portfolio;
    const sectorData = Object.entries(metrics.sectorAllocation).map(([name, value]) => ({ name, value }));
    const assetAllocationData = portfolio.assets.map(a => ({ name: a.ticker, value: a.allocation }));
    
    const TabButton: React.FC<{tabId: Tab; label: string}> = ({tabId, label}) => (
        <button
            onClick={() => setActiveTab(tabId)}
            className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors focus:outline-none ${activeTab === tabId ? 'bg-brand-secondary text-brand-accent border-b-2 border-brand-accent' : 'text-brand-subtle hover:text-brand-text'}`}
        >
            {label}
        </button>
    );

    return (
        <div className="flex flex-col gap-6">
            <div className="flex justify-between items-center">
                 <div className="border-b border-brand-border">
                    <TabButton tabId="summary" label="Resumen" />
                    <TabButton tabId="risk" label="Análisis de Riesgo" />
                    <TabButton tabId="performance" label="Rendimiento" />
                    <TabButton tabId="news" label="Noticias" />
                </div>
                <button 
                    onClick={onSavePortfolio}
                    className="flex items-center gap-2 px-4 py-2 bg-brand-accent hover:bg-blue-500 text-white font-bold rounded-lg transition-colors shadow-md disabled:opacity-50"
                    disabled={isGenerating}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M5 4a2 2 0 012-2h6a2 2 0 012 2v12l-5-3-5 3V4z" />
                    </svg>
                    Guardar
                </button>
            </div>
           
            <div id="tab-content" className="animate-fade-in">
                {activeTab === 'summary' && (
                     <div className="space-y-6">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <MetricsCard title="Rentabilidad Esperada" value={`${(metrics.expectedReturn * 100).toFixed(2)}%`} isPercentage={true} />
                            <MetricsCard title="Volatilidad (Std Dev)" value={`${(metrics.stdDev * 100).toFixed(2)}%`} isPercentage={true} />
                            <MetricsCard title="Ratio de Sharpe" value={metrics.sharpeRatio.toFixed(2)} />
                            <MetricsCard title="Beta del Portafolio" value={metrics.beta.toFixed(2)} />
                        </div>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <ChartContainer title="Asignación de Activos">
                                <AllocationPieChart data={assetAllocationData} />
                            </ChartContainer>
                             <ChartContainer title="Diversificación por Sector">
                                <AllocationPieChart data={sectorData} />
                            </ChartContainer>
                        </div>
                     </div>
                )}
                {activeTab === 'risk' && (
                    <div className="space-y-6">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <ChartContainer title="Mapa de Correlación de Activos">
                                <CorrelationHeatmap matrix={metrics.correlationMatrix} />
                            </ChartContainer>
                            <ChartContainer title="Riesgo vs. Retorno de Activos">
                                <EfficientFrontierScatterChart assets={assets} portfolio={portfolio} />
                            </ChartContainer>
                        </div>
                    </div>
                )}
                {activeTab === 'performance' && (
                     <div>
                        <ChartContainer title="Evolución Histórica">
                            <EvolutionLineChart portfolio={portfolio} />
                        </ChartContainer>
                     </div>
                )}
                {activeTab === 'news' && (
                     <div>
                        <NewsPanel news={news} />
                     </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;