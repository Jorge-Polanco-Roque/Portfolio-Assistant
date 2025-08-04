import React from 'react';
import { NewsArticle } from '../types';

interface NewsPanelProps {
    news: NewsArticle[];
}

const NewsPanel: React.FC<NewsPanelProps> = ({ news }) => {
    return (
        <div className="bg-brand-secondary rounded-lg border border-brand-border p-4 shadow-lg">
            <h3 className="text-xl font-semibold text-brand-text mb-4">Últimas Noticias del Mercado</h3>
            <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-2">
                {news.map(article => (
                    <div key={article.id} className="bg-brand-primary p-4 rounded-lg border border-brand-border/50">
                        <h4 className="font-bold text-brand-text text-md">{article.headline}</h4>
                        <p className="text-xs text-brand-subtle mb-2">
                            {article.source} - <span className="italic">{article.publishedAt}</span>
                        </p>
                        <p className="text-sm text-brand-text/90">{article.summary}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default NewsPanel;