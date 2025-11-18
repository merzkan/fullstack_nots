// controllers/authController.js

const User = require('../models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const registerUser = async (req, res) => {
  try {
    // 1. Kullanıcıdan email ve password'ü al
    const { email, password } = req.body;

    // 2. Bu email daha önce alınmış mı diye kontrol et
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      // Eğer kullanıcı varsa, hata döndür
      return res.status(400).json({ message: "Bu e-posta adresi zaten kullanılıyor." });
    }

    // 3. Şifreyi "hash"le (kıyma makinesinden geçir)
    // 10, "salt round" sayısıdır. Şifrelemeyi ne kadar karmaşık yapacağını belirler.
    const hashedPassword = await bcrypt.hash(password, 10);

    // 4. Yeni kullanıcıyı oluştur (hash'lenmiş şifre ile)
    const newUser = new User({
      email: email,
      password: hashedPassword
    });

    // 5. Yeni kullanıcıyı veritabanına kaydet
    await newUser.save();

    // 6. Başarılı cevabı gönder (Şifreyi asla geri gönderme!)
    res.status(201).json({ message: "Kullanıcı başarıyla oluşturuldu." });

  } catch (error) {
    res.status(500).json({ message: "Sunucuda bir hata oluştu.", error: error.message });
  }
};

const loginUser = async (req, res) => {
  try {
    // 1. Kullanıcıdan email ve password'ü al
    const { email, password } = req.body;

    // 2. Bu email'e sahip bir kullanıcı var mı diye veritabanında bul
    const user = await User.findOne({ email });
    if (!user) {
      // Eğer kullanıcı bulunamazsa, hata döndür
      return res.status(400).json({ message: "Geçersiz e-posta veya şifre." });
    }

    // 3. Gönderilen şifre ile veritabanındaki hash'lenmiş şifreyi karşılaştır
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      // Eğer şifreler eşleşmezse, hata döndür
      return res.status(400).json({ message: "Geçersiz e-posta veya şifre." });
    }

    // 4. Şifre doğruysa, bir "giriş bileti" (JWT) oluştur
    const payload = {
      id: user._id,
      email: user.email
    };
    
    const token = jwt.sign(
      payload, 
      process.env.JWT_SECRET, 
      { expiresIn: '1h' } // Token'ın geçerlilik süresi (1 saat)
    );

    // 5. Başarılı cevabı ve token'ı kullanıcıya gönder
    res.status(200).json({ 
      message: "Giriş başarılı.",
      token: token 
    });

  } catch (error) {
    res.status(500).json({ message: "Sunucuda bir hata oluştu.", error: error.message });
  }
};


// Dışa aktarma kısmını güncelle
module.exports = {
  registerUser,
  loginUser // Yeni fonksiyonu da ekle
};