const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  
  // 訂單來源：一般購物('standard') 或 特定活動('event')
  sourceType: { type: String, enum: ['standard', 'event'], default: 'standard' },
  eventId: { type: mongoose.Schema.Types.ObjectId, ref: 'Event' }, // 如果是活動訂單，記錄來源活動

  items: [{
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    quantity: { type: Number, required: true },
    price: { type: Number, required: true } // 購買當下的單價 (鎖定價格)
  }],

  totalAmount: { type: Number, required: true },
  discountAmount: { type: Number, default: 0 },
  finalAmount: { type: Number, required: true },

  // 運送資訊
  shippingInfo: {
    method: { type: String, required: true }, // 'delivery' or 'pickup'
    locationName: { type: String }, // 如果是 Event 的固定地點，存地點名稱
    address: { type: String, required: true },
    status: { type: String, default: 'pending' } // pending, paid, shipped, delivered
  },

  paymentStatus: { type: String, enum: ['pending', 'paid', 'failed'], default: 'pending' }
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);

