// src/App.jsx

function App() {
  return (
    <div className="bg-slate-200 text-slate-800">
      
      <h1 className="text-3xl font-bold text-center p-8">Flexbox ile Sayfa Düzeni</h1>
      {/* --- GÖREV 4.1: FLEXBOX İLE DÜZEN --- */}
      <div className="flex min-h-screen"> {/* Bu, Flexbox konteynerimiz olacak */}
        
        {/* Sidebar (Kenar Çubuğu) */}
        <aside className="bg-slate-800 text-white p-6 w-64 flex-shrink-0">
          <h2 className="font-bold text-xl mb-4">Menü</h2>
          <ul>
            <li className="mb-2"><a href="#">Anasayfa</a></li>
            <li className="mb-2"><a href="#">Profil</a></li>
            <li className="mb-2"><a href="#">Ayarlar</a></li>
          </ul>
        </aside>

        {/* Main Content (Ana İçerik) */}
        <main className="p-8 flex-grow">
          <h2 className="font-bold text-2xl mb-4">Ana İçerik Alanı</h2>
          <p>Bu alan, kenar çubuğu sabit kalırken geri kalan tüm boşluğu dolduracak.</p>
        </main>
      </div>


      <h1 className="text-3xl font-bold text-center p-8 mt-12">Grid ile Sayfa Düzeni</h1>
      {/* --- GÖREV 4.2: GRID İLE DÜZEN --- */}
      <div className="grid grid-cols-[256px_1fr] min-h-screen"> {/* Bu, Grid konteynerimiz olacak */}

        {/* Sidebar (Kenar Çubuğu) */}
        <aside className="bg-slate-800 text-white p-6">
          <h2 className="font-bold text-xl mb-4">Menü</h2>
        </aside>

        {/* Main Content (Ana İçerik) */}
        <main className="p-8">
          <h2 className="font-bold text-2xl mb-4">Ana İçerik Alanı</h2>
        </main>
      </div>

    </div>
  )
}

export default App