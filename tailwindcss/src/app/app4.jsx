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
      </main>
    </div>
  )
}

export default App