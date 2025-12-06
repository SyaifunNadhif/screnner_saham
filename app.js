const express = require('express');
const path = require('path');
const config = require('./src/config/appConfig');
const webRoutes = require('./src/routes/web');

const app = express();

// View Engine Setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'src/views'));

// Static Folder
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.use('/', webRoutes);

// Start Server
app.listen(config.port, () => {
    console.log(`🚀 ${config.appName} running on http://localhost:${config.port}`);
});