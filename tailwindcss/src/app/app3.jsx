// src/App.jsx
function App() {
  return (
    <div>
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
    </div>
  )
}

export default App