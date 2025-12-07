class TechnicalAnalysis {
    static calculateSMA(prices, period) {
        if (prices.length < period) return 0;
        const slice = prices.slice(-period);
        const sum = slice.reduce((a, b) => a + b, 0);
        return sum / period;
    }

    static analyzeTrend(price, ma20, ma50) {
        if (price > ma20 && ma20 > ma50) return { status: 'STRONG UPTREND', color: 'green' };
        if (price > ma20) return { status: 'UPTREND', color: 'blue' };
        if (price < ma20 && price > ma50) return { status: 'CORRECTION', color: 'yellow' };
        return { status: 'DOWNTREND', color: 'red' };
    }

    static getCandlePattern(open, high, low, close) {
        const body = Math.abs(close - open);
        const range = high - low;
        const upperShadow = high - Math.max(open, close);
        const lowerShadow = Math.min(open, close) - low;
        const isGreen = close > open;

        if (range === 0) return { name: 'Datar', icon: '➖', color: 'gray' };
        if (body <= range * 0.1) return { name: 'Doji', icon: '➕', color: 'text-yellow-400' };
        if (lowerShadow > body * 2 && upperShadow < body * 0.5) return { name: 'Hammer', icon: '🔨', color: isGreen ? 'text-green-400' : 'text-red-400' };
        if (body > range * 0.8) return { name: 'Marubozu', icon: '▮', color: isGreen ? 'text-green-500' : 'text-red-500' };
        if (body < range * 0.3 && upperShadow > body && lowerShadow > body) return { name: 'Spinning Top', icon: '♦', color: 'text-blue-300' };

        return { name: isGreen ? 'Bullish' : 'Bearish', icon: isGreen ? '▲' : '▼', color: isGreen ? 'text-green-400' : 'text-red-400' };
    }
}

module.exports = TechnicalAnalysis;