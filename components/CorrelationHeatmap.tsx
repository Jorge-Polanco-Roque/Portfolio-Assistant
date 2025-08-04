
import React from 'react';

interface CorrelationHeatmapProps {
    matrix: { [key: string]: { [key: string]: number } };
}

const CorrelationHeatmap: React.FC<CorrelationHeatmapProps> = ({ matrix }) => {
    const tickers = Object.keys(matrix);
    if(tickers.length === 0) return null;

    const getColor = (value: number) => {
        if (value >= 0.7) return 'bg-red-800';
        if (value >= 0.4) return 'bg-red-600';
        if (value >= 0.1) return 'bg-yellow-600';
        if (value >= -0.1) return 'bg-gray-700';
        if (value >= -0.4) return 'bg-green-600';
        return 'bg-green-800';
    };

    return (
        <div className="w-full h-full flex items-center justify-center">
            <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${tickers.length + 1}, minmax(0, 1fr))` }}>
                {/* Header Row */}
                <div />
                {tickers.map(ticker => (
                    <div key={ticker} className="text-xs font-bold text-center text-brand-subtle rotate-[-45deg] h-10 flex items-end justify-center">
                        <span>{ticker}</span>
                    </div>
                ))}
                {/* Data Rows */}
                {tickers.map(rowTicker => (
                    <React.Fragment key={rowTicker}>
                        <div className="text-xs font-bold text-right text-brand-subtle flex items-center justify-end pr-1">{rowTicker}</div>
                        {tickers.map(colTicker => (
                            <div
                                key={`${rowTicker}-${colTicker}`}
                                className={`w-full aspect-square rounded-sm flex items-center justify-center ${getColor(matrix[rowTicker][colTicker])}`}
                                title={`${rowTicker} vs ${colTicker}: ${matrix[rowTicker][colTicker].toFixed(2)}`}
                            >
                                <span className="text-white text-xs font-mono">{matrix[rowTicker][colTicker].toFixed(1)}</span>
                            </div>
                        ))}
                    </React.Fragment>
                ))}
            </div>
        </div>
    );
};

export default CorrelationHeatmap;
