import React, { useState, useCallback, useEffect } from 'react';
import { Portfolio, RiskProfile, TimeHorizon, Message, Asset, IndustryPerformance, Theme, NewsArticle } from './types';
import { AVAILABLE_ASSETS, RISK_PROFILES, TIME_HORIZONS, SECTORS } from './constants';
import { generatePortfolio } from './services/portfolioOptimizer';
import { getMultipleAssetData, calculatePortfolioMetrics, getIndustryPerformance, getMarketNews } from './services/financeService';
import { streamChatResponse } from './services/geminiService';

import Header from './components/Header';
import PortfolioControls from './components/PortfolioControls';
import Dashboard from './components/Dashboard';
import ChatPanel from './components/ChatPanel';
import SavedPortfolios from './components/SavedPortfolios';
import IndustryPerformanceWidget from './components/IndustryPerformance';

const App: React.FC = () => {
    const [selectedTickers, setSelectedTickers] = useState<string[]>(['AAPL', 'MSFT', 'NVDA', 'SPY', 'JPM']);
    const [riskProfile, setRiskProfile] = useState<RiskProfile>(RISK_PROFILES[1]);
    const [timeHorizon, setTimeHorizon] = useState<TimeHorizon>(TIME_HORIZONS[2]);
    const [portfolio, setPortfolio] = useState<Portfolio | null>(null);
    const [assets, setAssets] = useState<Asset[]>([]);
    
    const [messages, setMessages] = useState<Message[]>([]);
    const [isThinking, setIsThinking] = useState(false);
    const [isGenerating, setIsGenerating] = useState(true);
    
    const [savedPortfolios, setSavedPortfolios] = useState<Portfolio[]>([]);
    const [selectedSectors, setSelectedSectors] = useState<string[]>(['all']);
    const [industryPerformance, setIndustryPerformance] = useState<IndustryPerformance[]>([]);
    const [news, setNews] = useState<NewsArticle[]>([]);
    const [theme, setTheme] = useState<Theme>('dark');

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
    }, [theme]);

    const handleGeneratePortfolio = useCallback(async (isInitialLoad = false) => {
        setIsGenerating(true);
        if (!isInitialLoad) {
            setPortfolio(null);
        }

        let filteredAssets = AVAILABLE_ASSETS;
        if (!selectedSectors.includes('all')) {
            filteredAssets = AVAILABLE_ASSETS.filter(a => selectedSectors.includes(a.sector));
        }
        
        const tickersForPortfolio = filteredAssets
            .filter(a => selectedTickers.includes(a.ticker))
            .map(a => a.ticker);

        if (tickersForPortfolio.length === 0) {
            setPortfolio(null);
            setAssets([]);
            setMessages([{ sender: 'ai', text: 'Por favor, selecciona al menos un activo para generar un portafolio.' }]);
            setIsGenerating(false);
            return;
        }

        const assetsWithData = await getMultipleAssetData(tickersForPortfolio);
        const newPortfolioTemplate = generatePortfolio(assetsWithData, riskProfile.id, timeHorizon.id);
        const metrics = calculatePortfolioMetrics(newPortfolioTemplate, assetsWithData);
        
        const portfolioWithMetrics = {
            ...newPortfolioTemplate,
            metrics,
        };
        
        setPortfolio(portfolioWithMetrics);
        setAssets(assetsWithData);
        
        if (isInitialLoad && messages.length === 0) {
             setMessages([{ 
                sender: 'ai', 
                text: `¡Bienvenido! He generado un portafolio inicial **${riskProfile.label}** a **${timeHorizon.label}**. Explora los datos o hazme una pregunta.` 
            }]);
        }

        setIsGenerating(false);

    }, [selectedTickers, riskProfile, timeHorizon, selectedSectors, messages.length]);

     useEffect(() => {
        const loadInitialData = async () => {
            setIsGenerating(true);
            const [industryData, newsData] = await Promise.all([
                getIndustryPerformance(),
                getMarketNews()
            ]);
            setIndustryPerformance(industryData);
            setNews(newsData);
            await handleGeneratePortfolio(true);
        };
        
        loadInitialData();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleSendMessage = useCallback(async (text: string) => {
        if (isThinking) return;

        const userMessage: Message = { sender: 'user', text };
        setMessages(prev => [...prev, userMessage]);
        setIsThinking(true);
        
        const aiMessage: Message = { sender: 'ai', text: '' };
        setMessages(prev => [...prev, aiMessage]);

        const context = {
            portfolio: portfolio,
            assets: assets,
        };

        try {
            const stream = streamChatResponse(text, context);
            for await (const chunk of stream) {
                aiMessage.text += chunk;
                setMessages(prev => [...prev.slice(0, -1), { ...aiMessage }]);
            }
        } catch (error) {
            console.error("Error streaming from Gemini:", error);
            aiMessage.text = "Lo siento, he encontrado un error al procesar tu solicitud. Por favor, inténtalo de nuevo.";
            setMessages(prev => [...prev.slice(0, -1), { ...aiMessage }]);
        } finally {
            setIsThinking(false);
        }
    }, [isThinking, portfolio, assets]);

    const handleSavePortfolio = useCallback(() => {
        if (!portfolio) return;
        const name = prompt("Dale un nombre a tu portafolio:", `Portafolio ${riskProfile.label}`);
        if (name) {
            const newSavedPortfolio: Portfolio = { ...portfolio, id: Date.now().toString(), name: name };
            setSavedPortfolios(prev => [...prev, newSavedPortfolio]);
             setMessages(prev => [...prev, { sender: 'ai', text: `He guardado el portafolio "${name}" correctamente.` }]);
        }
    }, [portfolio, riskProfile.label]);

    const handleLoadPortfolio = useCallback(async (portfolioId: string) => {
        const portfolioToLoad = savedPortfolios.find(p => p.id === portfolioId);
        if (portfolioToLoad) {
            setIsGenerating(true);
            setPortfolio(null);

            const loadedAssetTickers = portfolioToLoad.assets.map(pa => pa.ticker);
            const loadedAssetsWithData = await getMultipleAssetData(loadedAssetTickers);
            
            setPortfolio(portfolioToLoad);
            setAssets(loadedAssetsWithData);
            setMessages([{ sender: 'ai', text: `He cargado el portafolio **${portfolioToLoad.name}**. ¿Qué deseas analizar?` }]);
            setIsGenerating(false);
        }
    }, [savedPortfolios]);

    const handleDeletePortfolio = useCallback((portfolioId: string) => {
        setSavedPortfolios(prev => prev.filter(p => p.id !== portfolioId));
        setMessages(prev => [...prev, { sender: 'ai', text: `He eliminado el portafolio guardado.` }]);
    }, []);

    return (
        <div className="min-h-screen bg-brand-primary font-sans">
            <Header theme={theme} onThemeChange={setTheme} />
            <main className="p-4 sm:p-6 lg:p-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Left Column: Controls and Chat */}
                    <div className="lg:col-span-4 xl:col-span-3 space-y-8">
                        <PortfolioControls
                            selectedTickers={selectedTickers}
                            onTickerChange={setSelectedTickers}
                            riskProfile={riskProfile}
                            onRiskProfileChange={setRiskProfile}
                            timeHorizon={timeHorizon}
                            onTimeHorizonChange={setTimeHorizon}
                            onGenerate={() => handleGeneratePortfolio(false)}
                            availableAssets={AVAILABLE_ASSETS}
                            sectors={SECTORS}
                            selectedSectors={selectedSectors}
                            onSectorChange={setSelectedSectors}
                            isGenerating={isGenerating}
                        />
                        <SavedPortfolios 
                            portfolios={savedPortfolios}
                            onLoad={handleLoadPortfolio}
                            onDelete={handleDeletePortfolio}
                        />
                        <IndustryPerformanceWidget data={industryPerformance} />
                        <ChatPanel
                            messages={messages}
                            onSendMessage={handleSendMessage}
                            isThinking={isThinking}
                            portfolioExists={!!portfolio && !isGenerating}
                        />
                    </div>
                    
                    {/* Right Column: Dashboard */}
                    <div className="lg:col-span-8 xl:col-span-9">
                        <Dashboard 
                            portfolio={portfolio} 
                            assets={assets}
                            onSavePortfolio={handleSavePortfolio}
                            isGenerating={isGenerating}
                            news={news}
                        />
                    </div>
                </div>
            </main>
        </div>
    );
};

export default App;