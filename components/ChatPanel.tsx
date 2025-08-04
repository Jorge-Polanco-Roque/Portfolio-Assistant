
import React, { useState, useRef, useEffect } from 'react';
import { Message } from '../types';
import ReactMarkdown from 'react-markdown';

interface ChatPanelProps {
    messages: Message[];
    onSendMessage: (text: string) => void;
    isThinking: boolean;
    portfolioExists: boolean;
}

const UserIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
);

const AiIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a10 10 0 0 0-10 10c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.64-1.33-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71a3.8 3.8 0 0 1 .1-2.64s.84-.27 2.75 1.02a9.58 9.58 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.4.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85v2.72c0 .27.16.58.67.5A10 10 0 0 0 12 2z"/>
    </svg>
);

const ChatPanel: React.FC<ChatPanelProps> = ({ messages, onSendMessage, isThinking, portfolioExists }) => {
    const [input, setInput] = useState('');
    const endOfMessagesRef = useRef<HTMLDivElement>(null);

    const presetQuestions = [
        "Explica mi Ratio de Sharpe",
        "¿Cuáles son los mayores riesgos de mi portafolio?",
        "¿Cómo puedo mejorar la diversificación?",
        "Simula un escenario de recesión para este portafolio."
    ];

    useEffect(() => {
        endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSend = () => {
        if (input.trim() && !isThinking) {
            onSendMessage(input.trim());
            setInput('');
        }
    };

    return (
        <div className="bg-brand-secondary rounded-lg border border-brand-border shadow-lg flex flex-col h-[40rem] max-h-[70vh]">
            <h2 className="text-xl font-bold text-white p-4 border-b border-brand-border flex items-center">
                <AiIcon className="h-6 w-6 mr-2 text-brand-accent"/>
                Asistente IntelliVest
            </h2>
            <div className="flex-grow p-4 overflow-y-auto">
                <div className="space-y-4">
                    {messages.map((msg, index) => (
                        <div key={index} className={`flex items-start gap-3 ${msg.sender === 'user' ? 'justify-end' : ''}`}>
                            {msg.sender === 'ai' && <AiIcon className="h-6 w-6 text-brand-accent flex-shrink-0 mt-1" />}
                            <div className={`rounded-lg px-4 py-2 max-w-sm break-words ${msg.sender === 'user' ? 'bg-brand-accent text-white' : 'bg-brand-border/40'}`}>
                                 <div className="prose prose-sm prose-invert max-w-none prose-p:my-1 prose-ul:my-1 prose-strong:text-white">
                                    <ReactMarkdown>{msg.text}</ReactMarkdown>
                                </div>
                            </div>
                             {msg.sender === 'user' && <UserIcon className="h-6 w-6 text-brand-subtle flex-shrink-0 mt-1" />}
                        </div>
                    ))}
                    {isThinking && (
                        <div className="flex items-start gap-3">
                             <AiIcon className="h-6 w-6 text-brand-accent flex-shrink-0 mt-1" />
                            <div className="rounded-lg px-4 py-3 bg-brand-border/40">
                                <div className="flex items-center space-x-2">
                                    <div className="w-2 h-2 bg-brand-accent rounded-full animate-pulse"></div>
                                    <div className="w-2 h-2 bg-brand-accent rounded-full animate-pulse [animation-delay:0.2s]"></div>
                                    <div className="w-2 h-2 bg-brand-accent rounded-full animate-pulse [animation-delay:0.4s]"></div>
                                </div>
                            </div>
                        </div>
                    )}
                    <div ref={endOfMessagesRef} />
                </div>
            </div>

            {portfolioExists && (
                 <div className="px-4 pb-2 border-t border-brand-border pt-2">
                    <div className="flex flex-wrap gap-2">
                        {presetQuestions.map(q => (
                             <button key={q} onClick={() => onSendMessage(q)} disabled={isThinking}
                                className="px-3 py-1 text-xs bg-brand-border rounded-full hover:bg-brand-accent/50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                                 {q}
                             </button>
                        ))}
                    </div>
                </div>
            )}
           
            <div className="p-4 border-t border-brand-border">
                <div className="flex items-center space-x-2">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                        placeholder={portfolioExists ? "Haz una pregunta..." : "Genera un portafolio para empezar"}
                        className="flex-grow bg-brand-primary border border-brand-border rounded-lg p-2 focus:ring-2 focus:ring-brand-accent focus:outline-none disabled:opacity-50"
                        disabled={!portfolioExists || isThinking}
                    />
                    <button onClick={handleSend} disabled={!portfolioExists || isThinking || !input.trim()}
                        className="bg-brand-accent text-white rounded-lg p-2 hover:bg-blue-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ChatPanel;
