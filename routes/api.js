const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

router.get('/products/search', async (req, res) => {
  const { q, world } = req.query;
  let query = {};
  if (q) query.name = { $regex: q, $options: 'i' };
  if (world) query.world = world;
  const products = await Product.find(query).limit(10);
  res.json(products);
});

router.get('/products/:id', async (req, res) => {
  const product = await Product.findById(req.params.id);
  res.json(product);
});

module.exports = router;
