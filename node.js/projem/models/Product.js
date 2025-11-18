// models/Product.js

const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// 1. Ürün Şemasını (Veri Kalıbını) Oluştur
const productSchema = new Schema({
  name: {
    type: String,
    required: true // 'name' alanı zorunludur
  },
  price: {
    type: Number,
    required: true // 'price' alanı zorunludur
  },
  isInStock: {
    type: Boolean,
    default: true // Varsayılan olarak stokta kabul edilsin
  }
});

// 2. Şemayı kullanarak bir Model oluştur
const Product = mongoose.model('Product', productSchema);

// 3. Modeli dışa aktar ki başka dosyalarda kullanabilelim
module.exports = Product;