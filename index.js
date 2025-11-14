const {createServer} = require('http');
const express = require('express');

const dotenv = require('dotenv');
const bodyParser = require('body-parser');

dotenv.config();

const app = require('./config/router-factory');

const httpServer = createServer(app);

process.on('SIGINT', () => httpServer.close((error) => {
    if (error) {
        console.error(`${error.name}: ${error.message}`);
    }
    process.exit(error ? 1 : 0);
}));

httpServer.listen(8989, () => {console.log('listening on port *:8989');});

