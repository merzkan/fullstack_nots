const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const userSchema = new Schema({
  email: {
    type: String,
    required: [true, 'Lütfen bir e-posta adresi girin.'], // E-posta alanı zorunludur
    unique: true, // Her e-posta adresi benzersiz olmalıdır
    lowercase: true // E-postayı otomatik olarak küçük harfe çevirir
  },
  password: {
    type: String,
    required: [true, 'Lütfen bir şifre girin.'], // Şifre alanı zorunludur
    minlength: [6, 'Şifre en az 6 karakter olmalıdır.'] // Minimum şifre uzunluğu
  }
});

const User = mongoose.model('User', userSchema);

module.exports = User;