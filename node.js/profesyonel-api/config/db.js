const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.DB_URI);
    console.log('Veritabanına başarıyla bağlandı!');
  } catch (err) {
    console.error('Veritabanı bağlantı hatası:', err);
    process.exit(1);
  }
};

module.exports = connectDB;