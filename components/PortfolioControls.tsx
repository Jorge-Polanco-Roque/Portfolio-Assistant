import React, { useMemo } from 'react';
import { RiskProfile, TimeHorizon, Asset } from '../types';
import { RISK_PROFILES, TIME_HORIZONS } from '../constants';

interface PortfolioControlsProps {
    selectedTickers: string[];
    onTickerChange: (tickers: string[]) => void;
    riskProfile: RiskProfile;
    onRiskProfileChange: (profile: RiskProfile) => void;
    timeHorizon: TimeHorizon;
    onTimeHorizonChange: (horizon: TimeHorizon) => void;
    onGenerate: () => void;
    isGenerating: boolean;
    availableAssets: Asset[];
    sectors: string[];
    selectedSectors: string[];
    onSectorChange: (sectors: string[]) => void;
}

const CheckboxIcon: React.FC<{checked: boolean; indeterminate?: boolean}> = ({ checked, indeterminate = false }) => (
    <svg className={`h-5 w-5 flex-shrink-0 ${checked || indeterminate ? 'text-brand-accent' : 'text-brand-subtle'}`} viewBox="0 0 20 20" fill="currentColor">
       {checked ? (
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
        ) : indeterminate ? (
             <path d="M5 10a1 1 0 011-1h8a1 1 0 110 2H6a1 1 0 01-1-1z" />
        ) : (
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8 9a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1z" clipRule="evenodd" />
        )}
    </svg>
);

const SpinnerIcon: React.FC = () => (
    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
);


const PortfolioControls: React.FC<PortfolioControlsProps> = (props) => {
    const {
        selectedTickers, onTickerChange, riskProfile, onRiskProfileChange,
        timeHorizon, onTimeHorizonChange, onGenerate, availableAssets,
        sectors, selectedSectors, onSectorChange, isGenerating
    } = props;
    
    const handleTickerToggle = (ticker: string) => {
        const newSelection = selectedTickers.includes(ticker)
            ? selectedTickers.filter(t => t !== ticker)
            : [...selectedTickers, ticker];
        onTickerChange(newSelection);
    };
    
    const handleSectorToggle = (sector: string) => {
        if (sector === 'all') {
            onSectorChange(['all']);
        } else {
            const newSectors = selectedSectors.includes(sector)
                ? selectedSectors.filter(s => s !== 'all' && s !== sector)
                : [...selectedSectors.filter(s => s !== 'all'), sector];
            
            if (newSectors.length === 0 || newSectors.length === sectors.length) {
                onSectorChange(['all']);
            } else {
                onSectorChange(newSectors);
            }
        }
    };

    const filteredAssets = useMemo(() => {
        if (selectedSectors.includes('all')) {
            return availableAssets;
        }
        return availableAssets.filter(asset => selectedSectors.includes(asset.sector));
    }, [availableAssets, selectedSectors]);

    return (
        <div className="bg-brand-secondary rounded-lg border border-brand-border p-5 space-y-6 shadow-lg">
            <h2 className="text-xl font-bold text-white">Configurar Portafolio</h2>
            
            <div>
                <h3 className="font-semibold mb-2 text-brand-text">1. Filtrar por Sector</h3>
                <div className="max-h-32 overflow-y-auto space-y-2 p-2 bg-brand-primary rounded-md border border-brand-border">
                     <label className="flex items-center space-x-3 cursor-pointer p-1 rounded-md hover:bg-brand-border/50">
                        <input type="checkbox" className="hidden" checked={selectedSectors.includes('all')} onChange={() => handleSectorToggle('all')} />
                        <CheckboxIcon checked={selectedSectors.includes('all')} />
                        <span className="font-medium text-brand-text">Todos los Sectores</span>
                    </label>
                    {sectors.map(sector => (
                        <label key={sector} className="flex items-center space-x-3 cursor-pointer p-1 rounded-md hover:bg-brand-border/50">
                            <input type="checkbox" className="hidden" checked={selectedSectors.includes(sector)} onChange={() => handleSectorToggle(sector)} />
                            <CheckboxIcon checked={!selectedSectors.includes('all') && selectedSectors.includes(sector)} />
                            <span className="font-medium text-brand-text">{sector}</span>
                        </label>
                    ))}
                </div>
            </div>

            <div>
                <h3 className="font-semibold mb-2 text-brand-text">2. Seleccionar Activos</h3>
                <div className="max-h-60 overflow-y-auto space-y-2 p-2 bg-brand-primary rounded-md border border-brand-border">
                    {filteredAssets.map(asset => (
                        <label key={asset.ticker} className="flex items-center space-x-3 cursor-pointer p-1 rounded-md hover:bg-brand-border/50">
                            <input type="checkbox" className="hidden" checked={selectedTickers.includes(asset.ticker)} onChange={() => handleTickerToggle(asset.ticker)} />
                            <CheckboxIcon checked={selectedTickers.includes(asset.ticker)} />
                            <span className="font-medium text-sm text-brand-text">{asset.name}</span>
                            <span className="text-xs text-brand-subtle ml-auto">{asset.ticker}</span>
                        </label>
                    ))}
                </div>
            </div>

            <div>
                <h3 className="font-semibold mb-2 text-brand-text">3. Perfil de Riesgo</h3>
                <div className="grid grid-cols-3 gap-2">
                    {RISK_PROFILES.map(profile => (
                        <button key={profile.id} onClick={() => onRiskProfileChange(profile)}
                            className={`p-2 text-sm rounded-md transition-colors duration-200 text-brand-text ${riskProfile.id === profile.id ? 'bg-brand-accent text-white font-bold' : 'bg-brand-border hover:bg-brand-border/70'}`}>
                            {profile.label}
                        </button>
                    ))}
                </div>
            </div>

            <div>
                <h3 className="font-semibold mb-2 text-brand-text">4. Horizonte Temporal</h3>
                <div className="grid grid-cols-3 gap-2">
                    {TIME_HORIZONS.map(horizon => (
                        <button key={horizon.id} onClick={() => onTimeHorizonChange(horizon)}
                            className={`p-2 text-sm rounded-md transition-colors duration-200 text-brand-text ${timeHorizon.id === horizon.id ? 'bg-brand-accent text-white font-bold' : 'bg-brand-border hover:bg-brand-border/70'}`}>
                            {horizon.label}
                        </button>
                    ))}
                </div>
            </div>
            
            <button
                onClick={onGenerate}
                disabled={isGenerating}
                className="w-full bg-brand-success hover:bg-green-500 text-white font-bold py-3 px-4 rounded-lg transition-all transform hover:scale-105 shadow-lg flex items-center justify-center gap-2 disabled:bg-brand-subtle disabled:scale-100 disabled:cursor-not-allowed"
            >
                {isGenerating ? (
                    <>
                        <SpinnerIcon />
                        <span>Generando...</span>
                    </>
                ) : (
                    <>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                        </svg>
                        Generar / Actualizar Portafolio
                    </>
                )}
            </button>
        </div>
    );
};

export default PortfolioControls;