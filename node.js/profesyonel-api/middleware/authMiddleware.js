// middleware/authMiddleware.js

const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {
  let token;

  // 1. İstek başlığında (header) 'Authorization' var mı diye kontrol et
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      // 2. 'Bearer ' kelimesini atıp sadece token'ı al
      token = req.headers.authorization.split(' ')[1];

      // 3. Token'ı bizim gizli anahtarımızla doğrula
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // 4. Doğrulanmış kullanıcı bilgisini isteğe (req) ekle ki sonraki rotalar kullanabilsin
      req.user = decoded;

      // 5. Her şey yolundaysa, bir sonraki adıma geç
      next();
    } catch (error) {
      res.status(401).json({ message: 'Geçerli bir token bulunamadı, yetkilendirme reddedildi.' });
    }
  }

  if (!token) {
    res.status(401).json({ message: 'Token bulunamadı, yetkilendirme reddedildi.' });
  }
};

module.exports = { protect };