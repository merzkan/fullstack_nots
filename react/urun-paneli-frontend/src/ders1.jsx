// src/App.jsx

import { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  // Mevcut ürünleri ve form inputlarını saklamak için state'ler
  const [products, setProducts] = useState([]);
  const [newName, setNewName] = useState('');
  const [newPrice, setNewPrice] = useState('');

  // Sayfa ilk yüklendiğinde ürünleri çekmek için useEffect
  useEffect(() => {
    fetchProducts(); // Aşağıda tanımlanan fonksiyonu çağır
  }, []);

  // Backend'den tüm ürünleri çeken asenkron fonksiyon
  const fetchProducts = async () => {
    try {
      const response = await axios.get('http://localhost:3000/api/products');
      setProducts(response.data); // Gelen ürünleri state'e kaydet
    } catch (error) {
      console.error("Veri çekerken bir hata oluştu:", error);
    }
  };

  // Yeni ürün ekleme formu gönderildiğinde çalışacak fonksiyon
  const handleSubmit = async (event) => {
    event.preventDefault(); // Sayfanın yeniden yüklenmesini engelle
    if (!newName || !newPrice) {
      alert("Lütfen ürün adı ve fiyatını girin.");
      return;
    }

    // Gönderilecek yeni ürün verisi
    const newProductData = { 
      name: newName, 
      price: Number(newPrice) 
    };

    try {
      // Backend'e POST isteği gönder
      const response = await axios.post('http://localhost:3000/api/products', newProductData);
      
      // Başarılı olursa:
      // 1. Yeni eklenen ürünü frontend'deki listeye de ekle (spread syntax ile)
      setProducts([...products, response.data]); 
      
      // 2. Form inputlarını temizle
      setNewName(''); 
      setNewPrice('');
      
      alert(`Ürün başarıyla eklendi: ${response.data.name}`);

    } catch (error) {
      console.error("Ürün eklenirken bir hata oluştu:", error.response?.data?.message || error.message);
      alert("Ürün eklenirken bir hata oluştu.");
    }
  };

  // --- YENİ EKLENEN FONKSİYON: Ürün Silme ---
  const handleDelete = async (productId) => {
    // Kullanıcıya silme işlemi için onay sorusu göster
    if (!window.confirm("Bu ürünü silmek istediğinizden emin misiniz?")) {
      return; // Kullanıcı "Hayır" derse işlemi iptal et
    }

    try {
      // Backend'e DELETE isteği gönder (URL sonuna silinecek ürünün ID'sini ekleyerek)
      await axios.delete(`http://localhost:3000/api/products/${productId}`);

      // Başarılı olursa:
      // 1. Silinen ürünü frontend'deki listeden filtreleyerek kaldır (.filter metodu)
      //    product._id'si, silinen productId'ye eşit olmayanları tut, diğerlerini at.
      setProducts(products.filter(product => product._id !== productId));
      
      alert("Ürün başarıyla silindi.");

    } catch (error) {
      console.error("Ürün silinirken bir hata oluştu:", error);
      alert("Ürün silinirken bir hata oluştu.");
    }
  };

  // --- JSX (Arayüz Kodu) ---
  return (
    <div className="container mx-auto p-8">
      <h1 className="text-4xl font-bold text-slate-800 text-center mb-12">Ürün Yönetim Paneli</h1>

      {/* Ürün Ekleme Formu */}
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md mb-12 flex flex-col md:flex-row gap-4 items-end">
        {/* Ürün Adı Input */}
        <div className="flex-grow">
          <label htmlFor="name" className="block mb-1 font-semibold text-slate-700">Ürün Adı</label>
          <input 
            type="text" 
            id="name" 
            value={newName} 
            onChange={(e) => setNewName(e.target.value)} 
            className="w-full p-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400" 
            required // HTML5 doğrulama: Bu alanın boş olmamasını sağlar
          />
        </div>
        {/* Fiyat Input */}
        <div className="flex-grow">
          <label htmlFor="price" className="block mb-1 font-semibold text-slate-700">Fiyat</label>
          <input 
            type="number" 
            id="price" 
            value={newPrice} 
            onChange={(e) => setNewPrice(e.target.value)}
            className="w-full p-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400" 
            required // HTML5 doğrulama
            min="0" // Fiyatın negatif olmasını engeller
          />
        </div>
        {/* Ekle Butonu */}
        <button 
          type="submit" 
          className="bg-blue-500 text-white font-bold py-2 px-6 rounded-md hover:bg-blue-600 transition-colors"
        >
          Ekle
        </button>
      </form>

      {/* Ürünleri Listeleme Alanı */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* products dizisindeki her bir product için bir kart oluştur */}
        {products.map((product) => (
          <div key={product._id} className="bg-white rounded-lg shadow-md p-6 flex flex-col"> 
            {/* Ürün Bilgileri Alanı */}
            <div className="flex-grow mb-4"> 
              <h2 className="text-2xl font-bold text-slate-700 mb-2">{product.name}</h2>
              <p className="text-xl text-slate-500">{product.price} TL</p>
            </div>
            {/* Sil Butonu */}
            <button 
              onClick={() => handleDelete(product._id)} // Tıklandığında handleDelete fonksiyonunu bu ürünün ID'si ile çağır
              className="bg-red-500 text-white font-semibold py-2 px-4 rounded-md hover:bg-red-600 transition-colors self-end mt-auto" // mt-auto: Mümkünse en alta itsin
            >
              Sil
            </button>
          </div>
        ))}
      </div>
      
    </div>
  );
}

export default App;