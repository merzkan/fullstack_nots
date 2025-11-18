// src/App.jsx

function App() {
  return (
    <div className="bg-slate-100">
      
      {/* --- FİYATLANDIRMA BÖLÜMÜ --- */}
      <section className="py-20 px-8">
        
        {/* Başlık Alanı */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-800">Size En Uygun Planı Seçin</h2>
          <p className="text-xl text-slate-500 mt-4">
            Basit ve şeffaf fiyatlandırma. Gizli ücretler yok.
          </p>
        </div>

        {/* Planların Olduğu Grid Alanı */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {/* Standart Plan */}
          <div className=" bg-white rounded-lg shadow-md p-8"> {/* Ana Kart Kutusu */}
            <h3 className="text-2xl font-semibold">Standart</h3>
            <p className="my-6">
              <span className="text-5xl font-bold">$19</span>
              <span className="text-lg text-slate-500">/ay</span>
            </p>
            <ul className="space-y-4 text-slate-600">
              <li className="flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-500" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                <span>Özellik 1</span>
              </li>
              <li className="flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-500" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                <span>Özellik 2</span>
              </li>
              <li className="flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-500" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                <span>Özellik 3</span>
              </li>
            </ul>
            <a href="#" className="block text-center mt-8 border border-blue-500 text-blue-500 font-semibold py-3 rounded-lg hover:bg-blue-500 hover:text-white transition-colors">Planı Seç</a>
          </div>

          {/* Profesyonel Plan */}
          <div className=" bg-white rounded-lg shadow-md p-8 border-4 border-blue-500"> {/* Ana Kart Kutusu */}
            <h3 className="text-2xl font-semibold">Profesyonel</h3>
            <p className="my-6">
              <span className="text-5xl font-bold">$39</span>
              <span className="text-lg text-slate-500">/ay</span>
            </p>
            <ul className="space-y-4 text-slate-600">
              <li className="flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-500" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                <span>Özellik 1</span>
              </li>
              <li className="flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-500" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                <span>Özellik 2</span>
              </li>
              <li className="flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-500" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                <span>Özellik 3</span>
              </li>
            </ul>
            <a href="#" className="block text-center mt-8 bg-blue-500 text-white font-semibold py-3 rounded-lg hover:bg-blue-600 transition-colors">Planı Seç</a>
          </div>
          
          {/* Öğrenci Plan */}
          <div className=" bg-white rounded-lg shadow-md p-8"> {/* Ana Kart Kutusu */}
            <h3 className="text-2xl font-semibold">Öğrenci</h3>
            <p className="my-6">
              <span className="text-5xl font-bold">$9</span>
              <span className="text-lg text-slate-500">/ay</span>
            </p>
            <ul className="space-y-4 text-slate-600">
              <li className="flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-500" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                <span>Özellik 1</span>
              </li>
              <li className="flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-500" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                <span>Özellik 2</span>
              </li>
              <li className="flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-500" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                <span>Özellik 3</span>
              </li>
            </ul>
            <a href="#" className="block text-center mt-8 border border-blue-500 text-blue-500 font-semibold py-3 rounded-lg hover:bg-blue-500 hover:text-white transition-colors">Planı Seç</a>
          </div>


        </div>

      </section>

    </div>
  )
}

export default App