/*
Node.js Yolculuğu - Ders 6: Middleware ve Güvenlik Temelleri (.env)
------------------------------------------------------------------------------
Bugünkü amacımız, Express'in en güçlü özelliklerinden biri olan ara katman (middleware) mantığını anlamak 
ve projemizdeki hassas bilgileri .env dosyalarıyla güvende tutmayı öğrenmek.

Adım 1: dotenv Kütüphanesini Kur
Terminalde, projem klasörünün içindeyken dotenv paketini kur:npm install dotenv

Adım 2: .gitignore Dosyasını Oluştur
Bu dosya, Git'e hangi dosyaları yüklememesi gerektiğini söyler. Bu çok önemlidir!
    Projenin ana klasöründe (projem) .gitignore adında yeni bir dosya oluştur.
    İçine şu iki satırı yaz:
        node_modules
        .env
Bu, hem devasa node_modules klasörünün hem de sırlarımızı içeren .env dosyasının asla GitHub'a gitmeyeceğini garanti eder.

Adım 3: .env Dosyasını Oluştur
    Projenin ana klasöründe .env adında yeni bir dosya oluştur.
    İçine, server.js'deki hassas bilgileri taşıyalım:
        PORT=3000
        DB_URI='SENIN_BAGLANTI_METNINI_BURAYA_YAPISTIR'

Adım 4: server.js'i Güncelle
    Şimdi ana dosyamızı, bu yeni .env dosyasını kullanacak
    ve bir de basit bir "logger" (kayıt tutucu) middleware'i ekleyecek şekilde güncelleyelim.
    Aşağıdaki kod, projenin son halidir. Değişiklikleri (require('dotenv'), process.env, yeni app.use fonksiyonu) dikkatlice incele ve kendi kodunu bu hale getir.

Adım 5: Sunucuyu Çalıştır ve Test Et
    Terminalde sunucuyu yeniden başlat: node server.js
    Postman'i aç ve GET http://localhost:3000/api/products gibi herhangi bir istek gönder.
    İsteği gönderdikten sonra terminal ekranına bak. Orada, bizim middleware'imizin yazdığı, 
    tarih ve saati de içeren [15.10.2025 17:42:00] GET isteği geldi: /api/products gibi bir mesaj görmelisin.






*/