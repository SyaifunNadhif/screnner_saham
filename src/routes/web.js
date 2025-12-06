const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/dashboardController');

router.get('/', dashboardController.getDashboard);

// Nanti kalau mau tambah halaman detail saham:
// router.get('/detail/:ticker', dashboardController.getDetail);

module.exports = router;