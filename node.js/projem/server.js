// 1. dotenv'i en üste çağır ve .env dosyasını okumasını sağla
require('dotenv').config();

// Gerekli kütüphaneleri ve modeli içe aktar
const express = require('express');
const mongoose = require('mongoose');
const Product = require('./models/Product');

// Express uygulamasını oluştur
const app = express();

// 2. PORT ve DB_URI'yi .env dosyasından, yani process.env nesnesinden al
const PORT = process.env.PORT || 3001; // Eğer .env'de PORT tanımlı değilse, 3001'i kullan
const dbURI = process.env.DB_URI;

// --- MIDDLEWARE'LER ---

// 3. Gelen isteklerin body'sindeki JSON verisini okuyabilmek için middleware
app.use(express.json());

// 4. Gelen her isteği konsola yazdıran kendi özel logger middleware'imiz
app.use((req, res, next) => {
  // Gelen isteğin metodunu, yolunu ve o anki tarih/saati konsola yazdır
  console.log(`[${new Date().toLocaleString('tr-TR')}] ${req.method} isteği geldi: ${req.path}`);
  // İsteğin bir sonraki adıma (asıl rotaya) geçmesine izin ver
  next();
});

// --- VERİTABANI BAĞLANTISI ---
mongoose.connect(dbURI)
  .then(() => {
    console.log('Veritabanına başarıyla bağlandı!');
    // Veritabanı bağlantısı başarılı olduktan sonra sunucuyu dinlemeye başla
    app.listen(PORT, () => {
      console.log(`Sunucu http://localhost:${PORT} adresinde çalışmaya başladı...`);
    });
  })
  .catch((err) => {
    console.error('Veritabanı bağlantı hatası:', err);
  });


// --- TÜM CRUD ROTALARI ---

// CREATE: Yeni bir ürün oluşturma
app.post('/api/products', async (req, res) => {
  try {
    const newProduct = new Product(req.body);
    const savedProduct = await newProduct.save();
    res.status(201).json(savedProduct);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// READ: Tüm ürünleri getirme
app.get('/api/products', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// UPDATE: Belirli bir ürünü ID ile güncelleme
app.put('/api/products/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updatedProduct = await Product.findByIdAndUpdate(id, req.body, { new: true });
    if (!updatedProduct) {
      return res.status(404).json({ message: "Ürün bulunamadı" });
    }
    res.json(updatedProduct);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE: Belirli bir ürünü ID ile silme
app.delete('/api/products/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const deletedProduct = await Product.findByIdAndDelete(id);
    if (!deletedProduct) {
      return res.status(404).json({ message: "Ürün bulunamadı" });
    }
    res.json({ message: "Ürün başarıyla silindi" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});