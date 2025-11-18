/*
Ders 1: React Düşünce Yapısı, JSX ve İlk Projemiz
----------------------------------------------------------------------------------------------------------------
Bugünkü amacımız, React'in temel felsefesini ("Bileşen" nedir?) anlamak,
HTML'e çok benzeyen ama aslında JavaScript olan JSX'i tanımak ve en önemlisi,
bu yeni bilgileri kullanarak ilk React projemizi kurup, kendi backend'imizle ilk "merhaba"laşmasını sağlamak.

1. React Nedir? (Lego Analojisi)

    HTML: Sana kırmızı, mavi, sarı gibi temel Lego tuğlaları verir.
    React: Sana, tekerleğiyle, aksıyla birlikte hazır bir Lego araba tekerleği 
    veya açılıp kapanan hazır bir Lego kapı gibi, kendi içinde işlevselliği olan, yeniden kullanılabilir "Akıllı Lego Parçaları" verir.

    React'te bu "Akıllı Lego Parçalarına" Bileşen (Component) denir. 
    Amacımız, büyük bir arayüzü, Header, Sidebar, ProductCard gibi küçük, bağımsız ve yeniden kullanılabilir bileşenlere ayırmaktır.

2. JSX Nedir? (JavaScript'in İçindeki HTML) 
JSX, JavaScript'in içine doğrudan HTML yazar gibi kod yazmamızı sağlayan bir sözdizimidir.
Gördüğün <div className="..."> gibi kodlar aslında JSX'tir.
    Neden Harika? Çünkü arayüzün mantığı (if, map gibi JavaScript kodları) ile görünümü (HTML etiketleri) aynı dosyada, bir arada durur.
    Bu, bileşenler oluşturmayı inanılmaz kolaylaştırır.
    Tek Önemli Kural: HTML'deki class özelliği, JavaScript'te özel bir anlam taşıdığı için, JSX'te bunun yerine className kullanılır.

3. Bileşen (Component) Nedir?
React'te bir bileşen, JSX döndüren bir JavaScript fonksiyonudur. İşte bu kadar basit!
------------------------------------------------------------------------------------------------------------------------------------------
Adım 1: Yeni React Projesini Kur
    1.Terminali aç ve backend projenin olduğu klasörden bir üste çık (cd ..). Bu çok önemli!
    2.Şimdi, React + Vite projesi için en sağlam komutu çalıştır: npm create vite@latest
    3.Project name: urun-paneli-frontend
    4.cd urun-paneli-frontend
    5.npm install

Adım 2: Tailwind'i Kur ve Ayarla
    1.Projenin içindeyken, Tailwind paketlerini kur:npm install -D tailwindcss@3.4.17 postcss autoprefixer
    2.Tailwind ayar dosyalarını oluştur:npx tailwindcss init -p
    3.tailwind.config.js dosyasını aç ve content satırını güncelle:
    4.src klasörünün içindeki index.css dosyasını aç, içindeki her şeyi sil ve sadece şu 3 satırı yapıştır:
        @tailwind base;
        @tailwind components;
        @tailwind utilities;
    5.src klasörünün içindeki App.jsx dosyasını aç, içindeki her şeyi sil ve aşağıdaki test kodunu yapıştır:
    function App() {
        return (
            <div className="bg-sky-500 h-screen flex justify-center items-center">
            <h1 className="text-6xl font-black text-white text-center">
                Tailwind CSS v3.4.17 Stabil Sürüm Başarıyla Kuruldu!
            </h1>
            </div>
        )
        }
        export default App
    6.npm run dev

Adım 3: axios Kütüphanesini Kur
    API istekleri yapmak için axios'u kuralım: npm install axios

Adım 4: API'den Veri Çekme Kodu
    src/App.jsx dosyasının içini temizle ve aşağıdaki kodla değiştir.
    Bu kod, React'in en önemli iki "kancasını" (hook) kullanıyor: useState (veriyi saklamak için) 
    ve useEffect (sayfa yüklendiğinde bir iş yapmak için).

Adım 5: İki Sunucuyu da Çalıştır ve Test Et!
Artık iki ayrı projemiz var ve ikisinin de aynı anda çalışması gerekiyor.
    Backend Sunucusunu Başlat:
        Yeni bir terminal aç.
        cd komutuyla profesyonel-api klasörüne git.
        Sunucuyu başlat: node app.js
    Frontend Sunucusunu Başlat:
        Diğer terminale geri dön (urun-paneli-frontend klasöründe olan).
        React uygulamasını başlat: npm run dev
    Sonucu Gör:
        Tarayıcıda http://localhost:5173/ (veya Vite'ın verdiği adres) adresini aç.
        Sayfada "Ürün Yönetim Paneli" başlığını görmelisin.
        Şimdi, tarayıcının Geliştirici Konsolu'nu aç (Sağ tık > İncele > Console).

Adım 6:
Backend için:
    1.npm install cors
    2.Dosyanın en üstüne, cors'u içe aktaran satırı ekle.const cors = require('cors');
    3.app.use(express.json()); satırının hemen altına, app.use(cors()); satırını ekle.

*/