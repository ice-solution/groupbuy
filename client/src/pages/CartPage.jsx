import React from 'react';
import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const CartPage = () => {
  const { cartItems, removeFromCart, updateQuantity, totalAmount, clearCart } = useCart();
  const { token } = useAuth();
  const navigate = useNavigate();

  const handleCheckout = async () => {
    if (cartItems.length === 0) return;
    
    const confirmCheckout = window.confirm(`確認結帳？總金額 $${totalAmount}`);
    if (!confirmCheckout) return;

    try {
      if (!token) {
        alert('請先登入再結帳');
        navigate('/login');
        return;
      }
      // Group items by Order (simplified: just one order per checkout for now)
      // In a real app, you might split orders if they come from different events/sources
      // Here we assume mixed cart is okay for 'Standard' but 'Event' items might need special handling.
      // For this demo, we'll just submit everything as one payload and let backend handle or assume simple case.

      const payload = {
        orderItems: cartItems,
        totalPrice: totalAmount,
        shippingInfo: {
          address: 'Demo Address', // In real app, form input
          method: cartItems[0]?.eventLocation ? 'pickup' : 'delivery',
          locationName: cartItems[0]?.eventLocation || ''
        }
      };

      await axios.post('http://localhost:5001/api/orders', payload, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert('訂單建立成功！');
      clearCart();
      navigate('/');
    } catch (err) {
      alert('結帳失敗: ' + err.message);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="text-center py-20 bg-white rounded-lg shadow-sm">
        <h2 className="text-2xl font-bold text-gray-700 mb-4">購物車是空的</h2>
        <Link to="/" className="text-primary hover:underline">去逛逛商品</Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">您的購物車</h1>
      
      <div className="bg-white rounded-lg shadow-sm overflow-hidden mb-6">
        <div className="p-6 space-y-6">
          {cartItems.map((item, index) => (
            <div key={`${item.product._id}-${item.eventId || 'std'}`} className="flex items-center gap-4 py-4 border-b last:border-0">
              <div className="w-20 h-20 bg-gray-100 rounded flex-shrink-0 overflow-hidden">
                {item.product.image && <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />}
              </div>
              
              <div className="flex-grow">
                <h3 className="font-bold text-gray-800">{item.product.name}</h3>
                <div className="text-sm text-gray-500">
                  {item.eventId ? (
                    <span className="text-secondary font-medium">🔥 活動特價: ${item.price}</span>
                  ) : (
                    <span>單價: ${item.price}</span>
                  )}
                </div>
                {item.eventLocation && (
                   <div className="text-xs text-gray-400 mt-1">取貨點: {item.eventLocation}</div>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button 
                  onClick={() => updateQuantity(item.product._id, item.eventId, item.quantity - 1)}
                  className="px-2 py-1 border rounded hover:bg-gray-50"
                >-</button>
                <span className="w-8 text-center">{item.quantity}</span>
                <button 
                  onClick={() => updateQuantity(item.product._id, item.eventId, item.quantity + 1)}
                  className="px-2 py-1 border rounded hover:bg-gray-50"
                >+</button>
              </div>

              <div className="font-bold text-lg w-24 text-right">
                ${item.price * item.quantity}
              </div>

              <button 
                onClick={() => removeFromCart(item.product._id, item.eventId)}
                className="text-red-500 hover:text-red-700 px-2"
              >
                &times;
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6 flex justify-between items-center">
        <div className="text-xl">
          總計: <span className="font-bold text-primary text-2xl">${totalAmount}</span>
        </div>
        <button 
          onClick={handleCheckout}
          className="bg-primary text-white px-8 py-3 rounded-lg font-bold hover:bg-indigo-700 transition shadow-lg"
        >
          前往結帳
        </button>
      </div>
    </div>
  );
};

export default CartPage;

