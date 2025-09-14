
export interface AnalysisResult {
  asset: string;
  timeframe: string;
  strategy: string;
  entry: number;
  stopLoss: number;
  takeProfit: number;
  reason: string;
}
