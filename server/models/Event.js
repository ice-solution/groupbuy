const mongoose = require('mongoose');

// 這個模型是系統的核心特色：搶購活動頁
const eventSchema = new mongoose.Schema({
  title: { type: String, required: true }, // 活動標題 (e.g., "週末快閃")
  slug: { type: String, unique: true, required: true }, // URL 友善的 ID (e.g., "weekend-flash-sale")
  bannerImage: { type: String },
  
  // 活動包含的商品，這裡可以覆蓋原價
  products: [{
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    eventPrice: { type: Number, required: true }, // 活動特定價格
    limitPerUser: { type: Number, default: 0 } // 0 代表不限購
  }],

  // 固定的運送/取貨地點
  allowedLocations: [{
    name: { type: String, required: true }, // e.g., "台北車站取貨點"
    address: { type: String, required: true }
  }],

  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Event', eventSchema);

