const express = require('express');
const router = express.Router();
const Event = require('../models/Event');
const { protect, admin } = require('../middleware/authMiddleware');

// Get all active events
router.get('/', async (req, res) => {
  try {
    const events = await Event.find({ isActive: true });
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get event by SLUG (Frontend public page)
router.get('/:slug', async (req, res) => {
  try {
    const event = await Event.findOne({ slug: req.params.slug, isActive: true })
      .populate('products.product'); // 填充商品詳細資料

    if (event) {
      res.json(event);
    } else {
      res.status(404).json({ message: 'Event not found or inactive' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create Event (Admin)
router.post('/', protect, admin, async (req, res) => {
  try {
    const { title, slug, products, allowedLocations, startDate, endDate } = req.body;
    
    // Basic validation could go here
    
    const event = new Event({
      title,
      slug,
      products, // Array of { product: ID, eventPrice: 100, limitPerUser: 1 }
      allowedLocations,
      startDate,
      endDate
    });

    const createdEvent = await event.save();
    res.status(201).json(createdEvent);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;

