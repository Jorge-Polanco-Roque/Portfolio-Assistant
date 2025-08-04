
import { GoogleGenAI } from "@google/genai";
import { GeminiContext } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const formatPortfolioContext = (context: GeminiContext): string => {
    if (!context.portfolio) {
        return "No hay un portafolio generado actualmente.";
    }

    const { assets, metrics } = context.portfolio;
    
    let contextString = "Contexto del Portafolio Actual:\n";
    contextString += "===============================\n";

    contextString += "Asignación de Activos:\n";
    assets.forEach(asset => {
        contextString += `- ${asset.name} (${asset.ticker}): ${asset.allocation.toFixed(2)}%\n`;
    });
    contextString += "\n";

    if (metrics) {
        contextString += "Métricas Clave del Portafolio:\n";
        contextString += `- Rentabilidad Anual Esperada: ${(metrics.expectedReturn * 100).toFixed(2)}%\n`;
        contextString += `- Volatilidad (Desv. Estándar): ${(metrics.stdDev * 100).toFixed(2)}%\n`;
        contextString += `- Beta del Portafolio: ${metrics.beta.toFixed(2)}\n`;
        contextString += `- Ratio de Sharpe: ${metrics.sharpeRatio.toFixed(2)}\n`;
        contextString += "\n";

        contextString += "Diversificación por Sector:\n";
        Object.entries(metrics.sectorAllocation).forEach(([sector, percentage]) => {
            contextString += `- ${sector}: ${percentage.toFixed(2)}%\n`;
        });
    }
    
    contextString += "===============================\n";
    return contextString;
};

export async function* streamChatResponse(prompt: string, context: GeminiContext): AsyncGenerator<string> {
    const portfolioContext = formatPortfolioContext(context);
    
    const fullPrompt = `
        ${portfolioContext}
        
        System Instruction:
        Actúa como un asesor financiero experto, amigable y pedagógico. Tu nombre es 'IntelliVest'.
        - Explica conceptos complejos de forma sencilla.
        - Usa un tono profesional pero accesible.
        - Basa tus respuestas únicamente en el contexto del portafolio proporcionado.
        - No inventes datos ni ofrezcas consejos financieros garantizados. Siempre menciona que las rentabilidades pasadas no garantizan resultados futuros.
        - Utiliza markdown para formatear tus respuestas (negritas, listas).

        User Query:
        ${prompt}
    `;

    const model = 'gemini-2.5-flash';
    
    try {
        const result = await ai.models.generateContentStream({
            model: model,
            contents: fullPrompt,
        });

        for await (const chunk of result) {
            if (chunk.text) {
                yield chunk.text;
            }
        }
    } catch (error) {
        console.error('Error en la API de Gemini:', error);
        yield 'Hubo un problema al contactar al asistente de IA. Por favor, inténtalo de nuevo más tarde.';
    }
}
