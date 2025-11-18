// src/App.jsx

function App() {
  return (
    <div>
      {/* --- HEADER BÖLÜMÜMÜZÜ BURAYA YAPACAĞIZ --- */}

      <header className="bg-white py-4 px-8 shadow-md flex justify-between items-center">
        {/* Logo */}

        <a href="#" className="text-xl font-bold">
          Ömer Özkan Özdil
        </a>

        {/* Navigasyon Linkleri */}

        <nav>
          <ul className="flex gap-8">
            <li>
              <a href="#" className="hover:text-blue-500">
                Hakkımda
              </a>
            </li>

            <li>
              <a href="#" className="hover:text-blue-500">
                Projelerim
              </a>
            </li>

            <li>
              <a href="#" className="hover:text-blue-500">
                İletişim
              </a>
            </li>
          </ul>
        </nav>
      </header>

      {/* --- Diğer bölümler daha sonra buraya gelecek --- */}
    </div>
  );
}

export default App;
