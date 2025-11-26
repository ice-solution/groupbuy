import React from 'react';

const ProductCard = ({ product, isEvent = false, eventPrice = null, onAddToCart }) => {
  const price = isEvent ? eventPrice : product.originalPrice;
  
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition border border-gray-100">
      <div className="h-48 bg-gray-200 flex items-center justify-center">
        {product.image ? (
          <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
        ) : (
          <span className="text-gray-400">No Image</span>
        )}
      </div>
      
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-1 truncate">{product.name}</h3>
        
        <div className="flex justify-between items-end mb-3">
          <div>
            <span className="text-2xl font-bold text-primary">${price}</span>
            {isEvent && (
              <span className="ml-2 text-sm text-gray-400 line-through">${product.originalPrice}</span>
            )}
          </div>
          {isEvent && (
            <span className="bg-red-100 text-red-600 text-xs px-2 py-1 rounded-full font-medium">
              限時搶購
            </span>
          )}
        </div>

        <button 
          onClick={() => onAddToCart(product, price)}
          className="w-full bg-primary hover:bg-indigo-700 text-white py-2 rounded-md transition font-medium flex justify-center items-center gap-2"
        >
          加入購物車
        </button>
      </div>
    </div>
  );
};

export default ProductCard;

