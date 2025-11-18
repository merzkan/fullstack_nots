// src/App.jsx

import { useState, useEffect } from 'react';
import axios from 'axios';
// Yeni bileşenlerimizi içe aktarıyoruz
import AddProductForm from './components/AddProductForm';
import ProductList from './components/ProductList';

function App() {
  const [products, setProducts] = useState([]);
  const [newName, setNewName] = useState('');
  const [newPrice, setNewPrice] = useState('');
  const [isEditing, setIsEditing] = useState(false); // Düzenleme modunda mıyız? Başlangıçta hayır (false).
  const [currentProduct, setCurrentProduct] = useState(null); // Hangi ürünü düzenliyoruz? Başlangıçta hiçbiri (null).

  // Veri çekme fonksiyonu (useEffect içinde çağrılır)
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await axios.get('http://localhost:3000/api/products');
      setProducts(response.data);
    } catch (error) { console.error("Veri çekerken hata:", error); }
  };

  // Yeni ürün ekleme fonksiyonu (Forma prop olarak gönderilecek)
  const handleSubmit = async (event) => {
    event.preventDefault(); 
    if (!newName || !newPrice) return alert("Lütfen ürün adı ve fiyatını girin.");

    // --- YENİ MANTIK BURADA BAŞLIYOR ---
    if (isEditing) {
      // --- GÜNCELLEME İŞLEMİ ---
      // 1. Gönderilecek güncel veriyi hazırla
      const updatedProductData = { 
        name: newName, 
        price: Number(newPrice) 
      };
      try {
        // 2. Backend'e PUT isteği gönder (URL sonuna güncellenecek ürünün ID'sini ekle)
        //    currentProduct state'inde düzenlediğimiz ürünün bilgileri vardı, onun ID'sini kullanıyoruz.
        const response = await axios.put(`http://localhost:3000/api/products/${currentProduct._id}`, updatedProductData);
        
        // 3. Başarılı olursa, Frontend listesini güncelle (.map ile):
        //    Her ürüne (p) bak. Eğer ID'si güncellenen ürünle (currentProduct._id) aynıysa, 
        //    backend'den gelen güncel ürünü (response.data) kullan, değilse eski ürünü (p) olduğu gibi bırak. 
        //    Sonuçta güncellenmiş yeni bir dizi oluşur.
        setProducts(products.map(p => p._id === currentProduct._id ? response.data : p));
        
        alert(`Ürün başarıyla güncellendi: ${response.data.name}`);
        
        // 4. Düzenleme modunu kapat ve formu temizle
        setIsEditing(false);
        setCurrentProduct(null);
        setNewName('');
        setNewPrice('');

      } catch (error) {
        console.error("Ürün güncellenirken bir hata oluştu:", error.response?.data?.message || error.message);
        alert("Ürün güncellenirken bir hata oluştu.");
      }

    } else {
      // --- YENİ ÜRÜN EKLEME İŞLEMİ (Eskisiyle aynı) ---
      const newProductData = { 
        name: newName, 
        price: Number(newPrice) 
      };
      try {
        const response = await axios.post('http://localhost:3000/api/products', newProductData);
        setProducts([...products, response.data]); 
        setNewName(''); 
        setNewPrice('');
        // alert(`Ürün başarıyla eklendi: ${response.data.name}`); // İsteğe bağlı
      } catch (error) {
        console.error("Ürün eklerken bir hata oluştu:", error.response?.data?.message || error.message);
        alert("Ürün eklerken bir hata oluştu.");
      }
    }
  };

  // Ürün silme fonksiyonu (Listeye prop olarak gönderilecek)
  const handleDelete = async (productId) => {
    if (!window.confirm("Emin misiniz?")) return;
    try {
      await axios.delete(`http://localhost:3000/api/products/${productId}`);
      setProducts(products.filter(product => product._id !== productId));
    } catch (error) { console.error("Ürün silerken hata:", error); }
  };
  // Bir ürünün "Düzenle" butonuna tıklandığında çalışacak fonksiyon
  const handleEditClick = (productToEdit) => {
    console.log("Düzenlenecek Ürün:", productToEdit); // Konsolda görelim
    setIsEditing(true);         // Düzenleme modunu aktifleştir
    setCurrentProduct(productToEdit); // Hangi ürünün düzenleneceğini state'e kaydet
    // Formu, düzenlenecek ürünün mevcut bilgileriyle doldur
    setNewName(productToEdit.name);
    setNewPrice(productToEdit.price);
  };
  const handleCancelEdit = () => {
    setIsEditing(false);      // Düzenleme modunu kapat
    setCurrentProduct(null);  // Seçili ürünü temizle
    setNewName('');           // Formu temizle
    setNewPrice('');
  };

  // --- JSX ARTIK ÇOK DAHA TEMİZ! ---
  return (
    <div className="container mx-auto p-8">
      <h1 className="text-4xl font-bold text-slate-800 text-center mb-12">Ürün Yönetim Paneli</h1>

      {/* Form Bileşenini Çağırıyoruz ve gerekli props'ları gönderiyoruz */}
      <AddProductForm 
        handleSubmit={handleSubmit}
        newName={newName}
        setNewName={setNewName}
        newPrice={newPrice}
        setNewPrice={setNewPrice}
        isEditing={isEditing}
        handleCancelEdit={handleCancelEdit}
      />

      {/* Liste Bileşenini Çağırıyoruz ve gerekli props'ları gönderiyoruz */}
      <ProductList 
        products={products} 
        handleDelete={handleDelete} 
        handleEditClick={handleEditClick}
      />
      
    </div>
  );
}

export default App;