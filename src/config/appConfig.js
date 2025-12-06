require('dotenv').config();

module.exports = {
    port: process.env.PORT || 3000,
    appName: process.env.APP_NAME,
    watchlist: ['BBCA.JK', 'BBRI.JK', 'TLKM.JK', 'GOTO.JK', 'UNTR.JK', 'ADRO.JK', 'BMRI.JK']
};