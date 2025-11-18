// components/ProductList.jsx
import ProductCard from './ProductCard'; // ProductCard bileşenini içe aktar

function ProductList({ products, handleDelete, handleEditClick }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {products.map((product) => (
        // Her ürün için ProductCard bileşenini kullanıyoruz ve gerekli props'ları geçiyoruz
        <ProductCard 
          key={product._id} 
          product={product} 
          handleDelete={handleDelete} 
          handleEditClick={handleEditClick}
        />
      ))}
    </div>
  );
}
export default ProductList;