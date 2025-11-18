// src/App.jsx

function App() {
  return (
    <div className="bg-slate-100 min-h-screen">
      
      <header className="bg-white shadow-md p-4 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="text-2xl font-bold">
          MarkaAdı
        </a>

        {/* Navigasyon (Linkler ve Buton) */}
        <nav className="hidden  md:flex items-center gap-8 ">
          <ul className="flex gap-6">
            <li><a href="#">Anasayfa</a></li>
            <li><a href="#">Hizmetler</a></li>
            <li><a href="#">İletişim</a></li>
          </ul>
          <a href="#" className="bg-blue-500 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-600 transition-colors">Giriş Yap</a>
        </nav>

        {/* Mobil Menü Butonu (Hamburger İkonu) */}
        <button className="md:hidden">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
        </button>
      </header>

    </div>
  )
}

export default App