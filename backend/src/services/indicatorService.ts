import { EMA, RSI } from 'technicalindicators';

export class TechnicalAnalyzer {
  
  /**
   * Calculates the Exponential Moving Average (EMA)
   * @param prices Array of historical closing prices
   * @param period The time period (e.g., 20, 50, 200)
   * @returns The latest EMA value or null if insufficient data
   */
  public static getEMA(prices: number[], period: number): number | null {
    // Requires sufficient data points for accurate calculation
    if (prices.length < period) return null;

    const emaResult = EMA.calculate({ period: period, values: prices });
    // Return the most recent (last) EMA value
    return emaResult[emaResult.length - 1] || null;
  }

  /**
   * Calculates the Relative Strength Index (RSI)
   * @param prices Array of historical closing prices
   * @param period The time period (default is 14)
   * @returns The latest RSI value or null if insufficient data
   */
  public static getRSI(prices: number[], period: number = 14): number | null {
    if (prices.length <= period) return null;

    const rsiResult = RSI.calculate({ period: period, values: prices });
    return rsiResult[rsiResult.length - 1] || null;
  }

  /**
   * Generates a basic market analysis signal based on EMA and RSI
   */
  public static analyze(price: number, ema50: number, rsi: number): string {
    let analysis = "";

    // Trend analysis using EMA 50
    if (price > ema50) {
      analysis += "🟢 Up-trend (Price is above EMA 50). ";
    } else {
      analysis += "🔴 Down-trend (Price is below EMA 50). ";
    }

    // Momentum analysis using RSI 14
    if (rsi > 70) {
      analysis += "⚠️ Risk: Overbought (Price may reverse downwards).";
    } else if (rsi < 30) {
      analysis += "✅ Opportunity: Oversold (Price may reverse upwards).";
    } else {
      analysis += "➖ Neutral (Market is in the middle range).";
    }

    return analysis.trim();
  }
}