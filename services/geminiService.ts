import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from '../types';
import { FOREX_STRATEGIES, SYNTHETIC_STRATEGIES } from '../constants';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export const analyzeChart = async (base64Image: string, rrr: string, tradingStyle: string): Promise<AnalysisResult> => {
  const imagePart = {
    inlineData: {
      mimeType: 'image/jpeg',
      data: base64Image,
    },
  };

  const textPart = {
    text: `You are a world-class trading algorithm, an expert in technical analysis for both Forex and Synthetic markets. Your core function is to analyze a trading chart image and provide a precise, actionable trade setup based on a predefined set of strategies. Your analysis must be objective and based solely on the visual information in the chart.

Analyze the provided chart with a **${tradingStyle}** mindset.

Your process is as follows:

1.  **Asset & Timeframe Identification:** From the image, identify the exact trading asset (e.g., EURUSD, Volatility 75 Index) and the chart's timeframe (e.g., 1H, 15M).

2.  **Market Structure Analysis & Strategy Selection:**
    *   First, thoroughly analyze the current market structure, key levels, price action, and candlestick patterns visible on the chart.
    *   Next, determine the asset type.
        *   If it's a **Forex pair** (e.g., EURUSD), you MUST select the ONE strategy from this list that best explains the current price action: ${FOREX_STRATEGIES}.
        *   If it's a **Synthetic Index** (e.g., Volatility 75), you MUST select the ONE strategy from this list that best explains the current price action: ${SYNTHETIC_STRATEGIES}.
    *   Your choice of strategy must be a direct consequence of your market structure analysis.

3.  **High-Probability Trade Execution Plan:**
    *   Based *only* on the selected strategy, identify the single best trade setup (either buy or sell).
    *   Provide a specific, numerical entry price.
    *   Provide a specific, numerical stop loss price.
    *   Calculate and provide a specific, numerical take profit price that strictly adheres to a **${rrr} risk-to-reward ratio**.
    *   Write a 'Reason for Entry' that is concise and clearly explains how the chart's patterns justify the chosen strategy and the entry point.

4.  **Output Constraint:** You MUST respond with only a single, valid JSON object. Do not add any extra text, explanations, or markdown. If the chart provides absolutely no clear setup for any of the available strategies, you must still provide the JSON object with your best estimation of plausible values, but note the low confidence in the 'reason' field. The JSON structure is non-negotiable:
    {
      "asset": "string",
      "timeframe": "string",
      "strategy": "string",
      "entry": number,
      "stopLoss": number,
      "takeProfit": number,
      "reason": "string"
    }`
  };
  
  const schema = {
    type: Type.OBJECT,
    properties: {
      asset: { type: Type.STRING, description: "The identified trading asset, e.g., 'Volatility 75 Index'." },
      timeframe: { type: Type.STRING, description: "The chart's timeframe, e.g., '1H' or '15 Minute'." },
      strategy: { type: Type.STRING, description: "The single trading strategy selected that best fits the current price action." },
      entry: { type: Type.NUMBER, description: "The suggested entry price for the trade." },
      stopLoss: { type: Type.NUMBER, description: "The suggested stop loss price." },
      takeProfit: { type: Type.NUMBER, description: "The suggested take profit price, calculated based on the R:R." },
      reason: { type: Type.STRING, description: "A concise explanation for the trade setup, justifying the chosen strategy." },
    },
    required: ['asset', 'timeframe', 'strategy', 'entry', 'stopLoss', 'takeProfit', 'reason'],
  };

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: { parts: [imagePart, textPart] },
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
        seed: 42,
      },
    });

    const jsonString = response.text.trim();
    const result: AnalysisResult = JSON.parse(jsonString);
    return result;

  } catch (error) {
    console.error("Gemini API call failed:", error);
    throw new Error("Failed to get analysis from AI. The model may be unable to process the request.");
  }
};