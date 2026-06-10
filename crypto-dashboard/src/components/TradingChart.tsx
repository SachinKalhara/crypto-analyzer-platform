import { useEffect, useRef } from 'react';
import { createChart, ColorType, CandlestickSeries } from 'lightweight-charts';

interface ChartProps {
  symbol: string;
}

export default function TradingChart({ symbol }: ChartProps) {
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null); 

  useEffect(() => {
    if (!chartContainerRef.current || !wrapperRef.current) return;

    const chart = createChart(chartContainerRef.current, {
      layout: {
        background: { type: ColorType.Solid, color: 'transparent' },
        textColor: '#848e9c',
      },
      grid: {
        vertLines: { color: 'rgba(42, 46, 57, 0.4)' },
        horzLines: { color: 'rgba(42, 46, 57, 0.4)' },
      },
      width: wrapperRef.current.clientWidth,
      height: 250,
      timeScale: { timeVisible: true, secondsVisible: false },
    });

    const candlestickSeries = chart.addSeries(CandlestickSeries, {
        upColor: '#0ecb81',
        downColor: '#f6465d',
        borderVisible: false,
        wickUpColor: '#0ecb81',
        wickDownColor: '#f6465d',
    });

    const fetchChartData = async () => {
      try {
        const response = await fetch(`https://api.binance.com/api/v3/klines?symbol=${symbol}&interval=1m&limit=100`);
        const data = await response.json();
        
        const formattedData = data.map((kline: any[]) => ({
          time: (kline[0] / 1000) as import('lightweight-charts').UTCTimestamp,
          open: parseFloat(kline[1]),
          high: parseFloat(kline[2]),
          low: parseFloat(kline[3]),
          close: parseFloat(kline[4]),
        }));

        candlestickSeries.setData(formattedData);
      } catch (error) {
        console.error("Chart data error:", error);
      }
    };

    fetchChartData();

    const resizeObserver = new ResizeObserver(entries => {
      if (entries.length === 0 || !wrapperRef.current) return;
      
      const newRect = entries[0].contentRect;
      chart.applyOptions({ 
          width: newRect.width, 
          height: newRect.height 
      });
    });

    resizeObserver.observe(wrapperRef.current);

    return () => {
      resizeObserver.disconnect();
      chart.remove();
    };
  }, [symbol]);

  return (
    <div 
      ref={wrapperRef} 
      style={{ 
        width: '100%', 
        height: '250px', 
        position: 'relative',
        marginTop: '1rem', 
        marginBottom: '1rem' 
      }}
    >
      <div 
        ref={chartContainerRef} 
        style={{ 
          position: 'absolute',
          top: 0, 
          left: 0, 
          right: 0, 
          bottom: 0 
        }} 
      />
    </div>
  );
}

