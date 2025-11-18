// src/App.jsx

function App() {
  return (
    // 1. ADIM: Bu div'i doldurarak başlayacağız
    <div className="min-h-screen bg-slate-100 flex justify-center items-center p-4">
      
      {/* 2. ADIM: Formu bunun içine yapacağız */}
      <form className="bg-white p-8 rounded-lg shadow-md w-full max-w-lg">
        <h2 className="text-3xl font-bold text-slate-800 mb-6 text-center">Bize Ulaşın</h2>
        <div className="mb-4">
          <label htmlFor="name" className="block mb-2 font-semibold text-slate-700">Ad Soyad</label>
          <input type="text" id="name" className="w-full p-3 bg-slate-100 rounded-lg border border-slate-300 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-300 transition-colors" />
        </div>

        <div className="mb-4">
          <label htmlFor="email" className="block mb-2 font-semibold text-slate-700">Email</label>
          <input type="email" id="email" className="w-full p-3 bg-slate-100 rounded-lg border border-slate-300 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-300 transition-colors" />
        </div>

        <div className="mb-4">
          <label htmlFor="message" className="block mb-2 font-semibold text-slate-700">Mesaj</label>
          <textarea name="text" id="message" className="w-full p-3 bg-slate-100 rounded-lg border border-slate-300 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-300 transition-colors"></textarea>
        </div>

        <button type="submit" className="w-full bg-blue-500 text-white font-bold py-3 mt-4 rounded-lg hover:bg-blue-600 transition-colors ">Birincil Button</button>
      </form>

    </div>
  )
}

export default App