const express = require('express');
const router = express.Router();
const db = require('../db');
const { authenticateToken } = require('../middleware/auth');

// GET /api/cart - get user's cart
router.get('/', authenticateToken, (req, res) => {
  const items = db.prepare(`
    SELECT ci.id, ci.quantity, p.id as product_id, p.name, p.price, p.image_url, p.stock
    FROM cart_items ci
    JOIN products p ON ci.product_id = p.id
    WHERE ci.user_id = ?
    ORDER BY ci.id DESC
  `).all(req.user.id);
  res.json(items);
});

// POST /api/cart - add item to cart
router.post('/', authenticateToken, (req, res) => {
  const { product_id, quantity = 1 } = req.body;
  if (!product_id) return res.status(400).json({ error: 'product_id is required.' });

  const product = db.prepare('SELECT * FROM products WHERE id = ?').get(product_id);
  if (!product) return res.status(404).json({ error: 'Product not found.' });
  if (product.stock < quantity) return res.status(400).json({ error: 'Not enough stock.' });

  const existing = db.prepare('SELECT * FROM cart_items WHERE user_id = ? AND product_id = ?').get(req.user.id, product_id);
  if (existing) {
    const newQty = existing.quantity + quantity;
    if (product.stock < newQty) return res.status(400).json({ error: 'Not enough stock.' });
    db.prepare('UPDATE cart_items SET quantity = ? WHERE id = ?').run(newQty, existing.id);
  } else {
    db.prepare('INSERT INTO cart_items (user_id, product_id, quantity) VALUES (?, ?, ?)').run(req.user.id, product_id, quantity);
  }

  res.json({ message: 'Item added to cart.' });
});

// PUT /api/cart/:id - update quantity
router.put('/:id', authenticateToken, (req, res) => {
  const { quantity } = req.body;
  if (!quantity || quantity < 1) return res.status(400).json({ error: 'Valid quantity required.' });

  const item = db.prepare('SELECT * FROM cart_items WHERE id = ? AND user_id = ?').get(req.params.id, req.user.id);
  if (!item) return res.status(404).json({ error: 'Cart item not found.' });

  const product = db.prepare('SELECT stock FROM products WHERE id = ?').get(item.product_id);
  if (product.stock < quantity) return res.status(400).json({ error: 'Not enough stock.' });

  db.prepare('UPDATE cart_items SET quantity = ? WHERE id = ?').run(quantity, req.params.id);
  res.json({ message: 'Cart updated.' });
});

// DELETE /api/cart/:id - remove item
router.delete('/:id', authenticateToken, (req, res) => {
  const item = db.prepare('SELECT * FROM cart_items WHERE id = ? AND user_id = ?').get(req.params.id, req.user.id);
  if (!item) return res.status(404).json({ error: 'Cart item not found.' });

  db.prepare('DELETE FROM cart_items WHERE id = ?').run(req.params.id);
  res.json({ message: 'Item removed from cart.' });
});

// DELETE /api/cart - clear entire cart
router.delete('/', authenticateToken, (req, res) => {
  db.prepare('DELETE FROM cart_items WHERE user_id = ?').run(req.user.id);
  res.json({ message: 'Cart cleared.' });
});

module.exports = router;
