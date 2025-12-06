const yahooFinance = require('yahoo-finance2').default;

const getHistoricalData = async (ticker) => {
    try {
        const queryOptions = { period1: '3mo', interval: '1d' };
        const result = await yahooFinance.historical(ticker, queryOptions);
        return result;
    } catch (error) {
        console.error(`Error fetching ${ticker}:`, error.message);
        return null;
    }
};

module.exports = { getHistoricalData };