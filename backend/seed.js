const db = require('./db');

const products = [
  {
    name: 'Wireless Noise-Cancelling Headphones',
    description: 'Premium over-ear headphones with active noise cancellation, 30-hour battery life, and crystal-clear audio quality. Perfect for music lovers and remote workers.',
    price: 299.99,
    image_url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80',
    stock: 45,
    category: 'Electronics'
  },
  {
    name: 'Mechanical Gaming Keyboard',
    description: 'Tactile RGB mechanical keyboard with Cherry MX switches, customizable lighting, and ultra-responsive keys for competitive gaming.',
    price: 149.99,
    image_url: 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=600&q=80',
    stock: 30,
    category: 'Electronics'
  },
  {
    name: '4K Ultra HD Monitor',
    description: '27-inch 4K IPS display with 144Hz refresh rate, HDR400 support, and USB-C connectivity. Exceptional color accuracy for professionals.',
    price: 549.99,
    image_url: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&q=80',
    stock: 20,
    category: 'Electronics'
  },
  {
    name: 'Ergonomic Office Chair',
    description: 'Lumbar support, adjustable armrests, breathable mesh back. Designed for long work sessions with maximum comfort and posture support.',
    price: 399.99,
    image_url: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=600&q=80',
    stock: 15,
    category: 'Furniture'
  },
  {
    name: 'Premium Leather Backpack',
    description: 'Genuine leather laptop backpack with 15.6" laptop compartment, multiple pockets, and a sleek minimalist design for everyday carry.',
    price: 189.99,
    image_url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80',
    stock: 60,
    category: 'Accessories'
  },
  {
    name: 'Smart Watch Pro',
    description: 'Advanced fitness tracking, GPS, heart rate monitor, SpO2, and 7-day battery life. Compatible with iOS and Android.',
    price: 249.99,
    image_url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80',
    stock: 50,
    category: 'Electronics'
  },
  {
    name: 'Portable Bluetooth Speaker',
    description: '360° surround sound, IPX7 waterproof, 20-hour playtime, and USB-C fast charging. Perfect for outdoor adventures.',
    price: 89.99,
    image_url: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80',
    stock: 75,
    category: 'Electronics'
  },
  {
    name: 'Minimalist Desk Lamp',
    description: 'Touch-control LED desk lamp with 5 brightness levels, 3 color temperatures, USB charging port, and flexible neck.',
    price: 49.99,
    image_url: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&q=80',
    stock: 100,
    category: 'Furniture'
  },
  {
    name: 'Wireless Charging Pad',
    description: '15W fast wireless charging pad compatible with all Qi-enabled devices. Slim profile with LED indicator and anti-slip surface.',
    price: 39.99,
    image_url: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=600&q=80',
    stock: 90,
    category: 'Electronics'
  },
  {
    name: 'Coffee Maker Deluxe',
    description: 'Programmable 12-cup coffee maker with built-in grinder, thermal carafe, and customizable brew strength settings.',
    price: 129.99,
    image_url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80',
    stock: 35,
    category: 'Kitchen'
  },
  {
    name: 'Yoga Mat Premium',
    description: 'Non-slip 6mm thick eco-friendly TPE yoga mat with alignment lines, carrying strap, and moisture-wicking surface.',
    price: 59.99,
    image_url: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=80',
    stock: 80,
    category: 'Sports'
  },
  {
    name: 'Running Shoes Ultra',
    description: 'Lightweight responsive foam midsole, breathable mesh upper, and superior grip outsole. Engineered for long-distance runners.',
    price: 179.99,
    image_url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
    stock: 40,
    category: 'Sports'
  }
];

// Clear and re-seed products
db.prepare('DELETE FROM products').run();
db.prepare('DELETE FROM sqlite_sequence WHERE name = ?').run('products');

const insert = db.prepare(
  'INSERT INTO products (name, description, price, image_url, stock, category) VALUES (?, ?, ?, ?, ?, ?)'
);

const insertMany = db.transaction((products) => {
  for (const p of products) {
    insert.run(p.name, p.description, p.price, p.image_url, p.stock, p.category);
  }
});

insertMany(products);
console.log(`✅ Seeded ${products.length} products successfully!`);
process.exit(0);
