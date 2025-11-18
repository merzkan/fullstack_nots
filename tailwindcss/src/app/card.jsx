// src/App.jsx

function App() {
  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <div className="flex flex-wrap justify-center items-start gap-8">

        {/* --- BLOG YAZISI KARTI --- */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden max-w-sm transition-shadow hover:shadow-2xl">
          {/* Resim Alanı */}
          <img className="w-full" src="https://picsum.photos/400/225" alt="Blog Yazısı Görseli" />
          
          {/* İçerik Alanı */}
          <div className="p-6">
            <h3 className="text-xl font-bold mb-2">
              Tailwind CSS ile Hızlı Arayüz Geliştirme
            </h3>
            <p className="text-gray-600">
              Tailwind CSS, yardımcı sınıflar kullanarak arayüzleri ne kadar hızlı inşa edebileceğinizi gösteren güçlü bir framework'tür.
            </p>
            <a href="#" className="text-blue-500 font-semibold mt-4 block hover:underline">
              Devamını Oku →
            </a>
          </div>
        </div>

        {/* --- YENİ KART: KULLANICI PROFİLİ KARTI (BURAYA EKLENDİ) --- */}
        <div className="bg-white rounded-2xl shadow-xl max-w-xs p-10 flex  flex-col items-center"> {/* Bu ana kart div'i */}
          <img className="rounded-full w-32 h-32 border-4 border-slate-200 mb-4" src="https://i.pravatar.cc/150" alt="Profil Resmi" />
          <h3 className="text-2xl font-bold">Ömer Özkan Özdil</h3>
          <p className="text-gray-500">Full-Stack Geliştirici</p>
        </div>

      </div>
    </div>
  );
}

export default App;