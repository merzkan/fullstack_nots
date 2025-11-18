function AddProductForm({ handleSubmit, newName, setNewName, newPrice, setNewPrice, isEditing, handleCancelEdit}) {
  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md mb-12 flex flex-col md:flex-row gap-4 items-end">
      <h2 className="text-2xl font-bold text-slate-800 mb-4 text-center">
        {isEditing ? 'Ürünü Düzenle' : 'Yeni Ürün Ekle'}
      </h2>
      <div className="flex-grow">
        <label htmlFor="name" className="block mb-1 font-semibold text-slate-700">Ürün Adı</label>
        <input 
          type="text" id="name" value={newName} 
          onChange={(e) => setNewName(e.target.value)} 
          className="w-full p-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400" 
          required 
        />
      </div>
      <div className="flex-grow">
        <label htmlFor="price" className="block mb-1 font-semibold text-slate-700">Fiyat</label>
        <input 
          type="number" id="price" value={newPrice} 
          onChange={(e) => setNewPrice(e.target.value)}
          className="w-full p-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400" 
          required min="0" 
        />
      </div>
      <button 
        type="submit" 
        className={`font-bold py-2 px-6 rounded-md transition-colors ${
          isEditing 
            ? 'bg-green-500 hover:bg-green-600' // Güncelle butonu yeşil
            : 'bg-blue-500 hover:bg-blue-600'   // Ekle butonu mavi
        } text-white w-full md:w-auto`} 
      >
        {isEditing ? 'Güncelle' : 'Ekle'} 
      </button>
      {isEditing && ( 
        <button 
          type="button" // ÖNEMLİ: type="button" olmalı ki formu göndermesin
          onClick={handleCancelEdit} 
          className="bg-gray-500 text-white font-bold py-2 px-6 rounded-md hover:bg-gray-600 transition-colors w-full md:w-auto"
        >
          İptal
        </button>
      )}
    </form>
  );
}
export default AddProductForm;