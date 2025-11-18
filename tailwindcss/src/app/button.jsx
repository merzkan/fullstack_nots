// src/App.jsx

function App() {
  return (
    // Ana konteyner: Ekranı kapla, açık gri arka plan
    <div className="bg-slate-400 min-h-screen">
      {/* Butonları burada toplayacağımız ana kutu */}
      <div className="max-w-4xl mx-auto p-10">
        
        <h1 className="text-4xl font-bold text-slate-800 mb-8">Buton Galerisi</h1>

        {/* --- TÜM BUTONLARIMIZI BURAYA EKLEYECEĞİZ --- */}
        <div className="flex flex-wrap items-start gap-6">
          <button className="bg-blue-500 text-white font-semibold py-2 px-4 rounded-lg shadow-md hover:bg-blue-600 transition-colors">Birincil Buton</button>
          <button className="bg-transparent text-blue-700 font-semibold py-2 px-4 border border-blue-500 rounded-lg hover:bg-blue-500 hover:text-white">Secondary Button</button>
          <button className="bg-red-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-red-700 hover:-translate-y-1 transition-all">Danger Button</button>
          <button className="bg-green-500 text-white font-bold py-2 px-4 rounded-lg flex items-center gap-2 hover:-translate-x-2 transition-transform">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 16 16"><path fill="currentColor" d="M11.4 6.85a.5.5 0 0 0-.707-.707l-3.65 3.65l-1.65-1.65a.5.5 0 0 0-.707.707l2 2a.5.5 0 0 0 .707 0l4-4z"/><path fill="#000000" fill-rule="evenodd" d="M8 0C3.58 0 0 3.58 0 8s3.58 8 8 8s8-3.58 8-8s-3.58-8-8-8M1 8c0-3.87 3.13-7 7-7s7 3.13 7 7s-3.13 7-7 7s-7-3.13-7-7" clip-rule="evenodd"/></svg>
            Icon Button
            </button>

        </div>

      </div>
    </div>
  )
}

export default App