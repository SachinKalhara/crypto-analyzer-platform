import WebSocket from 'ws';

export interface BinanceKlineData {
  e: string;
  E: number;
  s: string;
  k: {
    c: string;
    x: boolean; 
  };
}

export class BinanceMarketDataService {
  private ws: WebSocket | null = null;
  private readonly baseUrl = 'wss://stream.binance.com:9443/stream?streams=';

  constructor(private symbols: string[], private interval: string) {}

  public static async getHistoricalPrices(symbol: string, interval: string, limit: number = 100): Promise<number[]> {
    try {
      const url = `https://api.binance.com/api/v3/klines?symbol=${symbol}&interval=${interval}&limit=${limit}`;
      const response = await fetch(url);
      const data = await response.json();
      
      return data.map((kline: any[]) => parseFloat(kline[4]));
    } catch (error) {
      console.error(`❌ ${symbol} Old Data couldnot recieved`, error);
      return [];
    }
  }

  public connect(onMessage: (data: BinanceKlineData) => void): void {
    const streams = this.symbols.map(sym => `${sym.toLowerCase()}@kline_${this.interval}`).join('/');
    const connectionUrl = `${this.baseUrl}${streams}`;
    
    this.ws = new WebSocket(connectionUrl);

    this.ws.onopen = () => {
      console.log('✅ Live Data');
    };

    this.ws.onmessage = (event) => {
      try {
        const parsed = JSON.parse(event.data.toString());
        if (parsed && parsed.data) {
           onMessage(parsed.data as BinanceKlineData);
        }
      } catch (error) {
  
      }
    };

    this.ws.onclose = () => {
      setTimeout(() => this.connect(onMessage), 5000);
    };
  }

  public disconnect(): void {
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
  }
}