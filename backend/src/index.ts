import express from 'express';
import cors from 'cors';
import { BinanceMarketDataService, type BinanceKlineData } from './services/binanceService';
import { TechnicalAnalyzer } from './services/indicatorService';

const app = express();
app.use(cors());

const PORT = 3000;
const targetCoins = ['BTCUSDT', 'ETHUSDT', 'SOLUSDT', 'BNBUSDT'];
const TIMEFRAME = '1m'; 

const priceHistory: Record<string, number[]> = {};

app.get('/api/signals', (req, res) => {
  const responseData = targetCoins.map(symbol => {
    const prices = priceHistory[symbol];
    
    if (!prices || prices.length < 50) {
      return { symbol, status: 'Loading Data...' };
    }

    const currentPrice = prices[prices.length - 1];
    const ema50 = TechnicalAnalyzer.getEMA(prices, 50);
    const rsi14 = TechnicalAnalyzer.getRSI(prices, 14);
    
    if (ema50 === null || rsi14 === null) {
        return { symbol, status: 'Calculating...' };
    }

    const analysisMessage = TechnicalAnalyzer.analyze(currentPrice, ema50, rsi14);

    return {
      symbol,
      currentPrice: currentPrice.toFixed(2),
      ema50: ema50.toFixed(2),
      rsi14: rsi14.toFixed(2),
      signal: analysisMessage
    };
  });

  res.json(responseData);
});

async function startSystem() {
  console.log('🚀 System Started');
  
  for (const symbol of targetCoins) {
    const history = await BinanceMarketDataService.getHistoricalPrices(symbol, TIMEFRAME, 100);
    priceHistory[symbol] = history;
  }

  const marketData = new BinanceMarketDataService(targetCoins, TIMEFRAME);

  marketData.connect((data: BinanceKlineData) => {
    const symbol = data.s;
    const currentClosePrice = parseFloat(data.k.c);
    const isCandleClosed = data.k.x;

    if (isCandleClosed) {
      priceHistory[symbol].push(currentClosePrice);
      if (priceHistory[symbol].length > 100) priceHistory[symbol].shift();
    } else {
  
      const tempPrices = [...priceHistory[symbol], currentClosePrice];
  
    }
  });

  app.listen(PORT, () => {
    console.log(`\n✅ Web Server is Running!`);
    console.log(`🔗 Go to Get Data: http://localhost:${PORT}/api/signals\n`);
  });

  process.on('SIGINT', () => {
    marketData.disconnect();
    process.exit(0);
  });
}

startSystem();