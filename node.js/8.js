/*
Ders 10: Giriş (Login) Rotası ve JWT ile "Giriş Bileti"
-------------------------------------------------------------------------------------
jsonwebtoken (JWT) - Giriş Bileti
Bu, bir sonraki derste kullanacağımız ama şimdiden tanımamız gereken bir kütüphanedir. 
Kullanıcı şifresini doğru girdiğinde, ona "Evet, bu sensin, sana güveniyorum" diyen, dijital olarak imzalanmış bir "giriş bileti" (token) vermemizi sağlar.
Kullanıcı daha sonraki isteklerinde bu bileti göstererek kendini tekrar tekrar tanıtmak zorunda kalmaz.

Bugünkü amacımız, /api/auth/login adında yeni bir rota oluşturmak. 
Bu rota, kullanıcının gönderdiği email ve password'ü kontrol edecek.
Eğer bilgiler doğruysa, kullanıcıya "Evet, bu sensin, sana güveniyorum" diyen, dijital olarak imzalanmış bir "giriş bileti" (JWT) vereceğiz.

1. Giriş İşlemi Nasıl Çalışır?
    1.Kullanıcı, e-postasını ve şifresini ("sifrem123") gönderir.
    2.Biz, veritabanında bu e-postaya sahip kullanıcıyı buluruz.
    3.Eğer kullanıcı bulunursa, kullanıcının gönderdiği düz şifre ("sifrem123") ile veritabanında sakladığımız hash'lenmiş şifrenin ($2b$10$...) eşleşip eşleşmediğini kontrol ederiz.
    4.Bu karşılaştırma işini, bcrypt'in sihirli bcrypt.compare() metodu yapar. Bu metot, iki "kıyma"yı karşılaştırmak yerine, düz metinle hash'i karşılaştırır ve bize true veya false döndürür.

2. JWT (JSON Web Token) Nedir? 
    Bir kullanıcı her istek yaptığında (örneğin profil bilgilerini istediğinde) ondan tekrar tekrar şifresini istemek çok saçma olur. 
    Bunun yerine, başarıyla giriş yaptığında ona özel bir "giriş bileti" veririz.

    Analoji: Bir gece kulübüne girerken kapıda kimliğinizi kontrol ederler. 
    İçeri girdikten sonra, kolunuza özel bir bileklik takarlar. 
    Artık dışarı çıkıp tekrar içeri girmek istediğinizde, kimliğinizi tekrar göstermenize gerek kalmaz; 
    sadece o bilekliği göstermeniz yeterlidir. Güvenlik görevlisi bilekliğe bakar ve "Tamam, sen bizdensin, geçebilirsin" der.

    JWT tam olarak bu bilekliktir. İçinde genellikle kullanıcının id'si gibi temel bilgiler bulunur 
    ve gizli bir anahtar (SECRET_KEY) ile dijital olarak imzalanmıştır.
    Bu imza sayesinde, bilekliğin sahte olup olmadığını anında anlayabiliriz.

Adım 1: .env Dosyasını Güncelle
JWT'lerimizi imzalamak için gizli bir anahtara ihtiyacımız var. Bu anahtarı asla kodun içine yazmayız.

1. .env dosyanı aç ve en altına şu yeni satırı ekle:
    JWT_SECRET=bu-cok-gizli-bir-anahtar-kimse-bilmemeli-12345

Adım 2: Giriş Mantığını authController.js'e Ekle
    Şimdi "Şefimize" yeni bir tarif (loginUser) ekleyelim.
    controllers/authController.js dosyanı aç ve registerUser fonksiyonunun altına yeni fonksiyonu ekle.
    Ayrıca jsonwebtoken'i de içe aktarmamız gerekiyor.

Adım 3: Giriş Rotasını authRoutes.js'e Ekle
    Şimdi de "Garsonumuza" yeni bir sipariş almayı öğretelim. routes/authRoutes.js dosyanı aç ve loginUser'ı da içe aktarıp yeni rotayı ekle.

Adım 4: Postman ile Test Et!
    Terminalde sunucuyu yeniden başlat: node app.js
    Postman'i aç:
        1.Yeni bir sekme aç. Metodu POST olarak ayarla.
        2.URL'e http://localhost:3000/api/auth/login yaz.
        3."Body" -> "raw" -> "JSON" sekmelerine git.
        4.Kutuya, daha önce kaydettiğin kullanıcının bilgilerini yaz:
        {
            "email": "test@mail.com",
            "password": "sifrem123"
        }





*/