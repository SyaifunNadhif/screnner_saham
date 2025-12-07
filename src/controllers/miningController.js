const fs = require('fs');
const path = require('path');
const MarketData = require('../services/marketDataService');
const TA = require('../services/technicalAnalysis');

// Load Data Mining dari JSON
const getMiningData = () => {
    try {
        const filePath = path.join(__dirname, '../../data/mining.json');
        const data = fs.readFileSync(filePath, 'utf8');
        return JSON.parse(data);
    } catch (err) {
        console.error("Gagal baca mining.json:", err.message);
        return [];
    }
};

const index = async (req, res) => {
    try {
        const categories = getMiningData();
        
        // Loop setiap Kategori -> Loop setiap Saham
        const dataPromises = categories.map(async (group) => {
            
            const stockPromises = group.stocks.map(async (ticker) => {
                const history = await MarketData.getHistoricalData(ticker);
                
                if (!history || history.length === 0) return null;

                const lastCandle = history[history.length - 1];
                const prevCandle = history[history.length - 2];
                const closes = history.map(h => h.close);

                const currentPrice = lastCandle.close;
                const prevPrice = prevCandle.close;
                const changePct = ((currentPrice - prevPrice) / prevPrice) * 100;
                
                // Indikator
                const ma20 = TA.calculateSMA(closes, 20);
                const trend = TA.analyzeTrend(currentPrice, ma20, TA.calculateSMA(closes, 50));
                
                // Candle Pattern (Biar tau ada sinyal reversal)
                const pattern = TA.getCandlePattern(lastCandle.open, lastCandle.high, lastCandle.low, lastCandle.close);

                return {
                    ticker: ticker.replace('.JK', ''),
                    price: currentPrice,
                    changePct: changePct.toFixed(2),
                    trend,
                    pattern
                };
            });

            // Tunggu data saham selesai
            const stocks = await Promise.all(stockPromises);
            
            return {
                name: group.name,
                description: group.description,
                stocks: stocks.filter(s => s !== null)
            };
        });

        const result = await Promise.all(dataPromises);

        res.render('mining/index', { 
            title: 'Sektor Mining', 
            groups: result 
        });

    } catch (error) {
        console.error(error);
        res.status(500).send("Server Error");
    }
};

module.exports = { index };