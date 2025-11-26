import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ProductCard from '../components/ProductCard';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

const Home = () => {
  const [events, setEvents] = useState([]);
  const [products, setProducts] = useState([]);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [eventsRes, productsRes] = await Promise.all([
          axios.get('http://localhost:5001/api/events'),
          axios.get('http://localhost:5001/api/products')
        ]);
        setEvents(eventsRes.data);
        setProducts(productsRes.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="space-y-12">
      {/* Hero Banner */}
      <section className="bg-gradient-to-r from-indigo-600 via-purple-600 to-orange-500 rounded-2xl px-8 py-10 text-white shadow-xl flex flex-col md:flex-row items-center gap-8">
        <div className="flex-1 space-y-4">
          <p className="inline-flex items-center gap-2 text-xs font-semibold bg-white/15 px-3 py-1 rounded-full backdrop-blur">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            現正開放 · 社區團購 / 搶購平台
          </p>
          <h1 className="text-3xl md:text-4xl font-extrabold leading-tight">
            一起買更划算，
            <span className="block text-yellow-300 mt-1">限時搶購 · 團購專區一次看</span>
          </h1>
          <p className="text-sm md:text-base text-indigo-100 max-w-xl">
            集中管理商品、活動與取貨點，會員只需一個帳號就能參加不同搶購活動，
            後台可預先設定價格與運送/取貨地點。
          </p>
          <div className="flex flex-wrap gap-3 mt-4">
            <Link
              to={events[0] ? `/event/${events[0].slug}` : '#'}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold shadow-lg transition ${
                events[0]
                  ? 'bg-white text-indigo-700 hover:bg-indigo-50'
                  : 'bg-white/30 text-white/80 cursor-not-allowed'
              }`}
            >
              {events[0] ? '立即前往最新搶購活動' : '目前尚未有活動'}
            </Link>
            <Link
              to="/products"
              className="px-5 py-2.5 rounded-full text-sm font-semibold border border-white/40 hover:bg-white/10 transition"
            >
              先逛逛全部商品
            </Link>
          </div>
        </div>
        <div className="flex-1 flex justify-center">
          <div className="relative w-56 h-56 md:w-64 md:h-64">
            <div className="absolute inset-0 rounded-3xl bg-white/10 border border-white/20 backdrop-blur flex flex-col justify-center items-center text-center gap-2">
              <div className="text-xs uppercase tracking-wide text-indigo-100">Today&apos;s Group Buy</div>
              <div className="text-3xl font-extrabold">
                {events.length || 0}
                <span className="text-sm ml-1 font-normal text-indigo-100">個活動</span>
              </div>
              <div className="text-xs text-indigo-100 px-6">
                {events.length > 0 ? '立即加入，享受活動限定價與固定取貨點服務。' : '後台建立活動後，這裡會顯示今日開團數量。'}
              </div>
            </div>
            <div className="absolute -top-4 -right-4 w-16 h-16 rounded-2xl bg-orange-400 shadow-lg flex items-center justify-center text-xs font-bold">
              搶購中
            </div>
          </div>
        </div>
      </section>

      {/* Active Events Section */}
      <section>
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <span className="text-secondary">🔥</span> 熱門搶購活動
        </h2>
        
        {events.length === 0 ? (
          <div className="bg-white p-8 rounded-lg text-center shadow-sm border border-dashed border-gray-300">
            <p className="text-gray-500">目前沒有進行中的活動，請至後台建立。</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map(event => (
              <Link to={`/event/${event.slug}`} key={event._id} className="group">
                <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl p-6 text-white shadow-lg transform transition group-hover:-translate-y-1">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-bold">{event.title}</h3>
                    <span className="bg-white/20 px-3 py-1 rounded-full text-xs backdrop-blur-sm">
                      進行中
                    </span>
                  </div>
                  <p className="mb-4 opacity-90">
                    包含 {event.products.length} 件特價商品
                  </p>
                  <div className="flex items-center gap-2 text-sm font-medium">
                    點擊進入會場 <span className="group-hover:translate-x-1 transition">→</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Standard Products Section */}
      <section>
        <h2 className="text-2xl font-bold mb-6 text-gray-800">精選商品</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map(product => (
            <ProductCard 
              key={product._id} 
              product={product} 
              onAddToCart={(p, price) => addToCart(p, price)}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;

