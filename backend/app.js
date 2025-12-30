const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config({ path: './config.env' });
const mongoose = require('mongoose');
const express = require('express');
const app = express(); // Removed 'new' as it's not needed

// Import routes after dotenv is configured
require('./db/conn');

const PORT = process.env.PORT || 5001; // Changed default to 5001

app.use(cors()); 
app.use(express.json()); 
app.use(require('./router/auth'));

const consoleURL = (req, res, next) => {
    console.log(`User at URL: http://localhost:${PORT}${req.url}`);
    next();
}

app.get('/', consoleURL, (req, res) => {
    res.send('Hello world');
});

app.get('*', consoleURL, (req, res) => {
    res.send(`<center><h1>404</h1><h3>The Page you are Looking for is Not Found</h3></center>`);
});

// Start server only if we're not in test mode
if (process.env.NODE_ENV !== 'test') {
    app.listen(PORT, '0.0.0.0', () => {
        console.log(`Server running on port ${PORT}`);
        console.log(`MongoDB URL: ${process.env.DB ? 'Configured' : 'Not configured'}`);
    });
}

module.exports = app; // for testing