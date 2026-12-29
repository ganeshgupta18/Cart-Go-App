const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Product = require('./models/Product');
const connectDB = require('./config/db');

dotenv.config();

const importData = async () => {
  try {
    await connectDB();
    await User.deleteMany();
    await Product.deleteMany();

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('adming@18', salt);

    await User.create({
      name: 'Admin Ganesh',
      email: 'ganesh739825@gmail.com',
      password: hashedPassword,
      role: 'admin',
      isVerified: true
    });

    const products = [
      // ==================== ELECTRONICS (10) ====================
      {
        name: 'Wireless Noise-Cancelling Headphones',
        description: 'Immersive studio-grade sound with hybrid active noise cancellation and 35-hour battery life.',
        price: 299.99,
        category: 'Electronics',
        stock: 18,
        imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80',
        ratings: 4.8,
        numReviews: 42,
        discount: 10
      },
      {
        name: 'Professional DSLR Camera',
        description: '24.2MP full-frame sensor with 4K UHD video recording, fast dual-pixel autofocus, and weather sealing.',
        price: 1199.99,
        category: 'Electronics',
        stock: 8,
        imageUrl: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80',
        ratings: 4.9,
        numReviews: 50,
        discount: 5
      },
      {
        name: 'Ultra-Slim 15" Pro Laptop',
        description: 'Powerful 10-core processor, 16GB RAM, 512GB NVMe SSD, and vibrant Retina-class IPS display.',
        price: 1349.00,
        category: 'Electronics',
        stock: 12,
        imageUrl: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80',
        ratings: 4.7,
        numReviews: 64,
        discount: 8
      },
      {
        name: 'Smartwatch Series X',
        description: 'AMOLED always-on display, heart rate & SpO2 tracking, GPS, and 7-day battery performance.',
        price: 249.50,
        category: 'Electronics',
        stock: 25,
        imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80',
        ratings: 4.6,
        numReviews: 38,
        discount: 12
      },
      {
        name: 'Mechanical RGB Gaming Keyboard',
        description: 'Hot-swappable tactile switches, per-key customizable RGB lighting, and aircraft-grade aluminum frame.',
        price: 129.99,
        category: 'Electronics',
        stock: 32,
        imageUrl: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=80',
        ratings: 4.7,
        numReviews: 29,
        discount: 0
      },
      {
        name: 'Portable Bluetooth Speaker',
        description: '360-degree deep bass audio, IP67 waterproof rating, and 20 hours of continuous playtime.',
        price: 89.99,
        category: 'Electronics',
        stock: 40,
        imageUrl: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=80',
        ratings: 4.5,
        numReviews: 53,
        discount: 15
      },
      {
        name: '4K Ultra HD Smart Monitor 27"',
        description: 'Crisp 3840x2160 IPS panel with USB-C 65W power delivery, HDR10 support, and ergonomic stand.',
        price: 449.00,
        category: 'Electronics',
        stock: 14,
        imageUrl: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=900&q=80',
        ratings: 4.8,
        numReviews: 21,
        discount: 10
      },
      {
        name: 'True Wireless Earbuds Pro',
        description: 'Compact charging case, spatial audio, transparency mode, and crystal-clear call quality.',
        price: 159.00,
        category: 'Electronics',
        stock: 45,
        imageUrl: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=900&q=80',
        ratings: 4.6,
        numReviews: 77,
        discount: 0
      },
      {
        name: 'Wireless Ergonomic Mouse',
        description: 'Precision 4000 DPI optical sensor, silent clicks, and multi-device Bluetooth connectivity.',
        price: 59.99,
        category: 'Electronics',
        stock: 60,
        imageUrl: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=900&q=80',
        ratings: 4.4,
        numReviews: 34,
        discount: 5
      },
      {
        name: 'Smart Home Security Camera',
        description: '2K night vision, AI motion detection, two-way audio, and encrypted cloud/SD storage.',
        price: 79.99,
        category: 'Electronics',
        stock: 28,
        imageUrl: 'https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?auto=format&fit=crop&w=900&q=80',
        ratings: 4.5,
        numReviews: 19,
        discount: 10
      },

      // ==================== FURNITURE (10) ====================
      {
        name: 'Minimalist Modern Chair',
        description: 'Sculpted ergonomic seat with solid oak legs, perfect for contemporary dining or living spaces.',
        price: 150.00,
        category: 'Furniture',
        stock: 30,
        imageUrl: 'https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&w=900&q=80',
        ratings: 4.5,
        numReviews: 22,
        discount: 0
      },
      {
        name: 'Scandinavian 3-Seater Sofa',
        description: 'Plush linen upholstery with kiln-dried hardwood frame and deep supportive cushions.',
        price: 899.00,
        category: 'Furniture',
        stock: 7,
        imageUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80',
        ratings: 4.9,
        numReviews: 41,
        discount: 12
      },
      {
        name: 'Solid Walnut Coffee Table',
        description: 'Hand-finished walnut veneer tabletop with sleek matte black steel hairpin legs.',
        price: 279.00,
        category: 'Furniture',
        stock: 16,
        imageUrl: 'https://images.unsplash.com/photo-1532372320572-cda25653a26d?auto=format&fit=crop&w=900&q=80',
        ratings: 4.7,
        numReviews: 18,
        discount: 5
      },
      {
        name: 'Ergonomic Mesh Office Chair',
        description: 'Adjustable lumbar support, breathable mesh backrest, and smooth-rolling 360° casters.',
        price: 329.00,
        category: 'Furniture',
        stock: 20,
        imageUrl: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?auto=format&fit=crop&w=900&q=80',
        ratings: 4.8,
        numReviews: 55,
        discount: 10
      },
      {
        name: 'Industrial 5-Tier Bookshelf',
        description: 'Rustic engineered wood shelves paired with a sturdy powder-coated iron frame.',
        price: 189.99,
        category: 'Furniture',
        stock: 19,
        imageUrl: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?auto=format&fit=crop&w=900&q=80',
        ratings: 4.6,
        numReviews: 27,
        discount: 0
      },
      {
        name: 'Queen Upholstered Platform Bed',
        description: 'Tufted headboard in charcoal fabric with slatted support—no box spring required.',
        price: 649.00,
        category: 'Furniture',
        stock: 9,
        imageUrl: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80',
        ratings: 4.7,
        numReviews: 31,
        discount: 15
      },
      {
        name: 'Mid-Century Oak Dining Table',
        description: 'Seats up to 6 comfortably with tapered solid wood legs and stain-resistant finish.',
        price: 549.00,
        category: 'Furniture',
        stock: 11,
        imageUrl: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=900&q=80',
        ratings: 4.8,
        numReviews: 16,
        discount: 8
      },
      {
        name: 'Velvet Accent Lounge Chair',
        description: 'Rich emerald velvet upholstery with gold-plated legs for a luxurious living room statement.',
        price: 299.00,
        category: 'Furniture',
        stock: 14,
        imageUrl: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=900&q=80',
        ratings: 4.6,
        numReviews: 24,
        discount: 10
      },
      {
        name: 'Minimalist Bedside Nightstand',
        description: 'Two soft-close drawers with brushed brass handles and spacious top surface.',
        price: 139.00,
        category: 'Furniture',
        stock: 25,
        imageUrl: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=900&q=80',
        ratings: 4.4,
        numReviews: 14,
        discount: 0
      },
      {
        name: 'Standing Height-Adjustable Desk',
        description: 'Dual-motor electric sit-stand desk with memory presets and cable management tray.',
        price: 479.00,
        category: 'Furniture',
        stock: 13,
        imageUrl: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=900&q=80',
        ratings: 4.9,
        numReviews: 46,
        discount: 10
      },

      // ==================== CLOTHING (10) ====================
      {
        name: 'Classic White Sneakers',
        description: 'Versatile low-top leather sneakers with cushioned insole—a staple for any casual outfit.',
        price: 85.00,
        category: 'Clothing',
        stock: 50,
        imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
        ratings: 4.5,
        numReviews: 89,
        discount: 0
      },
      {
        name: 'Tailored Slim-Fit Denim Jacket',
        description: '100% organic cotton selvedge denim with vintage wash and classic copper hardware.',
        price: 119.00,
        category: 'Clothing',
        stock: 35,
        imageUrl: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=900&q=80',
        ratings: 4.7,
        numReviews: 43,
        discount: 10
      },
      {
        name: 'Heavyweight Cotton Hoodie',
        description: 'Ultra-soft brushed fleece interior, relaxed fit, and double-lined hood for everyday warmth.',
        price: 68.00,
        category: 'Clothing',
        stock: 60,
        imageUrl: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=80',
        ratings: 4.8,
        numReviews: 71,
        discount: 5
      },
      {
        name: 'Merino Wool Crewneck Sweater',
        description: 'Breathable, itch-free 100% fine merino wool knit ideal for layering in any season.',
        price: 95.00,
        category: 'Clothing',
        stock: 28,
        imageUrl: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=900&q=80',
        ratings: 4.6,
        numReviews: 30,
        discount: 0
      },
      {
        name: 'Stretch Chino Trousers',
        description: 'Modern tapered fit crafted from breathable cotton twill with subtle stretch for all-day comfort.',
        price: 74.99,
        category: 'Clothing',
        stock: 42,
        imageUrl: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=900&q=80',
        ratings: 4.5,
        numReviews: 37,
        discount: 10
      },
      {
        name: 'Waterproof Trench Coat',
        description: 'Windproof and water-repellent gabardine shell with classic belted waist and storm flap.',
        price: 189.00,
        category: 'Clothing',
        stock: 18,
        imageUrl: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=80',
        ratings: 4.8,
        numReviews: 26,
        discount: 15
      },
      {
        name: 'Essential Organic Cotton Tee',
        description: 'Pre-shrunk 220gsm combed cotton t-shirt with reinforced collar and clean minimalist cut.',
        price: 29.99,
        category: 'Clothing',
        stock: 100,
        imageUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80',
        ratings: 4.7,
        numReviews: 112,
        discount: 0
      },
      {
        name: 'Athletic Running Shorts',
        description: 'Lightweight moisture-wicking fabric with built-in liner and zippered phone pocket.',
        price: 42.00,
        category: 'Clothing',
        stock: 55,
        imageUrl: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=900&q=80',
        ratings: 4.4,
        numReviews: 28,
        discount: 10
      },
      {
        name: 'Leather Chelsea Boots',
        description: 'Full-grain calfskin leather upper with elastic side gussets and Goodyear-welted sole.',
        price: 175.00,
        category: 'Clothing',
        stock: 22,
        imageUrl: 'https://images.unsplash.com/photo-1638247025967-b4e38f787b76?auto=format&fit=crop&w=900&q=80',
        ratings: 4.9,
        numReviews: 48,
        discount: 8
      },
      {
        name: 'Polarized Aviator Sunglasses',
        description: 'UV400 polarized lenses with lightweight titanium frame and anti-reflective coating.',
        price: 65.00,
        category: 'Clothing',
        stock: 40,
        imageUrl: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=80',
        ratings: 4.6,
        numReviews: 39,
        discount: 5
      }
    ];

    await Product.insertMany(products);

    console.log('✅ Data Imported Successfully! (30 products: 10 Electronics, 10 Furniture, 10 Clothing)');
    process.exit();
  } catch (error) {
    console.error(`❌ Error with data import: ${error.message}`);
    process.exit(1);
  }
};

importData();
