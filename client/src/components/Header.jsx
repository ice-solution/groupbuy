import React from 'react';
import { Link } from 'react-router-dom';
import { FaShoppingCart, FaUser, FaStore } from 'react-icons/fa';

import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Header = () => {
  const { totalItems } = useCart();
  const { user, logout } = useAuth();
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-primary flex items-center gap-2">
          <FaStore /> BuyTogether
        </Link>

        <nav className="hidden md:flex gap-6 text-gray-600 font-medium">
          <Link to="/" className="hover:text-primary transition">首頁</Link>
          <Link to="/products" className="hover:text-primary transition">所有商品</Link>
        </nav>

        <div className="flex items-center gap-4">
          <Link to="/cart" className="relative p-2 text-gray-600 hover:text-primary transition">
            <FaShoppingCart size={20} />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-secondary text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>
          {user ? (
            <button
              onClick={logout}
              className="flex items-center gap-2 px-3 py-1 rounded-full bg-gray-100 text-gray-700 hover:bg-gray-200 text-sm"
            >
              <FaUser size={18} />
              <span>{user.name || user.email}</span>
            </button>
          ) : (
            <Link to="/login" className="p-2 text-gray-600 hover:text-primary transition">
              <FaUser size={20} />
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;

