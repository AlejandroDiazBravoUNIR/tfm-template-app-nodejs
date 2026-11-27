const os = require('os');
const express = require('express');
const config = require('./config.json');

const app = express();

app.get('/', (req, res) => {
  res.json({
    message: 'Hello World!',
    app: config.app_name,
    environment: config.environment_name,
    version: config.app_version,
    runtime: `node ${process.version}`,
    hostname: os.hostname(),
  });
});

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

module.exports = app;
