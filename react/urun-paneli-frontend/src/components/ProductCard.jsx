// components/ProductCard.jsx
function ProductCard({ product, handleDelete, handleEditClick }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 flex flex-col"> 
      <div className="flex-grow mb-4"> 
        <h2 className="text-2xl font-bold text-slate-700 mb-2">{product.name}</h2>
        <p className="text-xl text-slate-500">{product.price} TL</p>
      </div>
      <div className="flex justify-end gap-2 mt-auto">
        <button
          onClick={() => handleEditClick(product)} // Tıklandığında handleEditClick'i bu ürünle çağır
          className="bg-yellow-500 text-white font-semibold py-2 px-4 rounded-md hover:bg-yellow-600 transition-colors"
        >
          Düzenle
        </button>
        
        <button 
          onClick={() => handleDelete(product._id)} 
          className="bg-red-500 text-white font-semibold py-2 px-4 rounded-md hover:bg-red-600 transition-colors self-end mt-auto"
        >
          Sil
        </button>
      </div>

    </div>
  );
}
export default ProductCard;