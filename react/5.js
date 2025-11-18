/* 
Bugünkü Görevin (Refactoring - Yeniden Yapılandırma)
--------------------------------------------------------------------------------
Adım 1: Yeni Klasör ve Dosyaları Oluştur
src klasörünün içine components adında yeni bir klasör oluştur. Bu klasörün içine de şu üç yeni dosyayı yarat:
    AddProductForm.jsx
    ProductList.jsx
    ProductCard.jsx

Adım 2: AddProductForm.jsx Bileşenini Oluştur
App.jsx dosyasındaki <form>...</form> bölümünü kes ve components/AddProductForm.jsx içine yapıştır. 
Bu formun çalışması için bazı bilgilere (handleSubmit, newName, setNewName vb.) ihtiyacı var. 
Bunları App'ten prop olarak alacağız.
AddProductForm.jsx'in son hali şöyle olmalı:

Adım 3: ProductCard.jsx Bileşenini Oluştur
App.jsx'teki .map() metodunun içindeki tek bir kartı temsil eden <div key={product._id} ...>...</div> bölümünü kes 
ve components/ProductCard.jsx içine yapıştır. Bu kartın çalışması için product bilgisine ve handleDelete fonksiyonuna ihtiyacı var.
 Bunları prop olarak alacak.
ProductCard.jsx'in son hali şöyle olmalı:

Adım 4: ProductList.jsx Bileşenini Oluştur
App.jsx'teki .map() işlemini yapan ana div'i (<div className="grid...">...</div>) kes ve components/ProductList.jsx içine yapıştır.
Bu liste, products dizisine ve handleDelete fonksiyonuna ihtiyaç duyacak.
ProductList.jsx'in son hali şöyle olmalı:

Adım 5: App.jsx'i Temizle ve Bileşenleri Kullan
Artık App.jsx dosyamız inanılmaz derecede temiz ve kısa olacak. 
Görevi sadece veriyi tutmak (state), fonksiyonları tanımlamak (fetch, handle, delete) 
ve diğer bileşenleri çağırıp onlara gerekli bilgileri (props) iletmektir.
App.jsx'in son hali şöyle olmalı:

-------------------------------------------------------------------------------------------------------------------------------------

Harika bir soru! Bu, React'in en temel ama en önemli kavramlarından birini anlamanı sağlayacak: Props (Özellikler) nasıl iletilir?

Cevap çok net: Değişken olarak atadığımız değer (yani {} içindeki veya doğrudan yazılan değer) gönderilir. Tırnak içindeki kısım ise o gönderilen değere çocuk bileşende verilecek olan isimdir.

Hadi bunu bir hediye paketi analojisiyle açıklayalım: 🎁

Analoji: Hediye Paketi Etiketleri
    ProductList.jsx (Ebeveyn): Hediyeleri hazırlayan ve paketleyen kişidir.
    ProductCard.jsx (Çocuk): Hediyeyi alan kişidir.
    propAdi={propDegeri}: Bu, hediye paketinin üzerine yapıştırılan bir etikettir.

Eşittir (=) işaretinin SOLU (propAdi): Çocuğun (ProductCard) gelen veriye veya fonksiyona hangi isimle sesleneceğini belirler.
Bu, paketin üzerindeki etikettir.

Eşittir (=) işaretinin SAĞI ({propDegeri}): Çocuğa gönderilen asıl değerdir. 
Bu, paketin içindeki hediyenin veya talimatın kendisidir. {} parantezleri, buraya bir JavaScript değişkeni
veya ifadesi yazdığımızı gösterir.

function ProductCard({ product, handleDelete }) satırında, süslü parantez {} içindeki isimler
eşittir işaretinin SOLUNDAKİ isimlerle birebir aynıdır.

-------------------------------------------------------------------------------------------------------------------------------------

Peki, Neredeyiz ve Ne Yaptık?

React Yol Haritamızın sonuna geldik! Başlangıçta belirlediğimiz hedeflerin hepsini tamamladık:

    ✅ React'in Temel Mantığı: Component, State (useState), Props.

    ✅ Dinamik Arayüzler: useEffect ile API'den veri çektik.

    ✅ API Entegrasyonu: axios ile kendi backend API'mize bağlandık (GET, POST, DELETE).

    ✅ Verileri Ekranda Gösterme: .map() ile ürün listesini dinamik olarak oluşturduk.

    ✅ Büyük Uygulamalar: Uygulamamızı mantıklı bileşenlere ayırdık (AddProductForm, ProductList, ProductCard).

    ✅ Full-Stack Düşünce: Frontend ve Backend'in nasıl konuştuğunu bizzat deneyimledik.





*/