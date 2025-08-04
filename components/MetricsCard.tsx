
import React from 'react';

interface MetricsCardProps {
    title: string;
    value: string;
    isPercentage?: boolean;
}

const MetricsCard: React.FC<MetricsCardProps> = ({ title, value, isPercentage }) => {
    const numericValue = parseFloat(value);
    const colorClass = isPercentage && !isNaN(numericValue)
        ? numericValue > 0 ? 'text-brand-success' : 'text-brand-danger'
        : 'text-white';

    return (
        <div className="bg-brand-secondary p-4 rounded-lg border border-brand-border shadow-md">
            <h4 className="text-sm font-medium text-brand-subtle mb-1">{title}</h4>
            <p className={`text-2xl font-bold ${colorClass}`}>{value}</p>
        </div>
    );
};

export default MetricsCard;
