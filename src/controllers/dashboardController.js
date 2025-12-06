const config = require('../config/appConfig');
const MarketData = require('../services/marketDataService');
const TA = require('../services/technicalAnalysis');

const getDashboard = async (req, res) => {
    try {
        const promises = config.watchlist.map(async (ticker) => {
            const history = await MarketData.getHistoricalData(ticker);
            
            if (!history || history.length === 0) return null;

            // Ambil array harga close
            const closes = history.map(h => h.close);
            const currentPrice = closes[closes.length - 1];
            const prevPrice = closes[closes.length - 2];

            // Hitung Indikator pakai Service TA
            const ma20 = TA.calculateSMA(closes, 20);
            const ma50 = TA.calculateSMA(closes, 50);
            const changePct = ((currentPrice - prevPrice) / prevPrice) * 100;
            
            // Analisa Trend
            const trend = TA.analyzeTrend(currentPrice, ma20, ma50);

            return {
                ticker: ticker.replace('.JK', ''),
                price: currentPrice,
                changePct: changePct.toFixed(2),
                ma20: Math.round(ma20),
                ma50: Math.round(ma50),
                trend
            };
        });

        let stocks = await Promise.all(promises);
        stocks = stocks.filter(s => s !== null);

        // Render ke View
        res.render('dashboard/index', { 
            title: 'Market Overview', 
            stocks 
        });

    } catch (error) {
        res.status(500).send("Server Error: " + error.message);
    }
};

module.exports = { getDashboard };