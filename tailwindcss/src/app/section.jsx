// src/App.jsx

function App() {
  return (
    <div className="bg-white">
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto py-20 px-8"> {/* Bu bizim ana konteynerimiz olacak */}

        {/* SOL SÜTUN (METİNLER) */}
        <div className="order order-last lg:order-first flex flex-col gap-6">
          <h1 className="text-5xl md:text-7xl font-extrabol text-slate-900">
            Modern Arayüzleri Hızla İnşa Edin
          </h1>
          <p className="text-lg text-slate-600">
            Tailwind CSS ile yaratıcılığınızı serbest bırakın ve CSS dosyalarıyla boğuşmadan harika tasarımlar oluşturun.
          </p>
          <a href="#" className="bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 transition-all w-fit">
            Şimdi Başla
          </a>
        </div>

        {/* SAĞ SÜTUN (RESİM) */}
        <div className="order">
          <img className="rounded-2xl shadow-xl" src="https://picsum.photos/id/20/800/600" alt="Modern Tasarım" />
        </div>
        
      </section>
    </div>
  )
}

export default App