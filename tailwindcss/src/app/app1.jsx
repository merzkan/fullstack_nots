// src/App.jsx
function App() {
  return (
    // Dış Konteyner: Ekranı kapla, koyu gri arka plan, içindekini ortala
    <div className="h-screen bg-slate-800 flex justify-center items-center">
      
      {/* --- KARTIMIZI BURAYA YAPACAĞIZ --- */}
      <div className="bg-white max-w-sm p-8 rounded-xl shadow-lg"> 
        <h2 className="text-2xl font-bold text-center">Ömer Özkan Özdil</h2>
        <p className="mb-4 text-center text-gray-500">Full-Stack Geliştirici Adayı</p>
      </div>

    </div>
  )
}

export default App