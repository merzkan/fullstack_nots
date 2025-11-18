/*
Ders 5: CRUD Operasyonları - Tam Bir API İnşası
------------------------------------------------------------------------------------
Bugünkü amacımız, Mongoose'un Şema (Schema) ve Model özelliklerini kullanarak veritabanımız için bir "veri kalıbı" oluşturmak
ve ardından bu kalıbı kullanarak veritabanına veri ekleyen (Create) ve okuyan (Read) ilk gerçek API yollarımızı (routes) yazmak.

1.Şema (Schema) - Verinin Anayasası:
    Nedir? Veritabanına kaydedeceğimiz verinin nasıl bir yapıda olması gerektiğini tanımlayan kurallar bütünüdür.

    Analoji: Bir kimlik kartı başvuru formu gibidir. 
    Formda "İsim", "Soyisim", "Doğum Yılı" gibi alanlar vardır ve hangilerinin zorunlu olduğu belirtilmiştir. 
    Şema da tam olarak budur: "Bir 'Ürün' verisinin mutlaka bir adı olmalı ve bu bir String (metin) olmalı.
    Bir de fiyatı olmalı ve bu bir Number (sayı) olmalı."

2.Model - Veritabanıyla Konuşan Aracımız:
    Nedir? Az önce tanımladığımız Şema'yı (kalıbı) alıp, onu veritabanı üzerinde gerçek işlemler 
    (bul, kaydet, sil vb.) yapmak için kullanabileceğimiz bir "araca" dönüştürür.

    Analoji: Şema, başvuru formunun kendisidir. Model ise, o formu alıp işleme koyan, verileri sisteme kaydeden memurdur.
    Biz tüm işlerimizi o memurla (Model) konuşarak hallederiz.
-------------------------------------------------------------------------------------------------------
Adım 1: Proje Yapısını Düzenle
İyi bir backend projesi, organize bir proje demektir.
Projemizin ana klasöründe (projem) models adında yeni bir klasör oluştur.
Veritabanı modellerimizi bu klasörün içinde tutacağız.

Adım 2: İlk Modelimizi Oluştur (Product.js)
Oluşturduğun models klasörünün içine, Product.js adında yeni bir dosya yarat ve 
içine kodu yaz. Bu, bizim "Ürün" modelimiz olacak.

Adım 3: server.js'i Güncelle ve Yeni Rotalar Ekle
Şimdi ana dosyamıza dönüp, bu modeli kullanarak veritabanıyla konuşacak
yeni yollar (routes) ekleyelim. server.js dosyanı son haliyle güncelle:

Adım 4: Postman ile Test Et!
1.Terminalde sunucuyu yeniden başlat: node server.js
2.Postman'i aç:
Yeni Ürün Ekleme (POST):
    1.Metodu POST olarak ayarla.
    2.URL'e http://localhost:3000/api/products yaz.
    3."Body" sekmesine git, "raw" seçeneğini seç ve format olarak "JSON"'ı seç.
    4.Kutuya şu JSON verisini yapıştır:
    {
    "name": "Akıllı Saat",
    "price": 5000
    }
    5."Send"'e bas. Cevap olarak, veritabanına kaydedilmiş, içinde _id ve isInStock olan ürünü görmelisin.

Tüm Ürünleri Getirme (GET):
    1.Yeni bir sekme aç. Metodu GET olarak ayarla.
    2.URL'e http://localhost:3000/api/products yaz.
    3."Send"'e bas. Cevap olarak, az önce eklediğin "Akıllı Saat"i içeren bir liste görmelisin.

--------------------------------------------------------------------------------------
Ders 5: CRUD Operasyonlarını Tamamlama (Update & Delete)
Bugünkü amacımız, veritabanımızdaki mevcut bir ürünü güncellemek 
ve istemediğimiz bir ürünü silmek için yeni API yolları (routes) oluşturmak.

1. Belirli Bir Ürünü Nasıl Hedefleriz? URL Parametreleri
Bir ürünü güncellemek veya silmek için, sunucuya "Hangi ürünü?" diye sormamız gerekir. 
Bunu yapmanın en yaygın yolu, ürünün benzersiz _id'sini URL'in sonuna eklemektir.
Örnek URL: /api/products/68ef88362e7c39d2d253ff72
Express'te, bu dinamik (değişken) ID'yi yakalamak için yol tanımında iki nokta üst üste (:) kullanırız.
// :id kısmı, Express'e "buraya ne gelirse gelsin onu 'id' olarak yakala" der.
app.put('/api/products/:id', (req, res) => {
  // Yakalanan id'ye `req.params` nesnesi üzerinden ulaşırız.
  const urunId = req.params.id; 
  res.send(`Şu ID'li ürünü güncelliyorsun: ${urunId}`);
});

2. Güncelleme (Update): findByIdAndUpdate()
    Ne Yapar? Mongoose'un bu metodu, bir dokümanı _id'sine göre bulur, yeni verilerle günceller ve tek adımda kaydeder. 
    CRUD operasyonlarında en çok kullanılan metotlardan biridir.
    Kullanımı: Model.findByIdAndUpdate(id, yeniVeri, { options })
    Model.findByIdAndUpdate(id, req.body, { options })
    İkinci Argüman: req.body
    Bulduğun dosyanın üzerine, sana req.body ile gönderdiğim yeni bilgileri yaz."

    Önemli Seçenek: { new: true } seçeneğini eklemek, metodun sana dokümanın güncellenmiş yeni halini geri döndürmesini sağlar.
    Eklemezsen, eski halini döndürür.

3. Silme (Delete): findByIdAndDelete()
    Ne Yapar? Bir dokümanı _id'sine göre bulur ve veritabanından tamamen siler.
    Kullanımı: Model.findByIdAndDelete(id)    

--------------------------------------------------------------------------------------
Şimdi server.js dosyamıza bu yeni UPDATE ve DELETE yollarını ekleyelim.

Adım 1: server.js Dosyasını Güncelle
server.js dosyanı aç ve aşağıdaki son haliyle güncelle. 
Yeni eklenen app.put ve app.delete rotalarına dikkat et.

Adım 2: Postman ile Test Et!
    1.Terminalde sunucuyu yeniden başlat: node server.js
    2.Postman'i aç:
        1.Önce Bir Ürünün ID'sini Al: GET http://localhost:3000/api/products isteği gönder. 
        Gelen listeden, üzerinde işlem yapmak istediğin bir ürünün _id değerini kopyala.

        2.Ürünü Güncelleme (PUT):
            Yeni bir sekme aç. Metodu PUT olarak ayarla.
            URL'e http://localhost:3000/api/products/KOPYALADIGIN_ID_YI_BURAYA_YAPISTIR yaz.
            "Body" -> "raw" -> "JSON" sekmelerine git.
            Kutuya sadece değiştirmek istediğin alanı yaz.
            {
            "price": 5500
            }
            "Send"'e bas. Cevap olarak, fiyatı güncellenmiş ürünü görmelisin.

        3.Ürünü Silme (DELETE):
            Yeni bir sekme aç. Metodu DELETE olarak ayarla.
            URL'e yine http://localhost:3000/api/products/AYNI_ID_YI_BURAYA_YAPISTIR yaz.
            "Send"'e bas. Cevap olarak, "Ürün başarıyla silindi" mesajını görmelisin.

        4.Doğrulama: GET http://localhost:3000/api/products isteğini tekrar gönder. Sildiğin ürünün artık listede olmadığını göreceksin.




====================================================================
Mongoose Metotları - Hızlı Referans Kılavuzu
====================================================================

Bu not, Mongoose'un en sık kullanılan metotlarını CRUD başlıkları
altında gruplayarak özetler.

--------------------------------------------------------------------
--- CREATE (Oluşturma) - Yeni Veri Ekleme ---
--------------------------------------------------------------------

new Model() + .save() 
// Ne Yapar?: Şemaya uygun yeni bir doküman örneği oluşturur ve veritabanına kaydeder.
// Ne Döndürür?: Kaydedilen dokümanın `_id` ve `__v` içeren son hali {}.
// Analoji: Yeni Bir Kayıt Formu Doldurup Arşive Eklemek.
// Kod Örneği:
//   const yeniUrun = new Product({ name: 'Kitap', price: 150 });
//   await yeniUrun.save();

 Model.create() 
// Ne Yapar?: `new Model()` ve `.save()` işlemlerini tek adımda yapan bir kısayoldur.
// Ne Döndürür?: Kaydedilen dokümanın son hali {}.
// Analoji: Hızlı Kayıt Fişi.
// Kod Örneği:
//   await Product.create({ name: 'Defter', price: 50 });

--------------------------------------------------------------------
 READ (Okuma) - Veri Çekme ---
--------------------------------------------------------------------

Model.find() 
// Ne Yapar?: Bir koşula uyan TÜM dokümanları bulur. Koşul boş ise ({}) hepsini getirir.
// Ne Döndürür?: Dizi [] (içi boş, tek elemanlı veya çok elemanlı olabilir).
// Analoji: Balık Ağı 🎣.
// Kod Örneği:
//   await Product.find({ price: { $lt: 1000 } }); // Fiyatı 1000'den az olanları bul.

Model.findOne() 
// Ne Yapar?: Bir koşula uyan İLK dokümanı bulur.
// Ne Döndürür?: Tek Nesne {} (veya bulamazsa `null`).
// Analoji: Oltayla Balık Tutmak.
// Kod Örneği:
//   await Product.findOne({ name: 'Laptop' });

Model.findById() 
// Ne Yapar?: Verilen `_id`'ye sahip olan tek bir dokümanı bulur.
// Ne Döndürür?: Tek Nesne {} (veya bulamazsa `null`).
// Analoji: Zıpkınla Balık Avlamak 🎯.
// Kod Örneği:
//   await Product.findById('68ef88362e7c39d2d253ff72');

--------------------------------------------------------------------
--- UPDATE (Güncelleme) - Veri Değiştirme ---
--------------------------------------------------------------------

Model.updateOne() 
// Ne Yapar?: Bir koşula uyan İLK dokümanı günceller.
// Ne Döndürür?: Güncelleme işlemiyle ilgili bir bilgi nesnesi { acknowledged: true, modifiedCount: 1, ... }.
// Analoji: Arşivdeki İlk Uygun Dosyayı Bulup Üzerine Not Düşmek.
// Kod Örneği:
//   await Product.updateOne({ name: 'Kitap' }, { price: 175 });

Model.findByIdAndUpdate() 
// Ne Yapar?: `_id` ile bir dokümanı bulur ve günceller. (ÇOK YAYGINDIR).
// Ne Döndürür?: Varsayılan olarak, dokümanın güncellenmeden önceki eski halini {} döndürür.
//             Yeni halini almak için `{ new: true }` seçeneği eklenir.
// Analoji: Arşiv Numarasıyla Dosyayı Bulup Güncellemek.
// Kod Örneği:
//   await Product.findByIdAndUpdate('id_numarasi', { price: 200 }, { new: true });

--------------------------------------------------------------------
--- DELETE (Silme) - Veri Kaldırma ---
--------------------------------------------------------------------

Model.deleteOne() 
// Ne Yapar?: Bir koşula uyan İLK dokümanı siler.
// Ne Döndürür?: Silme işlemiyle ilgili bir bilgi nesnesi { acknowledged: true, deletedCount: 1 }.
// Analoji: Arşivdeki İlk Uygun Dosyayı İmha Etmek.
// Kod Örneği:
//   await Product.deleteOne({ name: 'Defter' });

Model.findByIdAndDelete() 
// Ne Yapar?: `_id` ile bir dokümanı bulur ve siler. (ÇOK YAYGINDIR).
// Ne Döndürür?: Az önce silinen dokümanın kendisini {} döndürür.
// Analoji: Arşiv Numarasıyla Dosyayı Bulup İmha Etmek 🔥.
// Kod Örneği:
// await Product.findByIdAndDelete('id_numarasi');

*/