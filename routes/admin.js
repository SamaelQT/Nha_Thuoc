const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const Order = require('../models/Order');
const Blog = require('../models/Blog');
const bcrypt = require('bcryptjs');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = './public/images/products';
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });
const uploadMultiple = upload.array('images', 50);

const auth = (req, res, next) => {
  if (req.session.isAdmin) return next();
  res.redirect('/admin/login');
};

router.get('/login', (req, res) => res.render('admin/login', { error: null }));

router.post('/login', (req, res) => {
  if (req.body.password === process.env.ADMIN_PASSWORD) {
    req.session.isAdmin = true;
    res.redirect('/admin');
  } else {
    res.render('admin/login', { error: 'Mật khẩu không đúng' });
  }
});

router.get('/logout', (req, res) => { req.session.destroy(); res.redirect('/admin/login'); });

router.get('/', auth, async (req, res) => {
  const totalProducts = await Product.countDocuments();
  const totalOrders = await Order.countDocuments();
  const pendingOrders = await Order.countDocuments({ status: 'cho-xu-ly' });
  const recentOrders = await Order.find().sort({ createdAt: -1 }).limit(5);
  res.render('admin/dashboard', { totalProducts, totalOrders, pendingOrders, recentOrders });
});

router.get('/products', auth, async (req, res) => {
  const products = await Product.find().sort({ createdAt: -1 });
  res.render('admin/products', { products });
});

router.get('/products/new', auth, (req, res) => res.render('admin/product-form', { product: null }));

router.post('/products/new', auth, (req, res) => {
  uploadMultiple(req, res, async (err) => {
    const data = req.body;
    if (req.files && req.files.length > 0) {
      data.images = req.files.map(f => '/images/products/' + f.filename);
      data.image = data.images[0];
    }
    data.price = parsePrice(data.price);
    if (data.originalPrice) data.originalPrice = parsePrice(data.originalPrice);
    data.tags = data.tags ? data.tags.split(',').map(t => t.trim()) : [];
    data.featured = data.featured === 'on';
    data.inStock = data.inStock === 'on';
    await new Product(data).save();
    res.redirect('/admin/products');
  });
});

router.get('/products/edit/:id', auth, async (req, res) => {
  const product = await Product.findById(req.params.id);
  res.render('admin/product-form', { product });
});

router.post('/products/edit/:id', auth, (req, res) => {
  uploadMultiple(req, res, async (err) => {
    const data = req.body;
    const existing = await Product.findById(req.params.id);
    if (req.files && req.files.length > 0) {
      const newImages = req.files.map(f => '/images/products/' + f.filename);
      // Merge with existing images unless user chose to replace
      if (data.replaceImages === 'on') {
        data.images = newImages;
      } else {
        data.images = [...(existing.images || []), ...newImages];
      }
      // Set main image: if user selected one, use it; else first image
      if (data.mainImage && data.images.includes(data.mainImage)) {
        data.image = data.mainImage;
        // Move main image to front
        data.images = [data.mainImage, ...data.images.filter(i => i !== data.mainImage)];
      } else {
        data.image = data.images[0];
      }
    } else {
      data.images = existing.images || [];
      data.image = existing.image || '';
    }
    // Remove deleted images
    if (data.deleteImages) {
      const toDelete = Array.isArray(data.deleteImages) ? data.deleteImages : [data.deleteImages];
      data.images = data.images.filter(img => !toDelete.includes(img));
      data.image = data.images[0] || '';
    }
    data.price = parsePrice(data.price);
    if (data.originalPrice) data.originalPrice = parsePrice(data.originalPrice);
    data.tags = data.tags ? data.tags.split(',').map(t => t.trim()) : [];
    data.featured = data.featured === 'on';
    data.inStock = data.inStock === 'on';
    await Product.findByIdAndUpdate(req.params.id, data);
    res.redirect('/admin/products');
  });
});

router.post('/products/delete/:id', auth, async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.redirect('/admin/products');
});

router.get('/orders', auth, async (req, res) => {
  const orders = await Order.find().sort({ createdAt: -1 });
  res.render('admin/orders', { orders });
});

router.post('/orders/status/:id', auth, async (req, res) => {
  await Order.findByIdAndUpdate(req.params.id, { status: req.body.status });
  res.redirect('/admin/orders');
});

router.get('/blogs', auth, async (req, res) => {
  const blogs = await Blog.find().sort({ createdAt: -1 });
  res.render('admin/blogs', { blogs });
});

router.get('/blogs/new', auth, (req, res) => res.render('admin/blog-form', { blog: null }));

router.post('/blogs/new', auth, upload.single('image'), async (req, res) => {
  const data = req.body;
  if (req.file) data.image = '/images/products/' + req.file.filename;
  data.published = data.published === 'on';
  await new Blog(data).save();
  res.redirect('/admin/blogs');
});

router.get('/blogs/edit/:id', auth, async (req, res) => {
  const blog = await Blog.findById(req.params.id);
  res.render('admin/blog-form', { blog });
});

router.post('/blogs/edit/:id', auth, upload.single('image'), async (req, res) => {
  const data = req.body;
  if (req.file) data.image = '/images/products/' + req.file.filename;
  data.published = data.published === 'on';
  await Blog.findByIdAndUpdate(req.params.id, data);
  res.redirect('/admin/blogs');
});

router.post('/blogs/delete/:id', auth, async (req, res) => {
  await Blog.findByIdAndDelete(req.params.id);
  res.redirect('/admin/blogs');
});

module.exports = router;


// Parse price: remove dots, convert to number (120.000 -> 120000)
const parsePrice = (val) => {
  if (!val) return undefined;
  return parseInt(String(val).replace(/\./g, '').replace(/[^0-9]/g, '')) || 0;
};

const Review = require('../models/Review');

router.get('/reviews', auth, async (req, res) => {
  const reviews = await Review.find().sort({ createdAt: -1 });
  res.render('admin/reviews', { reviews });
});

router.get('/reviews/new', auth, (req, res) => res.render('admin/review-form', { review: null }));

router.post('/reviews/new', auth, upload.single('avatar'), async (req, res) => {
  const data = req.body;
  if (req.file) data.avatar = '/images/products/' + req.file.filename;
  data.published = data.published === 'on';
  await new Review(data).save();
  res.redirect('/admin/reviews');
});

router.get('/reviews/edit/:id', auth, async (req, res) => {
  const review = await Review.findById(req.params.id);
  res.render('admin/review-form', { review });
});

router.post('/reviews/edit/:id', auth, upload.single('avatar'), async (req, res) => {
  const data = req.body;
  if (req.file) data.avatar = '/images/products/' + req.file.filename;
  data.published = data.published === 'on';
  await Review.findByIdAndUpdate(req.params.id, data);
  res.redirect('/admin/reviews');
});

router.post('/reviews/delete/:id', auth, async (req, res) => {
  await Review.findByIdAndDelete(req.params.id);
  res.redirect('/admin/reviews');
});
