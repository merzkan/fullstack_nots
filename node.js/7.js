/*
Ders 8: Kimlik Doğrulama (Authentication)-Kullanıcı Modeli ve Güvenli Şifreleme
--------------------------------------------------------------------------------
Bugünkü amacımız, kullanıcı bilgilerini saklamak için yeni bir User modeli oluşturmak ve en önemlisi, şifreleri veritabanına asla
ama asla okunabilir halde kaydetmememizi sağlayan bcrypt kütüphanesini tanımak.

1.User Modeli
Bu, tıpkı Product modelimiz gibi, veritabanındaki "kullanıcılar" koleksiyonunun yapısını tanımlayacak.
İçinde en azından email (veya username) ve password gibi alanlar olacak.

2.Şifreleri Neden Asla Olduğu Gibi Kaydetmemeliyiz?
Eğer bir kullanıcının şifresini ("123456") veritabanına olduğu gibi kaydedersen ve bir gün veritabanın çalınırsa, 
tüm kullanıcılarının şifreleri de çalınmış olur. Bu, bir şirketin yapabileceği en büyük güvenlik ihlalidir.

3. Çözüm: bcrypt ile Şifreleri "Hash"lemek
bcrypt, şifreleri tek yönlü bir şekilde şifreleyen (hash'leyen) bir kütüphanedir.

    Analoji: Kıyma Makinesi 🥩
        bcrypt.hash(): Bu, kıyma makinesinin kendisidir. Ona bir parça biftek ("123456" şifresi) atarsın, o da sana kıyma ($2b$10$K... gibi uzun ve anlamsız bir metin) verir.
        Tek Yönlü: En önemli özelliği budur. Elindeki kıymadan, orijinal bifteği asla geri elde edemezsin.
        Biz Ne Yaparız? Kullanıcı kayıt olduğunda, şifresini bu makineden geçiririz ve veritabanına sadece o kıymayı (hash'i) kaydederiz.
        Giriş Yaparken Ne Olur? Kullanıcı giriş yapmaya çalıştığında, girdiği şifreyi ("123456") tekrar aynı makineden geçiririz.
        Ortaya çıkan yeni kıyma ile veritabanındaki eski kıymanın aynı olup olmadığını karşılaştırırız. Eğer aynıysa, şifre doğrudur.


Adım 1: Gerekli Kütüphaneleri Kur
Terminalde, projenin ana klasöründeyken (profesyonel-api) şu iki yeni kütüphaneyi kur:

Adım 2: User.js Modelini Oluştur
models klasörünün içine, User.js adında yeni bir dosya yarat ve içine kodu yaz.
Bu, bizim "Kullanıcı" kalıbımız olacak.

-----------------------------------------------------------------------------------------------------------------------------------------------

Ders 9: Kayıt (Register) Rotası ve Şifre Hash'leme
Bugünkü amacımız, bir kullanıcının email ve password bilgilerini göndererek sisteme kaydolmasını sağlayan /api/auth/register adında yeni bir rota oluşturmak.
Bu süreçte, kullanıcının şifresini bcrypt ile "kıyma" haline getirip veritabanına güvenli bir şekilde nasıl kaydedeceğimizi öğreneceğiz

Adım 1: Yeni Controller ve Rota Dosyalarını Oluştur

Profesyonel yapımızı koruyalım.

    1.controllers klasörünün içine, authController.js adında yeni bir dosya oluştur.
    2.routes klasörünün içine, authRoutes.js adında yeni bir dosya oluştur

Adım 2: Kayıt Mantığını authController.js'e Yaz
Bu, bizim yeni "Şefimiz" olacak ve sadece kullanıcı kaydı, girişi gibi işlerle ilgilenecek.
controllers/authController.js dosyasının içini kodla doldur:

Adım 3: Kayıt Rotasını authRoutes.js'e Yaz
Bu da bizim yeni "Garsonumuz" olacak. routes/authRoutes.js dosyasının içini kodla doldur:

Adım 4: Ana Dosyayı (app.js) Güncelle
Şimdi ana "Müdürümüz" olan app.js'e, bu yeni bölümü ve garsonu tanıtmalıyız.
    1.app.js dosyasını aç.
    2.productRoutes'u içe aktardığın satırın altına, yeni authRoutes'u da ekle.
    3.app.use('/api/products', ...) satırının altına, yeni rotamızı da ekle.

Adım 5: Postman ile Test Et!
Artık API'mizin yeni bir kapısı var. Hadi test edelim.

    1.Terminalde sunucuyu yeniden başlat: node app.js

    2.Postman'i aç:
        Yeni bir sekme aç. Metodu POST olarak ayarla.
        URL'e http://localhost:3000/api/auth/register yaz.
        "Body" -> "raw" -> "JSON" sekmelerine git.
        Kutuya, kaydetmek istediğin yeni bir kullanıcı bilgisi yaz:
        "Send"e bas
---------------------------------------------------------------------------------------------------------



*/