import React from 'react';

const SkeletonBlock: React.FC<{ className?: string }> = ({ className }) => (
    <div className={`bg-brand-secondary/50 animate-pulse rounded-lg ${className}`} />
);

const DashboardSkeleton: React.FC = () => {
    return (
        <div className="flex flex-col gap-6">
            <div className="flex justify-between items-center">
                <div className="flex gap-4 border-b border-brand-border w-1/2">
                   <SkeletonBlock className="h-10 w-24 mb-[-1px]" />
                   <SkeletonBlock className="h-10 w-32" />
                   <SkeletonBlock className="h-10 w-28" />
                </div>
                <SkeletonBlock className="h-10 w-32" />
            </div>
           
            <div className="space-y-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <SkeletonBlock className="h-24" />
                    <SkeletonBlock className="h-24" />
                    <SkeletonBlock className="h-24" />
                    <SkeletonBlock className="h-24" />
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <SkeletonBlock className="h-72" />
                    <SkeletonBlock className="h-72" />
                </div>
                 <div className="grid grid-cols-1 gap-6">
                    <SkeletonBlock className="h-80" />
                </div>
            </div>
        </div>
    );
};

export default DashboardSkeleton;