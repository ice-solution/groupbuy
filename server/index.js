const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const User = require('./models/User');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(express.json());

// 建立預設管理員帳號（如果不存在）
const ensureAdminUser = async () => {
  try {
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@example.com';
    const adminPassword = process.env.ADMIN_PASSWORD || 'Admin123!';
    const adminName = process.env.ADMIN_NAME || 'Super Admin';

    const existingAdmin = await User.findOne({ email: adminEmail, isAdmin: true });
    if (existingAdmin) {
      console.log('Admin account already exists:', adminEmail);
      return;
    }

    const adminUser = new User({
      name: adminName,
      email: adminEmail,
      password: adminPassword,
      isAdmin: true,
    });

    await adminUser.save();
    console.log('Default admin account created:', adminEmail);
  } catch (err) {
    console.error('Error ensuring admin user:', err.message);
  }
};

// Database Connection
mongoose
  .connect(process.env.MONGO_URI || 'mongodb://localhost:27017/groupbuy_platform')
  .then(async () => {
    console.log('MongoDB Connected');
    await ensureAdminUser();
  })
  .catch((err) => console.error('MongoDB Connection Error:', err));

// Routes
app.get('/', (req, res) => {
  res.send('API is running...');
});

app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/products', require('./routes/productRoutes'));
app.use('/api/events', require('./routes/eventRoutes'));
app.use('/api/orders', require('./routes/orderRoutes'));

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

