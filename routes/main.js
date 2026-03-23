const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const Blog = require('../models/Blog');
const Order = require('../models/Order');

router.get('/', async (req, res) => {
  const pharmaProducts = await Product.find({ world: 'pharma', featured: true }).limit(6);
  const natureProducts = await Product.find({ world: 'nature', featured: true }).limit(6);
  const saleProducts = await Product.find({ originalPrice: { $exists: true, $ne: null }, $expr: { $lt: ['$price', '$originalPrice'] } }).limit(6);
  res.render('index', { pharmaProducts, natureProducts, saleProducts });
});

router.get('/pharma', async (req, res) => {
  const { category, search } = req.query;
  let query = { world: 'pharma' };
  if (category) query.category = category;
  if (search) query.name = { $regex: search, $options: 'i' };
  const products = await Product.find(query);
  res.render('pharma', { products, category, search });
});

router.get('/nature', async (req, res) => {
  const { category, search } = req.query;
  let query = { world: 'nature' };
  if (category) query.category = category;
  if (search) query.name = { $regex: search, $options: 'i' };
  const products = await Product.find(query);
  res.render('nature', { products, category, search });
});

router.get('/product/:id', async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.redirect('/');
  const related = await Product.find({ world: product.world, _id: { $ne: product._id } }).limit(4);
  res.render('product', { product, related });
});

router.get('/blog', async (req, res) => {
  const { world, category } = req.query;
  let query = { published: true };
  if (world) query.world = { $in: [world, 'both'] };
  if (category) query.category = category;
  const blogs = await Blog.find(query).sort({ createdAt: -1 });
  res.render('blog', { blogs, world, category });
});

router.get('/blog/:id', async (req, res) => {
  const blog = await Blog.findById(req.params.id);
  if (!blog) return res.redirect('/blog');
  res.render('blog-detail', { blog });
});

router.get('/order', (req, res) => {
  const { productId } = req.query;
  res.render('order', { productId });
});

router.post('/order', async (req, res) => {
  const { customerName, phone, address, note, items, totalAmount } = req.body;
  const order = new Order({ customerName, phone, address, note, items: JSON.parse(items), totalAmount });
  await order.save();
  res.json({ success: true, orderId: order._id });
});

router.get('/lien-he', (req, res) => res.render('contact'));

module.exports = router;

router.get('/ve-chung-toi', async (req, res) => {
  const Review = require('../models/Review');
  const reviews = await Review.find({ published: true }).sort({ createdAt: -1 });
  res.render('about', { reviews });
});
