const YahooFinanceClass = require('yahoo-finance2').default;
// Kita buat instance baru (Wajib untuk versi Anda)
const yahooFinance = new YahooFinanceClass();

const getHistoricalData = async (ticker) => {
    try {
        // 1. HITUNG TANGGAL MANUAL (Solusi Error "Missing period1")
        // Kita tidak pakai '3mo', tapi kita buat tanggal matematika.
        const today = new Date();
        const startDate = new Date();
        startDate.setDate(today.getDate() - 90); // Mundur 90 hari (kira-kira 3 bulan)

        // 2. OPSI QUERY (Wajib pakai period1 & period2 berupa Date Object)
        const queryOptions = { 
            period1: startDate, // Tanggal Awal
            period2: today,     // Tanggal Akhir (Hari ini)
            interval: '1d'      // Data harian
        };

        // 3. PANGGIL DATA
        // Kita tetap pakai .chart karena lebih stabil daripada .historical
        const result = await yahooFinance.chart(ticker, queryOptions);
        
        // Validasi data kosong
        if (!result || !result.quotes || result.quotes.length === 0) {
            return null;
        }

        return result.quotes; 

    } catch (error) {
        // Filter error agar terminal rapi
        if (error.message && error.message.includes('404')) {
            console.warn(`⚠️ Saham ${ticker} tidak ditemukan.`);
        } else {
            console.error(`❌ Gagal ambil data ${ticker}:`, error.message);
        }
        return null;
    }
};

module.exports = { getHistoricalData };