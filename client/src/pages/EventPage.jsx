import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import ProductCard from '../components/ProductCard';
import { useCart } from '../context/CartContext';
import { FaClock, FaMapMarkerAlt } from 'react-icons/fa';

const EventPage = () => {
  const { slug } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const res = await axios.get(`http://localhost:5001/api/events/${slug}`);
        setEvent(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchEvent();
  }, [slug]);

  if (loading) return <div className="p-10 text-center">Loading...</div>;
  if (!event) return <div className="p-10 text-center">Event not found</div>;

  return (
    <div>
      {/* Event Header */}
      <div className="bg-indigo-900 text-white rounded-xl p-8 mb-8 shadow-xl relative overflow-hidden">
        <div className="relative z-10">
          <span className="bg-secondary text-xs font-bold px-2 py-1 rounded mb-2 inline-block">限時搶購</span>
          <h1 className="text-4xl font-bold mb-4">{event.title}</h1>
          
          <div className="flex flex-wrap gap-6 text-indigo-200 text-sm">
            <div className="flex items-center gap-2">
              <FaClock /> 
              <span>{new Date(event.startDate).toLocaleDateString()} - {new Date(event.endDate).toLocaleDateString()}</span>
            </div>
            <div className="flex items-center gap-2">
              <FaMapMarkerAlt />
              <span>
                指定取貨點: {event.allowedLocations.map(l => l.name).join(', ')}
              </span>
            </div>
          </div>
        </div>
        {/* Decorative Circle */}
        <div className="absolute -right-10 -top-10 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
      </div>

      {/* Event Products */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {event.products.map(item => (
          <ProductCard 
            key={item.product._id}
            product={item.product}
            isEvent={true}
            eventPrice={item.eventPrice}
            onAddToCart={(p, price) => {
              // Pass event specific info to cart
              addToCart(p, price, event._id, event.allowedLocations[0].name);
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default EventPage;

