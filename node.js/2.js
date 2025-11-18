/*
Ders 2: Express.js ile Tanışma
---------------------------------------------------------------------------------------------------------------------------------------
Bugünkü amacımız, Node.js ile web sunucusu ve API yazmayı inanılmaz derecede kolaylaştıran en popüler framework olan Express.js ile tanışmak.
Ders 1'de yaptığımız "Merhaba Dünya" sunucusunu Express ile yeniden yazacağız ve aradaki devasa farkı göreceğiz.

Express.js Nedir?
Express.js, Node.js için yazılmış, minimalist ve esnek bir web uygulama framework'üdür (çerçevesidir).

Analoji: Eğer Node.js'in http modülü, bir araba yapmak için gereken tüm tekil parçalar (motor, tekerlek, şasi, vidalar) ise, 
Express.js, sana motoru takılmış, tekerlekleri hizalanmış, temel şasisi hazır bir araba iskeleti verir. 
Senin görevin sadece kaportayı, koltukları ve direksiyonu eklemektir. Yani işin %80'ini senin için halleder.


Neden Express Kullanmalıyız?
    1.Daha Az Kod: Çok daha az ve daha okunaklı kodla aynı işi yaparız.
    2.Yönlendirme (Routing): /users, /products gibi farklı URL'lere gelen istekleri yönetmek çok kolaylaşır.
    3.Ara Katman (Middleware): Gelen her isteğe otomatik olarak uygulanacak adımlar (kullanıcı girişi kontrolü gibi) eklemeyi basitleştirir. (Bu ileri bir konu ama Express'in gücü buradan gelir).

Sıra Sende: İlk Express Sunucunu Yazma

Adım 1: Yeni Proje Klasörünü Oluştur
Masaüstünde veya istediğin bir yerde express-sunucum adında yeni bir klasör oluştur.

Adım 2: Projeyi Başlat ve Express'i Kur
    Terminali aç ve cd komutuyla express-sunucum klasörünün içine git.
    Bu klasörü bir Node.js projesi olarak başlatmak için şu komutu çalıştır:npm init -y
    Bu komut, projenin "kimlik kartı" olan package.json dosyasını oluşturur.
    Şimdi Express'i projemize ekleyelim:npm install express

Adım 3: server.js Dosyasını Oluştur
    express-sunucum klasörünün içine server.js adında bir dosya yarat

Adım 4: Express Kodunu Yaz
    kodu server.js dosyanın içine yaz.
    Ders 1'deki kodla ne kadar farklı ve kısa olduğuna dikkat et!

Adım 5: Sunucuyu Çalıştır ve Sonucu Gör
    Terminalde, express-sunucum klasörünün içindeyken komutu çalıştır:node server.js
    Web tarayıcını aç ve adres çubuğuna http://localhost:3000 yazıp Enter'a bas.

*/