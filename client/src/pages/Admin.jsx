import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const Admin = () => {
  const { user, token } = useAuth();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  
  // Product Form State
  const [newProduct, setNewProduct] = useState({ name: '', originalPrice: '', description: '', image: '' });
  
  // Event Form State
  const [newEvent, setNewEvent] = useState({
    title: '',
    slug: '',
    startDate: '',
    endDate: '',
    allowedLocations: [{ name: '總公司', address: '台北市信義區XX路100號' }]
  });
  const [selectedProductIds, setSelectedProductIds] = useState({}); // { productId: specialPrice }

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get('http://localhost:5001/api/products');
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleProductSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post('http://localhost:5001/api/products', newProduct, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert('商品建立成功！');
      setNewProduct({ name: '', originalPrice: '', description: '', image: '' });
      fetchProducts();
    } catch (err) {
      alert('Error: ' + err.message);
    }
    setLoading(false);
  };

  const handleEventSubmit = async (e) => {
    e.preventDefault();
    
    // Transform selected products to API format
    const eventProducts = Object.entries(selectedProductIds).map(([id, price]) => ({
      product: id,
      eventPrice: Number(price),
      limitPerUser: 0
    }));

    if (eventProducts.length === 0) {
      alert('請至少選擇一個商品並設定活動價格');
      return;
    }

    const payload = {
      ...newEvent,
      products: eventProducts
    };

    try {
      await axios.post('http://localhost:5001/api/events', payload, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert('活動建立成功！前台網址: /event/' + newEvent.slug);
    } catch (err) {
      alert('Error: ' + err.message);
    }
  };

  if (!user || !user.isAdmin) {
    return (
      <div className="bg-white p-8 rounded-lg shadow-md text-center">
        <h1 className="text-2xl font-bold mb-4">僅限管理員使用</h1>
        <p className="text-gray-600 mb-4">請使用管理員帳號登入後再進入此頁面。</p>
        <Link
          to="/login"
          className="inline-flex items-center px-5 py-2.5 rounded-full bg-primary text-white font-semibold hover:bg-indigo-700 transition"
        >
          前往登入頁
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <h1 className="text-3xl font-bold text-gray-800">後台管理</h1>

      {/* 1. Create Product */}
      <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
        <h2 className="text-xl font-bold mb-4 text-gray-700">1. 新增一般商品</h2>
        <form onSubmit={handleProductSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input 
            type="text" placeholder="商品名稱" className="border p-2 rounded" required
            value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})}
          />
          <input 
            type="number" placeholder="原價" className="border p-2 rounded" required
            value={newProduct.originalPrice} onChange={e => setNewProduct({...newProduct, originalPrice: e.target.value})}
          />
          <input 
            type="text" placeholder="圖片 URL (選填)" className="border p-2 rounded"
            value={newProduct.image} onChange={e => setNewProduct({...newProduct, image: e.target.value})}
          />
          <input 
            type="text" placeholder="描述" className="border p-2 rounded"
            value={newProduct.description} onChange={e => setNewProduct({...newProduct, description: e.target.value})}
          />
          <button type="submit" className="bg-green-600 text-white py-2 rounded hover:bg-green-700 md:col-span-2">
            建立商品
          </button>
        </form>
      </div>

      {/* 2. Create Event */}
      <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 border-l-4 border-l-primary">
        <h2 className="text-xl font-bold mb-4 text-primary">2. 建立搶購活動頁 (核心功能)</h2>
        <p className="text-sm text-gray-500 mb-4">在此設定活動頁面，選擇現有商品並設定「固定活動價」。</p>
        
        <form onSubmit={handleEventSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input 
              type="text" placeholder="活動標題 (e.g. 週末快閃)" className="border p-2 rounded" required
              value={newEvent.title} onChange={e => setNewEvent({...newEvent, title: e.target.value})}
            />
            <input 
              type="text" placeholder="URL Slug (e.g. flash-sale)" className="border p-2 rounded" required
              value={newEvent.slug} onChange={e => setNewEvent({...newEvent, slug: e.target.value})}
            />
            <input 
              type="date" className="border p-2 rounded" required
              value={newEvent.startDate} onChange={e => setNewEvent({...newEvent, startDate: e.target.value})}
            />
            <input 
              type="date" className="border p-2 rounded" required
              value={newEvent.endDate} onChange={e => setNewEvent({...newEvent, endDate: e.target.value})}
            />
          </div>

          {/* Product Selection */}
          <div className="border p-4 rounded bg-gray-50">
            <h3 className="font-medium mb-2">選擇商品並設定特價</h3>
            <div className="max-h-60 overflow-y-auto space-y-2">
              {products.map(p => (
                <div key={p._id} className="flex items-center gap-2 bg-white p-2 border rounded">
                  <input 
                    type="checkbox" 
                    onChange={(e) => {
                      const newSelection = { ...selectedProductIds };
                      if (e.target.checked) {
                        newSelection[p._id] = p.originalPrice; // default to original
                      } else {
                        delete newSelection[p._id];
                      }
                      setSelectedProductIds(newSelection);
                    }}
                    checked={!!selectedProductIds[p._id]}
                  />
                  <span className="flex-1">{p.name} (原價: ${p.originalPrice})</span>
                  {selectedProductIds[p._id] && (
                    <div className="flex items-center gap-1">
                      <span className="text-sm">活動價:</span>
                      <input 
                        type="number" 
                        className="border p-1 w-24 rounded" 
                        value={selectedProductIds[p._id]}
                        onChange={(e) => setSelectedProductIds({
                          ...selectedProductIds,
                          [p._id]: e.target.value
                        })}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Locations (Simplified for demo) */}
          <div className="border p-4 rounded bg-gray-50">
            <h3 className="font-medium mb-2">固定取貨/運送地點 (後台設定)</h3>
            <div className="text-sm text-gray-600">
              目前設定為單一固定地點：{newEvent.allowedLocations[0].name} ({newEvent.allowedLocations[0].address})
              <br/>(實際應用可增加動態新增地點功能)
            </div>
          </div>

          <button type="submit" className="w-full bg-primary text-white py-3 rounded-lg hover:bg-indigo-700 font-bold shadow-lg">
            發布活動頁面
          </button>
        </form>
      </div>
    </div>
  );
};

export default Admin;

