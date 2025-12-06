// Class khusus untuk menghitung indikator
class TechnicalAnalysis {
    
    static calculateSMA(prices, period) {
        if (prices.length < period) return 0;
        const slice = prices.slice(-period);
        const sum = slice.reduce((a, b) => a + b, 0);
        return sum / period;
    }

    static analyzeTrend(price, ma20, ma50) {
        if (price > ma20 && ma20 > ma50) return { status: 'STRONG BULLISH', color: 'green' };
        if (price > ma20) return { status: 'BULLISH', color: 'blue' };
        if (price < ma20 && price > ma50) return { status: 'NEUTRAL', color: 'gray' };
        return { status: 'BEARISH', color: 'red' };
    }
}

module.exports = TechnicalAnalysis;