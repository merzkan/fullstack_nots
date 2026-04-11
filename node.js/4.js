/*
Ders 4: Veritabanı Bağlantısı (MongoDB ve Mongoose)
--------------------------------------------------------------------------------------------------
Bugünkü amacımız, Express sunucumuzu popüler bir NoSQL veritabanı olan MongoDB'ye bağlamak.
Bu bağlantıyı kurarken ve verilerimizi yönetirken hayatımızı inanılmaz kolaylaştıracak olan Mongoose kütüphanesiyle tanışacağız.

1. MongoDB Nedir?
MongoDB, verileri SQL gibi satır ve sütunlardan oluşan tablolarda değil, 
JavaScript nesnelerine çok benzeyen JSON benzeri dokümanlar halinde saklayan bir NoSQL veritabanıdır.
Bu yapısı sayesinde JavaScript ile inanılmaz uyumlu çalışır.

2. Mongoose Nedir?
Node.js'in MongoDB ile doğrudan konuşması biraz karmaşık olabilir.
Mongoose, bu iletişimi basitleştiren bir "tercüman" veya "aracı kütüphane" gibidir. Bize iki temel araç sunar:
Şema (Schema): Verilerimizin nasıl bir yapıda olacağını tanımlayan bir kalıptır. 
Örneğin, "Bir ürünün mutlaka bir adı (String) ve bir fiyatı (Number) olmalıdır" gibi kuralları burada belirleriz.
Model: Bu şemayı kullanarak, veritabanı üzerinde gerçek işlemleri (kaydetme, bulma, silme vb.) yapmamızı sağlayan bir arayüzdür.

3. MongoDB Atlas: Bulut Veritabanı
Bilgisayarımıza MongoDB kurmakla uğraşmak yerine, MongoDB'nin sunduğu ücretsiz bulut hizmeti olan MongoDB Atlas'ı kullanacağız. 
Bu, bize internet üzerinden erişebileceğimiz, her zaman açık olan bir veritabanı sağlar.
---------------------------------------------------------------------------------------------------------
Adım 1: MongoDB Atlas Hesabı Oluştur ve Veritabanı Al
Bu, en önemli adımdır.
    1.MongoDB Atlas adresine giderek ücretsiz bir hesap oluştur. (Google hesabınla hızlıca kayıt olabilirsin).
    2.Giriş yaptıktan sonra, "Create a Database" (Veritabanı Oluştur) butonuna tıkla.
    3."Shared" (Paylaşılan) planını seç, bu ücretsizdir.
    4.Bulut sağlayıcısı ve bölge ayarlarını değiştirmene gerek yok, sadece "Create Cluster" butonuna bas. (Cluster'ın oluşması 3-5 dakika sürebilir).
    5.Cluster oluşunca, sol menüden "Database Access"'e git.
        "Add New Database User"'a tıkla. Bir kullaniciadi ve sifre belirle. Bu şifreyi bir yere not al, birazdan lazım olacak.
    6.Sol menüden "Network Access"'e git.
        "Add IP Address"'e tıkla.
        "ALLOW ACCESS FROM ANYWHERE" (Her Yerden Erişime İzin Ver) seçeneğine tıkla ve onayla. Bu, bilgisayarının veritabanına bağlanabilmesini sağlar.
    7.Son olarak, sol menüden "Database"'e geri dön ve "Connect" (Bağlan) butonuna tıkla.
        "Drivers" seçeneğini seç.
        Açılan ekranda, sana özel olarak oluşturulmuş bağlantı metnini (connection string) kopyala. 
        Şöyle bir şeye benzeyecektir: mongodb+srv://kullaniciadi:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority

mongodb+srv://<db_username>:<db_password>@gemini.asdsadas.mongodb.net/?retryWrites=true&w=majority&appName=gemini

Adım 2: Projeyi Güncelle ve Mongoose'u Kur
1.Terminalde, express-sunucum klasörünün içindeyken Mongoose'u projeye ekle:npm install mongoose

Adım 3: Veritabanı Bağlantısını Yap
server.js dosyanı aç ve en üstlere, veritabanı bağlantısını yapacak kodları ekle.

Adım 4: Sunucuyu Çalıştır ve Bağlantıyı Test Et
    Terminalde sunucuyu yeniden başlat: node server.js
    Eğer her şeyi doğru yaptıysan, terminalde "Veritabanına başarıyla bağlandı!" mesajını görmelisin.


------------------------------------------------------MongodbAtlas-------------------------------------------------------------------

Veritabanını bir araba motoru gibi düşünürsen, ekranındaki bu seçeneklerin her biri o motoru incelemek, tamir etmek veya kullanmak için tasarlanmış farklı bir alettir.
Hadi bu alet çantasındaki her bir aletin ne işe yaradığını tek tek, basitçe anlatalım:

1. Drivers (Sürücüler) - Robot Kollar
    Bu Nedir? "Driver", senin kodunun (Node.js, Python, Java vb.) veritabanı ile konuşmasını sağlayan bir tercüman veya aracı programdır.

    Analoji: Fabrikadaki robot kollar gibidir. Senin yazdığın komutları (Kullanici.find()) alıp,
    motorun (veritabanının) anlayacağı dile çevirir ve işlemleri otomatik olarak yapar. Bu, doğrudan ve programatik bir bağlantıdır.

    Ne Zaman Kullanılır? Bizim şu an yaptığımız gibi, bir web sunucusu veya herhangi bir uygulama yazarken,
    yani kodun içinden veritabanına bağlanmak istediğinde kullanılır. Bu yüzden biz bu seçeneği seçtik.


2.Compass - Diagnostik Bilgisayar
    Bu Nedir? MongoDB için geliştirilmiş, görsel arayüze sahip bir masaüstü uygulamasıdır.

    Analoji: Bir tamircinin, arabanın motoruna bağladığı ve motorun tüm verilerini, parçalarını, 
    hatalarını grafiksel ekranlarda gösteren diagnosik bilgisayarı gibidir. Tıklayarak her şeyi görebilir, değiştirebilirsin.

    Ne Zaman Kullanılır? Veritabanındaki verileri elle görmek, Excel tablosuna bakar gibi incelemek, hızlıca bir veriyi elle değiştirmek
    veya bir hata olup olmadığını görsel olarak kontrol etmek istediğinde kullanılır.
    Kodunun veritabanına doğru veriyi kaydedip kaydetmediğini kontrol etmek için harika bir araçtır.

3.Shell (mongo shell) - Ustanın Anahtar Takımı

    Bu Nedir? Veritabanıyla komut satırı (terminal) üzerinden konuşmanı sağlayan bir araçtır.

    Analoji: Usta bir tamircinin, bilgisayar ekranları yerine, doğrudan motorun üzerinde anahtarlarıyla,
    komutlarla (db.users.find({ name: "Ömer" }) gibi) çalışmasıdır. Görsel değildir ama çok hızlı ve güçlüdür.

    Ne Zaman Kullanılır? Hızlı sorgular yapmak, veritabanı üzerinde toplu işlemler (scripting) yapmak veya 
    bir sunucuya uzaktan bağlandığında hızlıca veritabanını kontrol etmek için profesyonellerin sıkça kullandığı bir yöntemdir.

4.MongoDB for VS Code - Alet Çantandaki Mini Ekran
    Bu Nedir? Kod yazdığın Visual Studio Code editörünün içine kurulan bir eklentidir. 
    Compass'ın ve Shell'in bazı temel özelliklerini doğrudan kod editörüne getirir.

    Analoji: Anahtar takımının sapında bulunan küçük bir dijital ekran gibidir. 
    Başka bir alete ihtiyaç duymadan, kod yazarken hızlıca birkaç temel veriyi kontrol etmeni sağlar.

    Ne Zaman Kullanılır? Kod yazarken, başka bir programa geçmeden hızlıca veritabanındaki bir koleksiyonu 
    veya dokümanı görmek istediğinde kullanılır. Büyük kolaylık sağlar.

5. Atlas SQL - Metrik Anahtarı İmperyal Somuna Uyduran Adaptör
    Bu Nedir? MongoDB'nin (NoSQL) verileri üzerinde, geleneksel veritabanı dili olan SQL ile sorgu yapmanı sağlayan bir arayüzdür.

    Analoji: Elinde sadece metrik (mm) anahtar takımı olan bir tamircinin, 
    imperyal (inç) bir somunu sıkmak için kullandığı özel bir adaptör gibidir. Kendi bildiği dili, yeni sisteme uyarlar.

    Ne Zaman Kullanılır? Genellikle SQL diline çok hakim olan veri analistleri veya verileri çekip raporlar oluşturan BI (İş Zekası) araçları için kullanılır.
    Uygulama geliştiren yazılımcılar genellikle doğrudan MongoDB'nin kendi sorgu dilini kullanır.


*/
