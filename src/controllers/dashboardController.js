const MarketData = require('../services/marketDataService');
const TA = require('../services/technicalAnalysis');
const WatchlistService = require('../services/watchlistService'); // Import Service Baru

// 1. Tampilkan Dashboard
const getDashboard = async (req, res) => {
    try {
        // Ambil daftar saham dari file JSON
        const watchlist = WatchlistService.getWatchlist();

        const promises = watchlist.map(async (ticker) => {
            const history = await MarketData.getHistoricalData(ticker);
            
            if (!history || history.length === 0) return null;

            const closes = history.map(h => h.close);
            const lastCandle = history[history.length - 1];
            const prevCandle = history[history.length - 2]; 
            const currentPrice = lastCandle.close;
            const prevPrice = prevCandle.close;

            const ma20 = TA.calculateSMA(closes, 20);
            const ma50 = TA.calculateSMA(closes, 50);
            const changePct = ((currentPrice - prevPrice) / prevPrice) * 100;
            const trend = TA.analyzeTrend(currentPrice, ma20, ma50);
            const pattern = TA.getCandlePattern(lastCandle.open, lastCandle.high, lastCandle.low, lastCandle.close);

            return {
                ticker: ticker.replace('.JK', ''),
                fullTicker: ticker, // Butuh ini untuk tombol hapus
                price: currentPrice,
                changePct: changePct.toFixed(2),
                ma20: Math.round(ma20),
                ma50: Math.round(ma50),
                trend,
                pattern
            };
        });

        let stocks = await Promise.all(promises);
        stocks = stocks.filter(s => s !== null);

        res.render('dashboard/index', { 
            title: 'Market Overview', 
            stocks 
        });

    } catch (error) {
        console.error(error);
        res.status(500).send("Server Error");
    }
};

// 2. Fungsi Tambah Saham
const addStock = (req, res) => {
    const ticker = req.body.ticker; // Ambil dari Form
    if (ticker) {
        WatchlistService.addTicker(ticker);
    }
    res.redirect('/'); // Refresh halaman
};

// 3. Fungsi Hapus Saham
const deleteStock = (req, res) => {
    const ticker = req.params.ticker; // Ambil dari URL
    if (ticker) {
        WatchlistService.removeTicker(ticker);
    }
    res.redirect('/');
};

module.exports = { getDashboard, addStock, deleteStock };