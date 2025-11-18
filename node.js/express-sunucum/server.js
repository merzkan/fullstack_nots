/*
-----------------------2.js--------------------------------------------
// 1. Express'i içe aktar
const express = require('express');

// 2. Express uygulamasını oluştur
const app = express();

// 3. Port numarasını belirle
const PORT = 3000;

// 4. Yönlendirme (Routing): Ana yola ('/') bir GET isteği geldiğinde ne yapılacağını tanımla
// req = Gelen istek (Request), res = Gönderilecek cevap (Response)
app.get('/', (req, res) => {
  // 5. Tarayıcıya basit bir metin gönder
  res.send('Merhaba Express!');
});

// 6. Sunucuyu belirlediğimiz portta dinlemeye başla
app.listen(PORT, () => {
  console.log(`Sunucu http://localhost:${PORT} adresinde çalışmaya başladı...`);
});
*/
/*
-----------------------3.js--------------------------------------------
const express = require('express');
const app = express();
const PORT = 3000;

// Ana yol
app.get('/', (req, res) => {
  res.send('Ana Sayfa');
});

// --- YENİ EKLENEN YOLLAR ---

// Hakkımızda yolu
app.get('/hakkimda', (req, res) => {
  res.send('Burası Hakkımızda sayfasıdır.');
});

// İletişim yolu
app.get('/iletisim', (req, res) => {
  res.send('Bizimle iletişime geçin!');
});

// Veri (JSON) döndüren API yolu
app.get('/api/urunler', (req, res) => {
  const urunler = [
    { id: 1, ad: 'Laptop', fiyat: 30000 },
    { id: 2, ad: 'Klavye', fiyat: 500 }
  ];
  res.json(urunler);
});
// ----------------------------

app.listen(PORT, () => {
  console.log(`Sunucu http://localhost:${PORT} adresinde çalışmaya başladı...`);
});
*/
/*
-----------------------4.js--------------------------------------------

const express = require('express');
const mongoose = require('mongoose'); // Mongoose'u içe aktar

// Express uygulamasını oluştur
const app = express();
const PORT = 3000;

// --- VERİTABANI BAĞLANTI KODU ---
// MongoDB Atlas'tan kopyaladığın bağlantı metnini buraya yapıştır.
// <password> kısmını kendi şifrenle değiştirmeyi unutma!
const dbURI = 'mongodb+srv://merzkan415:m4CXv1K9lUzCiV0o@gemini.av3g8fk.mongodb.net/?retryWrites=true&w=majority&appName=gemini';


mongoose.connect(dbURI)
  .then((result) => {
    console.log('Veritabanına başarıyla bağlandı!');
    // Veritabanı bağlantısı başarılı olduktan sonra sunucuyu dinlemeye başla.
    // Bu, veritabanı hazır olmadan istek almamanı garanti eder.
    app.listen(PORT, () => {
      console.log(`Sunucu http://localhost:${PORT} adresinde çalışmaya başladı...`);
    });
  })
  .catch((err) => {
    console.error('Veritabanı bağlantı hatası:', err);
  });
// ------------------------------------


// --- ROTALAR (Routes) ---

// Ana yol
app.get('/', (req, res) => {
  res.send('Ana Sayfa');
});

// Hakkımızda yolu
app.get('/hakkimda', (req, res) => {
  res.send('Burası Hakkımızda sayfasıdır.');
});

// İletişim yolu
app.get('/iletisim', (req, res) => {
  res.send('Bizimle iletişime geçin!');
});

// Veri (JSON) döndüren API yolu
app.get('/api/urunler', (req, res) => {
  const urunler = [
    { id: 1, ad: 'Laptop', fiyat: 30000 },
    { id: 2, ad: 'Klavye', fiyat: 500 }
  ];
  res.json(urunler);
});
*/