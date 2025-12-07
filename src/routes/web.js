const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/dashboardController');
const kongloController = require('../controllers/kongloController'); // Import Controller Baru
const miningController = require('../controllers/miningController')

router.use(express.urlencoded({ extended: true }));

// Halaman Dashboard Utama
router.get('/', dashboardController.getDashboard);
router.post('/add', dashboardController.addStock);
router.get('/delete/:ticker', dashboardController.deleteStock);

// Halaman Menu Konglo (BARU)
router.get('/konglo', kongloController.index);
router.get('/mining', miningController.index);

module.exports = router;