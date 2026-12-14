const express = require('express');
const helmet = require('helmet');
const morgan = require('morgan');

const app = express();

// Middleware
app.use(helmet());
app.use(morgan('dev'))
app.use(express.json());

// Routes
app.use((req, res) => {
  res.status(404).json({ message: 'Route niet gevonden' });
});


// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ message: err.message || 'Serverfout' });
});

module.exports = app;