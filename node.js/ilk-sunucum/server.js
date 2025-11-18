// 1. Node.js'in temel 'http' modülünü içe aktarıyoruz.
// Bu modül, sunucu oluşturmamızı sağlar.
const http = require('http');

// 2. Bir sunucu oluşturuyoruz. Bu sunucu, her istek (request) geldiğinde
// çalışacak bir fonksiyon alır.
const server = http.createServer((req, res) => {
  
  // 3. Tarayıcıya bir cevap (response) gönderiyoruz.
  // Cevabın durum kodunu (200 = Başarılı) ve içerik tipini belirtiyoruz.
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
  
  // 4. Cevabın içeriğini yazıp, cevabı sonlandırıyoruz.
  res.end('Merhaba Dünya!');
});

// 5. Sunucunun hangi portu dinleyeceğini belirtiyoruz.
// 3000 numaralı kapıdan gelen istekleri dinle.
const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Sunucu http://localhost:${PORT} adresinde çalışmaya başladı...`);
});