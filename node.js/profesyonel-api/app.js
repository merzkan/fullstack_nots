require('dotenv').config();
const express = require('express');
const cors = require('cors');

const connectDB = require('./config/db');
const productRoutes = require('./routes/productRoutes');
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const logger = require('./middleware/logger');

// Veritabanına bağlan
connectDB();

const app = express();

// Middleware'ler
app.use(express.json());
app.use(cors());
app.use(logger);

// Rotalar
app.use('/api/products', productRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Sunucu http://localhost:${PORT} adresinde çalışmaya başladı...`);
});