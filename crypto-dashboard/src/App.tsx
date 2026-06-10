import { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, AlertTriangle, Activity, LayoutGrid, List } from 'lucide-react';
import TradingChart from '@/components/TradingChart';
import Footer from '@/components/Footer';
import { Button } from "@/components/ui/button";
import './App.css';

interface CoinData {
  symbol: string;
  currentPrice?: string;
  ema50?: string;
  rsi14?: string;
  signal?: string;
  status?: string;
}

export default function App() {
  const [coins, setCoins] = useState<CoinData[]>([]);
  const [isGridView, setIsGridView] = useState(true);
  useEffect(() => {
    let isMounted = true;
    const controller = new AbortController();

    const fetchSignals = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/signals`, {
        signal: controller.signal
        });
        const data = await response.json();
        if (isMounted && Array.isArray(data)) {
          setCoins(data);
        }
      } catch (error: any) {
        if (error.name !== 'AbortError') {
          console.error("API Error:", error);
        }
      }
    };

    fetchSignals();
    const interval = setInterval(fetchSignals, 3000);

    return () => {
      isMounted = false;
      clearInterval(interval);
      controller.abort();
    };
  }, []);

  return (
    <div className="dashboard-container">
      
      {/* Header Section */}
      <header className="header">
        <h1><Activity className="icon-large" /> Crypto Analyzer</h1>
        <p>Real-time Market Signals & TradingView Charts</p>
      </header>
      <div className="view-toggle-container">
        <Button 
          variant={isGridView ? "default" : "outline"} 
          onClick={() => setIsGridView(true)}
          className={`gap-2 transition-all duration-300 ${isGridView ? 'bg-[#2962ff] hover:bg-blue-700 text-white shadow-[0_0_15px_rgba(41,98,255,0.4)] border-none' : 'bg-transparent text-[#848e9c] border-[#848e9c]/30 hover:text-white'}`}
        >
          <LayoutGrid size={18} /> Grid View
        </Button>
        
        <Button 
          variant={!isGridView ? "default" : "outline"} 
          onClick={() => setIsGridView(false)}
          className={`gap-2 transition-all duration-300 ${!isGridView ? 'bg-[#2962ff] hover:bg-blue-700 text-white shadow-[0_0_15px_rgba(41,98,255,0.4)] border-none' : 'bg-transparent text-[#848e9c] border-[#848e9c]/30 hover:text-white'}`}
        >
          <List size={18} /> List View
        </Button>
      </div>

      {coins.length === 0 && (
        <div style={{ textAlign: 'center', marginTop: '50px', color: '#848e9c' }}>
          <h2>⏳ Backend එකට සම්බන්ධ වෙමින් පවතී...</h2>
        </div>
      )}

      <div className={isGridView ? "grid-container" : "list-container"}>
        {coins.map((coin) => (
          <div key={coin.symbol} className="crypto-card">
            <h2>{coin.symbol.replace('USDT', '')} <span className="usdt-tag">/ USDT</span></h2>
            
            {coin.status ? (
              <div className="loading-state">
                <div className="spinner"></div>
                <p>{coin.status}</p>
              </div>
            ) : (
              <div className="card-content">
                <div className="price-row">
                  <span className="label">වත්මන් මිල:</span>
                  <span className="value price">${coin.currentPrice}</span>
                </div>
                
                <TradingChart symbol={coin.symbol} />

                <div className="price-row">
                  <span className="label">EMA 50:</span>
                  <span className="value">${coin.ema50}</span>
                </div>
                <div className="price-row">
                  <span className="label">RSI 14:</span>
                  <span className={`value ${Number(coin.rsi14) > 70 ? 'text-red' : Number(coin.rsi14) < 30 ? 'text-green' : 'text-neutral'}`}>
                    {coin.rsi14}
                  </span>
                </div>
                
                <div className={`signal-box ${coin.signal?.includes('Up-trend') ? 'bullish' : coin.signal?.includes('Down-trend') ? 'bearish' : 'neutral'}`}>
                  {coin.signal?.includes('Up-trend') && <TrendingUp className="signal-icon" />}
                  {coin.signal?.includes('Down-trend') && <TrendingDown className="signal-icon" />}
                  {coin.signal?.includes('Overbought') && <AlertTriangle className="signal-icon" />}
                  <p>{coin.signal}</p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <Footer />

    </div>
  );
}