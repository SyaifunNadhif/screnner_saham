const fs = require('fs');
const path = require('path');

// UPDATE: Tambahkan folder 'data' di path-nya
const filePath = path.join(__dirname, '../../data/watchlist.json'); 

// ... sisa kode ke bawah tidak perlu diubah ...

const getWatchlist = () => {
    try {
        // Cek apakah file watchlist.json ada
        if (!fs.existsSync(filePath)) {
            return [];
        }
        const data = fs.readFileSync(filePath, 'utf8');
        return JSON.parse(data);
    } catch (err) {
        console.error("Gagal baca watchlist:", err.message);
        return [];
    }
};

const addTicker = (ticker) => {
    let list = getWatchlist();
    
    // Rapikan input (Huruf besar, hilangkan spasi, tambah .JK)
    ticker = ticker.toUpperCase().trim();
    if (!ticker.endsWith('.JK')) ticker += '.JK';

    // Cek duplikat agar tidak double
    if (!list.includes(ticker)) {
        list.push(ticker);
        // Simpan kembali ke file JSON
        fs.writeFileSync(filePath, JSON.stringify(list, null, 2));
    }
};

const removeTicker = (ticker) => {
    let list = getWatchlist();
    // Filter membuang saham yang dipilih
    list = list.filter(t => t !== ticker);
    fs.writeFileSync(filePath, JSON.stringify(list, null, 2));
};

module.exports = { getWatchlist, addTicker, removeTicker };