const fs = require('fs');
const path = require('path');
const MarketData = require('../services/marketDataService');
const TA = require('../services/technicalAnalysis');

// Load Data Konglo dari JSON
const getKongloData = () => {
    try {
        // UPDATE: Tambahkan folder 'data' di path-nya
        const filePath = path.join(__dirname, '../../data/konglo.json');
        
        const data = fs.readFileSync(filePath, 'utf8');
        return JSON.parse(data);
    } catch (err) {
        return [];
    }
};

const index = async (req, res) => {
    try {
        const kongloList = getKongloData();
        
        // Kita butuh proses async yang agak kompleks di sini
        // Kita loop setiap Konglomerat -> lalu loop setiap Sahamnya
        const dataPromises = kongloList.map(async (group) => {
            
            const stockPromises = group.stocks.map(async (ticker) => {
                const history = await MarketData.getHistoricalData(ticker);
                
                if (!history || history.length === 0) return null;

                const lastCandle = history[history.length - 1];
                const prevCandle = history[history.length - 2];
                const closes = history.map(h => h.close);

                const currentPrice = lastCandle.close;
                const prevPrice = prevCandle.close;
                const changePct = ((currentPrice - prevPrice) / prevPrice) * 100;
                
                // Indikator Simple Saja
                const ma20 = TA.calculateSMA(closes, 20);
                const trend = TA.analyzeTrend(currentPrice, ma20, TA.calculateSMA(closes, 50));

                return {
                    ticker: ticker.replace('.JK', ''),
                    price: currentPrice,
                    changePct: changePct.toFixed(2),
                    trend
                };
            });

            // Tunggu semua saham dalam 1 grup selesai di-load
            const stocks = await Promise.all(stockPromises);
            
            return {
                name: group.name,
                description: group.description,
                stocks: stocks.filter(s => s !== null) // Hapus yang error
            };
        });

        const result = await Promise.all(dataPromises);

        res.render('konglo/index', { 
            title: 'Konglomerat Watch', 
            groups: result 
        });

    } catch (error) {
        console.error(error);
        res.status(500).send("Server Error");
    }
};

module.exports = { index };