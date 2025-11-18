/*
Ders 3: Yönlendirme (Routing) ve Postman ile Test
--------------------------------------------------------------------------------------------------
Bugünkü amacımız, Express kullanarak sunucumuza /hakkimda, /iletisim gibi farklı "yollar" (routes) eklemeyi öğrenmek
ve bu yolların doğru çalışıp çalışmadığını test etmek için bir backend geliştiricisinin en önemli aracı olan Postman ile tanışmak.

1. Yönlendirme (Routing) Nedir?
Bir web sitesini, içinde farklı odalar (Anasayfa, Hakkımızda, İletişim) olan bir ev gibi düşün. Routing, ziyaretçiyi,
gitmek istediği adres çubuğundaki URL'e göre doğru odaya yönlendiren koridorlar ve kapılar sistemidir.

Express'te her bir "yol" (route), iki ana parçadan oluşur:
    1.URL (Yol): Ziyaretçinin gitmek istediği adres (Örn: /hakkimda).
    2.İşleyici Fonksiyon (Handler Function): O yola gidildiğinde çalışacak olan kod. Bu fonksiyon, bir istek (request) alır ve bir cevap (response) gönderir.

Express Sözdizimi:
// app.get(URL, İŞLEYİCİ_FONKSİYON);

app.get('/hakkimda', (req, res) => {
  res.send('Burası Hakkımızda sayfasıdır.');
});

1.app.get: Tarayıcıdan gelen standart "bir şey ver" isteği olan GET isteklerini dinler.
2./hakkimda: Dinlenecek olan URL yoludur.
3.(req, res) => { ... }: O yola istek geldiğinde çalışacak olan fonksiyondur. req gelen istekle ilgili bilgileri,
res ise bizim göndereceğimiz cevabı temsil eder.
-----------------------------------------------------------------------------------------------------
2. JSON Göndermek: API'lerin Dili
Bazen tarayıcıya basit bir metin (res.send()) yerine, bir React uygulamasının veya mobil uygulamanın anlayabileceği, yapılandırılmış veri göndermek isteriz.
Bu verinin standart formatı JSON'dur. Express'te bu işlem çok kolaydır:
app.get('/api/kullanici', (req, res) => {
  const kullaniciVerisi = { isim: 'Ömer', yas: 25 };
  res.json(kullaniciVerisi); // Veriyi JSON formatında gönderir.
});
-----------------------------------------------------------------------------------------------------
3. Postman Nedir?
Tarayıcının adres çubuğuna bir URL yazdığımızda, aslında her zaman bir GET isteği göndeririz. 
Peki ya veri eklemek için kullanılan POST veya veri güncellemek için kullanılan PUT isteklerini nasıl test edeceğiz?
İşte Postman burada devreye girer. 
Postman, bir backend geliştiricisinin "İsviçre çakısı" gibidir.
Sunucumuza her türlü isteği (GET, POST, PUT, DELETE vb.) göndermemizi ve gelen cevabı detaylı bir şekilde görmemizi sağlayan 
bir masaüstü uygulamasıdır. Bu aracı kullanmak, backend geliştiriciliği için zorunludur.

Postman ile Test (İlk API Testin!):
    Postman uygulamasını aç.
    Ortadaki + butonuna basarak yeni bir sekme (request) aç.
    GET metodunun seçili olduğundan emin ol.
    URL giriş alanına http://localhost:3000/api/urunler yaz ve "Send" butonuna bas.
    Alt taraftaki "Response" (Cevap) panelinde, sunucudan gelen JSON verisini düzenli bir şekilde görmelisin.
*/