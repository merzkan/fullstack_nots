/*
Ders 1: Node.js Nedir ve İlk Sunucumuz Nasıl Çalışır
---------------------------------------------------------------------------------------------------------------------------------------
1. Node.js Nedir?
Çok basitçe: Node.js, JavaScript'i tarayıcının dışına çıkarıp, bilgisayarının kendisinde (sunucuda) çalıştırmanı sağlayan bir ortamdır.
    Tarayıcıdaki JavaScript: Sadece web sayfalarını manipüle edebilir (document, window vb.). Bilgisayarındaki dosyalara erişemez.
    Node.js'teki JavaScript: Bilgisayarındaki dosyalara erişebilir (fs modülü), internetten gelen istekleri dinleyebilir (http modülü)
    ve veritabanlarıyla konuşabilir. Kısacası, bir sunucunun yapması gereken her şeyi yapabilir.

2. Node.js'in Süper Gücü: "Asenkron" ve "Non-Blocking"
Bu, Node.js'in neden bu kadar popüler ve hızlı olduğunun sırrıdır.
    Analoji: Bir restoranda tek bir garson olduğunu düşün (JavaScript tek iş parçacıklıdır).
        Blocking (Diğer Diller): Garson, bir masanın siparişini alır, mutfağa gider ve yemek pişene kadar mutfakta bekler.
        O sırada diğer masalarla ilgilenemez.

        Non-Blocking (Node.js): Garson, bir masanın siparişini alır, mutfağa iletir ve beklemeden hemen diğer masaya gider. 
        İlk sipariş hazır olduğunda, aşçı zili çalar ve garson yemeği alıp masaya götürür.
        Node.js, veritabanından veri beklerken veya bir dosyayı okurken "bloke olmaz", yani beklemez. 
        Bu sayede aynı anda binlerce isteğe çok verimli bir şekilde hizmet edebilir.
        Senin öğrendiğin async/await tam olarak bu mantıkla çalışır.
---------------------------------------------------------------------------------------------------------------------------------------

Sıra Sende: İlk Sunucunu Yazma

Şimdi, hiçbir kütüphane kullanmadan, saf Node.js ile "Merhaba Dünya" diyen ilk web sunucumuzu yazalım.

Adım 1: Proje Klasörünü Oluştur
Masaüstünde veya istediğin bir yerde ilk-sunucum adında bir klasör oluştur.

Adım 2: server.js Dosyasını Oluştur
Bu klasörün içine server.js adında bir dosya yarat.

Adım 3: Kodu Yaz
Aşağıdaki kodu kopyalayıp server.js dosyanın içine yapıştır:

Adım 4: Sunucuyu Çalıştır!
    1.Terminali aç ve cd komutuyla ilk-sunucum klasörünün içine git.
    2.komutu çalıştır:node server.js
    3.Terminalde "Sunucu http://localhost:3000 adresinde çalışmaya başladı..." yazısını görmelisin.

*/
