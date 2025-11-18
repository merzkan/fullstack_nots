/*
Ders 11: Rotaları Koruma (Protected Routes) ve Yetkilendirme Middleware'i
-------------------------------------------------------------------------------
Bugünkü amacımız, API'mizdeki bazı özel rotaları (örneğin, "profil sayfasını"
veya "yeni ürün ekleme" işlemini) sadece "giriş bileti" (JWT) olan kullanıcıların erişebileceği hale getirmek. 
Bu işleme Yetkilendirme (Authorization) denir.

Authentication vs. Authorization
    Authentication (Kimlik Doğrulama): "Sen kimsin?" sorusunun cevabıdır. /login rotasında yaptığımız işlem budur. 
    Kullanıcının kimliğini şifresiyle doğrularız.

    Authorization (Yetkilendirme): "Kim olduğunu biliyorum, peki bu işlemi yapmaya yetkin var mı?" sorusunun cevabıdır. 
    Bu, bizim şimdi yapacağımız işlemdir.

Bileklik Kontrolü: Yetkilendirme Middleware'i
Gece kulübü analojimize geri dönelim. Bilekliği (JWT) kapıda aldın. Şimdi VIP salona (/api/profile gibi özel bir rota) girmek istiyorsun.
VIP salonunun kapısında, sadece bilekliği olanları içeri alan özel bir güvenlik görevlisi durur.
İşte bu "güvenlik görevlisi", bizim yazacağımız Yetkilendirme Middleware'idir. Görevi çok basittir:
    1.Gelen isteğin içinde geçerli bir "bileklik" (JWT) var mı diye kontrol et.
    2.Eğer varsa, isteğin içeri geçmesine izin ver (next()).
    3.Eğer yoksa veya sahteyse, isteği kapıdan geri çevir ("Giriş yapmalısınız" hatası ver).

Adım 1: Yetkilendirme Middleware'ini Oluştur (authMiddleware.js)
    1.middleware klasörünün içine, authMiddleware.js adında yeni bir dosya oluştur.
    2.İçine aşağıdaki "güvenlik görevlisi" kodunu yapıştır:

Adım 2: Korunacak Yeni Bir Rota Oluştur
Şimdi, sadece giriş yapmış kullanıcıların kendi bilgilerini görebileceği /api/profile adında yeni bir rota oluşturalım.
    1.controllers klasörüne userController.js adında yeni bir dosya ekle.
    2.routes klasörüne userRoutes.js adında yeni bir dosya ekle.
    3.controllers/userController.js dosyasının içini doldur:
    4.routes/userRoutes.js dosyasının içini doldur:

Adım 3: app.js'i Güncelle
    Ana dosyamıza bu yeni kullanıcı rotasını da tanıtalım. app.js'i açıp ilgili satırları ekle

Adım 4: Postman ile Test Et! (En Önemli Adım)
    1.Sunucuyu yeniden başlat: node app.js
    2.Postman'i aç:
        1.Önce Bir Bilet Al: POST http://localhost:3000/api/auth/login isteği göndererek bir token al ve bu token'ı kopyala.
        2.VIP Salona Girmeyi Dene (Biletle):
            1.Yeni bir sekme aç. Metodu GET olarak ayarla.
            2.URL'e http://localhost:3000/api/users/profile yaz.
            3."Authorization" sekmesine git.
            4."Type" olarak "Bearer Token" seçeneğini seç.
            5.Sağdaki "Token" kutusuna, az önce kopyaladığın uzun token metnini yapıştır.
            6."Send"'e bas. Cevap olarak, giriş yaptığın kullanıcının id ve email'ini görmelisin.
        3.VIP Salona Girmeyi Dene (Biletsiz):
            1."Authorization" sekmesinde "Type"ı "No Auth" yap.
            2.Tekrar "Send"e bas. Bu sefer "Token bulunamadı, yetkilendirme reddedildi." hatasını (401 Unauthorized) görmelisin.











*/