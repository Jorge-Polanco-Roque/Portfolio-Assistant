import React from 'react';
import { Portfolio } from '../types';

interface SavedPortfoliosProps {
    portfolios: Portfolio[];
    onLoad: (id: string) => void;
    onDelete: (id: string) => void;
}

const LoadIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M15.549 4.225a.75.75 0 01.385.93l-3.422 8.555a.75.75 0 01-1.32.09l-1.92-4.8a.75.75 0 00-.69-.499H3.75a.75.75 0 010-1.5h4.373a2.25 2.25 0 012.09 1.498l.587 1.468 2.203-5.507a.75.75 0 01.93-.385z" clipRule="evenodd" />
    </svg>
);

const DeleteIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M8.75 1A2.75 2.75 0 006 3.75v.443c-.795.077-1.58.22-2.365.468a.75.75 0 10.23 1.482l.149-.046A12.704 12.704 0 014.25 6.75v8.5a.75.75 0 00.75.75h10a.75.75 0 00.75-.75v-8.5a.75.75 0 00-1.25-.625V6.75a12.702 12.702 0 01-1.332-1.601l.149.046a.75.75 0 10.23-1.482A41.02 41.02 0 0014 4.193v-.443A2.75 2.75 0 0011.25 1h-2.5zM10 4c.84 0 1.673.025 2.5.075V3.75a1.25 1.25 0 00-1.25-1.25h-2.5A1.25 1.25 0 007.5 3.75v.325C8.327 4.025 9.16 4 10 4zM8.75 8a.75.75 0 01.75.75v5.5a.75.75 0 01-1.5 0v-5.5a.75.75 0 01.75-.75zm2.5 0a.75.75 0 01.75.75v5.5a.75.75 0 01-1.5 0v-5.5a.75.75 0 01.75-.75z" clipRule="evenodd" />
    </svg>
);

const SavedPortfolios: React.FC<SavedPortfoliosProps> = ({ portfolios, onLoad, onDelete }) => {
    return (
        <div className="bg-brand-secondary rounded-lg border border-brand-border p-5 space-y-4 shadow-lg">
            <h2 className="text-xl font-bold text-brand-text">Portafolios Guardados</h2>
            <div className="max-h-60 overflow-y-auto space-y-3">
                {portfolios.length === 0 ? (
                    <div className="text-center py-8">
                        <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-10 w-10 text-brand-subtle" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                        </svg>
                        <p className="mt-2 text-sm text-brand-subtle">
                            No tienes portafolios. <br/>¡Guarda uno para verlo aquí!
                        </p>
                    </div>
                ) : (
                    portfolios.map(p => (
                        <div key={p.id} className="bg-brand-primary p-3 rounded-lg border border-brand-border group hover:border-brand-accent transition-colors">
                            <div className="flex justify-between items-center">
                                <div>
                                    <h3 className="font-bold text-brand-text">{p.name}</h3>
                                    {p.metrics && (
                                        <p className="text-xs text-brand-subtle">
                                            Ret: <span className={p.metrics.expectedReturn > 0 ? 'text-green-400' : 'text-red-400'}>{(p.metrics.expectedReturn * 100).toFixed(1)}%</span> | 
                                            Riesgo: {(p.metrics.stdDev * 100).toFixed(1)}% | 
                                            Activos: {p.assets.length}
                                        </p>
                                    )}
                                </div>
                                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button
                                        onClick={() => onLoad(p.id!)}
                                        className="p-2 bg-brand-border rounded-md hover:bg-brand-accent text-brand-subtle hover:text-white"
                                        title="Cargar Portafolio"
                                    >
                                        <LoadIcon className="h-4 w-4" />
                                    </button>
                                    <button
                                        onClick={() => onDelete(p.id!)}
                                        className="p-2 bg-brand-border rounded-md hover:bg-brand-danger text-brand-subtle hover:text-white"
                                        title="Eliminar Portafolio"
                                    >
                                        <DeleteIcon className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default SavedPortfolios;