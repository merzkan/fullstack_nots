// src/App.jsx
function App() {
  return (
    <div>
      {/* --- HEADER BÖLÜMÜMÜZ (DOKUNMA) --- */}
      <header className="bg-white py-4 px-8 shadow-md flex flex-col gap-4 md:flex-row md:justify-between md:items-center">
        {/* Logo */}
        <a href="#" className="text-xl font-bold">
          Ömer Özkan Özdil
        </a>

        {/* Navigasyon Linkleri */}
        <nav>
          <ul className="flex flex-col gap-4 md:flex-row md:gap-8">
            <li><a href="#" className="hover:text-blue-500 transition-colors">Hakkımda</a></li>
            <li><a href="#" className="hover:text-blue-500 transition-colors">Projelerim</a></li>
            <li><a href="#" className="hover:text-blue-500 transition-colors">İletişim</a></li>
          </ul>
        </nav>
      </header>

      {/* --- HERO BÖLÜMÜNÜ BURAYA EKLE --- */}
      <main>
        <section className="flex flex-col justify-center items-center h-[80vh]">
          <h1 className="text-4xl font-bold text-center md:text-6xl">
            Merhaba, ben Ömer Özkan Özdil
          </h1>
          <p className="text-xl text-gray-600 my-8 md:text-2xl">
            Full-Stack Geliştirici Adayı
          </p>
          <a href="#" className="bg-blue-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-600 transition-colors">
            Projelerimi Gör
          </a>
        </section>

        {/* --- PROJELER BÖLÜMÜNÜ BURAYA EKLE --- */}
        <section className="py-20 px-8">
          <h2 className="text-center text-4xl font-bold mb-12">Projelerim</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"> {/* Bu, kartları tutacak ana kutu olacak */}
            
            {/* Kart 1 */}
            <div className="bg-white rounded-lg shadow-md hover:shadow-xl hover:-translate-y-2 transition-all overflow-hidden">
              <img src="https://picsum.photos/400/250" alt="Proje 1 Görseli" />
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">Proje Adı 1</h3>
                <p className="text-gray-600">Bu projede HTML ve CSS kullanılarak modern bir arayüz tasarlandı.</p>
              </div>
            </div>

            {/* Kart 2 */}
            <div className="bg-white rounded-lg shadow-md hover:shadow-xl hover:-translate-y-2 transition-all overflow-hidden">
              <img src="https://picsum.photos/400/250" alt="Proje 2 Görseli" />
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">Proje Adı 2</h3>
                <p className="text-gray-600">Bu projede interaktif bir web uygulaması geliştirildi.</p>
              </div>
            </div>
            {/* Kart 3 */}
            <div className="bg-white rounded-lg shadow-md hover:shadow-xl hover:-translate-y-2 transition-all overflow-hidden">
              <img src="https://picsum.photos/400/250" alt="Proje 3 Görseli" />
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">Proje Adı 2</h3>
                <p className="text-gray-600">Kullanıcı dostu bir e-ticaret sitesi arayüzü kodlandı.</p>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* --- FOOTER BÖLÜMÜ --- */}
      <footer className="bg-slate-800 text-white  text-center py-12">
          <div className="mb-4">
              <a href="#" className="mx-4 hover:text-sky-400 transition-colors">GitHub</a>
              <a href="#" className="mx-4 hover:text-sky-400 transition-colors">LinkedIn</a>
              <a href="#" className="mx-4 hover:text-sky-400 transition-colors">Twitter</a>
          </div>
          <p className=" opacity-60 text-sm">
              © 2025 Ömer Özkan Özdil. Tüm hakları saklıdır.
          </p>
      </footer>
    </div>
  )
}

export default App