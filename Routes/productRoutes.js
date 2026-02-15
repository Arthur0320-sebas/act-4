const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const { verifyToken } = require('../middleware/authMiddleware');
const { verifyRole } = require('../middleware/roleMiddleware');

// 🔹 Ver todos los productos (admin y user)
router.get('/', verifyToken, verifyRole(['admin', 'user']), async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

// 🔹 Ver producto por ID (admin y user)
router.get('/:id', verifyToken, verifyRole(['admin', 'user']), async (req, res) => {
  const product = await Product.findById(req.params.id);
  res.json(product);
});

// 🔹 Crear producto (solo admin)
router.post('/', verifyToken, verifyRole(['admin']), async (req, res) => {
  const newProduct = new Product(req.body);
  await newProduct.save();
  res.status(201).json(newProduct);
});

// 🔹 Modificar todo el producto (solo admin)
router.put('/:id', verifyToken, verifyRole(['admin']), async (req, res) => {
  const updatedProduct = await Product.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updatedProduct);
});

// 🔹 Actualizar SOLO stock (admin y user)
router.patch('/:id/stock', verifyToken, verifyRole(['admin', 'user']), async (req, res) => {
  const { stock } = req.body;

  const updatedProduct = await Product.findByIdAndUpdate(
    req.params.id,
    { stock },
    { new: true }
  );

  res.json(updatedProduct);
});

// 🔹 Eliminar producto (solo admin)
router.delete('/:id', verifyToken, verifyRole(['admin']), async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: "Producto eliminado" });
});

module.exports = router;
