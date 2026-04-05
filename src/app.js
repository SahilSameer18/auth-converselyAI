const express = require('express');
require('express-async-errors');
const cors = require('cors');
const morgan = require('morgan');
const authRoutes = require('./routes/authRoutes');
const taskRoutes = require('./routes/taskRoutes');
const errorHandler = require('./middleware/errorHandler');
const { connectPostgres } = require('./config/pg.db');
const { connectMongo } = require('./config/mongo.db');

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Database connections
connectPostgres();
connectMongo();

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);

// Global error handler
app.use(errorHandler);

app.get('/', (req, res) => {
  res.json({ message: 'Task Management API is running' });
});

module.exports = app;
