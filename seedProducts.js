/**
 * Seed Script — Populates the database with realistic e-commerce products.
 *
 * Usage:
 *   node seedProducts.js          — Seeds products (skips if DB already has products)
 *   node seedProducts.js --force  — Deletes all existing products and re-seeds
 */

require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("./models/product");

const PRODUCTS = [
  // Electronics
  {
    name: "Sony WH-1000XM5 Wireless Headphones",
    description: "Industry-leading noise canceling headphones with Auto NC Optimizer, crystal clear hands-free calling, and up to 30-hour battery life. Premium comfort with soft-fit leather and lightweight design.",
    price: 348.00,
    category: "Electronics",
    brand: "Sony",
    imageUrl: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=600&h=600&fit=crop",
    stock: 25,
    tags: ["headphones", "wireless", "noise-canceling", "bluetooth"],
  },
  {
    name: 'Apple iPad Air 11" M2 Chip',
    description: "Supercharged by the M2 chip, the new iPad Air features a stunning 11-inch Liquid Retina display, blazing-fast performance, and all-day battery life. Perfect for work, creativity, and entertainment.",
    price: 599.00,
    category: "Electronics",
    brand: "Apple",
    imageUrl: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&h=600&fit=crop",
    stock: 18,
    tags: ["tablet", "ipad", "apple", "m2"],
  },
  {
    name: "Samsung Galaxy S24 Ultra",
    description: "Experience the next level of Galaxy AI. The Galaxy S24 Ultra features a 200MP camera, titanium design, built-in S Pen, and a brilliant 6.8-inch Dynamic AMOLED display.",
    price: 1199.99,
    category: "Electronics",
    brand: "Samsung",
    imageUrl: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&h=600&fit=crop",
    stock: 12,
    tags: ["smartphone", "samsung", "galaxy", "android"],
  },
  {
    name: "Logitech MX Master 3S Mouse",
    description: "Advanced wireless mouse with ultra-fast MagSpeed scroll wheel, ergonomic design, 8K DPI tracking, and USB-C quick charging. Works on any surface including glass.",
    price: 99.99,
    category: "Electronics",
    brand: "Logitech",
    imageUrl: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600&h=600&fit=crop",
    stock: 45,
    tags: ["mouse", "wireless", "ergonomic", "logitech"],
  },
  {
    name: "JBL Charge 5 Portable Speaker",
    description: "Bold JBL Original Pro Sound with an optimized long-excursion driver, separate tweeter, and dual JBL bass radiators. IP67 waterproof and dustproof with 20 hours of playtime.",
    price: 179.95,
    category: "Electronics",
    brand: "JBL",
    imageUrl: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&h=600&fit=crop",
    stock: 30,
    tags: ["speaker", "portable", "bluetooth", "waterproof"],
  },

  // Fashion
  {
    name: "Nike Air Max 270 Running Shoes",
    description: "The Nike Air Max 270 features Nike's biggest heel Air unit yet for a super-soft ride that feels as impossible as it looks. A stretchy inner sleeve and foam midsole provide lasting comfort.",
    price: 150.00,
    category: "Fashion",
    brand: "Nike",
    imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=600&fit=crop",
    stock: 40,
    tags: ["shoes", "sneakers", "nike", "running"],
  },
  {
    name: "Levi's 501 Original Fit Jeans",
    description: "The original blue jean since 1873. The iconic straight fit with a button fly. Sits at waist, regular through thigh and leg. 100% cotton denim with a timeless look.",
    price: 69.50,
    category: "Fashion",
    brand: "Levi's",
    imageUrl: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&h=600&fit=crop",
    stock: 55,
    tags: ["jeans", "denim", "levis", "men"],
  },
  {
    name: "Ray-Ban Aviator Classic Sunglasses",
    description: "Originally designed for U.S. aviators in 1937, the Ray-Ban Aviator Classic is a timeless model that combines great design with exceptional quality. Crystal green lenses with gold frame.",
    price: 163.00,
    category: "Fashion",
    brand: "Ray-Ban",
    imageUrl: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&h=600&fit=crop",
    stock: 22,
    tags: ["sunglasses", "aviator", "rayban", "accessories"],
  },
  {
    name: "Casio G-Shock Digital Watch",
    description: "Shock-resistant structure, 200M water resistance, world time, LED backlight, stopwatch, timer, and alarm. Built tough for the most demanding conditions.",
    price: 99.00,
    category: "Fashion",
    brand: "Casio",
    imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=600&fit=crop",
    stock: 35,
    tags: ["watch", "digital", "casio", "gshock"],
  },

  // Home & Kitchen
  {
    name: "Dyson V15 Detect Cordless Vacuum",
    description: "Dyson's most powerful intelligent cordless vacuum. Laser reveals microscopic dust. Piezo sensor counts and sizes particles, automatically adjusting suction for deep cleaning.",
    price: 749.99,
    category: "Home & Kitchen",
    brand: "Dyson",
    imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&h=600&fit=crop",
    stock: 10,
    tags: ["vacuum", "cordless", "dyson", "cleaning"],
  },
  {
    name: "KitchenAid Artisan Stand Mixer",
    description: "The iconic KitchenAid stand mixer with a 5-quart stainless steel bowl, 10 speeds, and 59-point planetary mixing action. Choose from 10+ optional hub-powered attachments.",
    price: 449.99,
    category: "Home & Kitchen",
    brand: "KitchenAid",
    imageUrl: "https://images.unsplash.com/photo-1594385208974-2f8bb07bdf19?w=600&h=600&fit=crop",
    stock: 8,
    tags: ["mixer", "kitchen", "baking", "appliance"],
  },
  {
    name: "Nespresso Vertuo Next Coffee Machine",
    description: "Brews five cup sizes from espresso to alto using Centrifusion technology. One-touch brewing, automatic blend recognition, and a compact design for any kitchen counter.",
    price: 179.00,
    category: "Home & Kitchen",
    brand: "Nespresso",
    imageUrl: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=600&h=600&fit=crop",
    stock: 20,
    tags: ["coffee", "espresso", "nespresso", "machine"],
  },
  {
    name: "Philips Hue Smart LED Bulb Starter Kit",
    description: "Transform your home with smart lighting. Kit includes 3 color-changing LED bulbs and Hue Bridge. Control via app, voice with Alexa/Google, or set scenes and automations.",
    price: 134.99,
    category: "Home & Kitchen",
    brand: "Philips",
    imageUrl: "https://images.unsplash.com/photo-1507473885765-e6ed057ab6fe?w=600&h=600&fit=crop",
    stock: 28,
    tags: ["smart-home", "led", "lighting", "philips"],
  },

  // Books
  {
    name: "Atomic Habits by James Clear",
    description: "A revolutionary guide to building good habits and breaking bad ones. Learn how tiny changes in behavior can lead to remarkable results. #1 New York Times bestseller.",
    price: 16.99,
    category: "Books",
    brand: "Penguin",
    imageUrl: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600&h=600&fit=crop",
    stock: 100,
    tags: ["book", "self-help", "habits", "bestseller"],
  },
  {
    name: "The Psychology of Money",
    description: "Timeless lessons on wealth, greed, and happiness by Morgan Housel. Doing well with money has little to do with how smart you are and a lot to do with how you behave.",
    price: 14.99,
    category: "Books",
    brand: "Harriman House",
    imageUrl: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600&h=600&fit=crop",
    stock: 80,
    tags: ["book", "finance", "investing", "psychology"],
  },

  // Sports & Outdoors
  {
    name: "Yeti Rambler 30 oz Tumbler",
    description: "Kitchen-grade 18/8 stainless steel with double-wall vacuum insulation keeps your drinks hot or cold. Durable DuraCoat color coating and MagSlider lid for easy sipping.",
    price: 38.00,
    category: "Sports & Outdoors",
    brand: "Yeti",
    imageUrl: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&h=600&fit=crop",
    stock: 60,
    tags: ["tumbler", "insulated", "yeti", "outdoor"],
  },
  {
    name: "Fitbit Charge 6 Fitness Tracker",
    description: "Advanced health and fitness tracker with built-in GPS, heart rate monitoring, sleep tracking, stress management, and 7-day battery life. Google integration for maps and wallet.",
    price: 159.95,
    category: "Sports & Outdoors",
    brand: "Fitbit",
    imageUrl: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=600&h=600&fit=crop",
    stock: 32,
    tags: ["fitness", "tracker", "smartwatch", "fitbit"],
  },
  {
    name: "Coleman Sundome 4-Person Tent",
    description: "Easy 10-minute setup with continuous pole sleeves. WeatherTec system with welded floors, inverted seams, and wind-strong frame. Perfect for family camping.",
    price: 89.99,
    category: "Sports & Outdoors",
    brand: "Coleman",
    imageUrl: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=600&h=600&fit=crop",
    stock: 15,
    tags: ["tent", "camping", "outdoor", "coleman"],
  },

  // Beauty & Personal Care
  {
    name: "Dyson Airwrap Multi-Styler",
    description: "Re-engineered with an enhanced Coanda airflow for easier, faster styling. Curl, wave, smooth, and dry — no extreme heat. Includes six attachments for all hair types.",
    price: 599.99,
    category: "Beauty",
    brand: "Dyson",
    imageUrl: "https://images.unsplash.com/photo-1522338242992-e1a54571e0df?w=600&h=600&fit=crop",
    stock: 7,
    tags: ["haircare", "styler", "dyson", "beauty"],
  },
  {
    name: "La Roche-Posay Anthelios Sunscreen SPF 50",
    description: "Ultra-light, invisible finish sunscreen for face. Broad-spectrum SPF 50 UVA/UVB protection. Cell-Ox Shield antioxidant technology. Fragrance-free, oil-free formula.",
    price: 33.50,
    category: "Beauty",
    brand: "La Roche-Posay",
    imageUrl: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600&h=600&fit=crop",
    stock: 50,
    tags: ["sunscreen", "skincare", "spf", "beauty"],
  },
];

async function seedProducts() {
  const force = process.argv.includes("--force");

  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✓ Connected to MongoDB");

    const existingCount = await Product.countDocuments();

    if (existingCount > 0 && !force) {
      console.log(`⚠ Database already has ${existingCount} products. Use --force to re-seed.`);
      process.exit(0);
    }

    if (force) {
      await Product.deleteMany({});
      console.log("✓ Cleared existing products");
    }

    const created = await Product.insertMany(PRODUCTS);
    console.log(`✓ Successfully seeded ${created.length} products!`);

    console.log("\n--- Seeded Products ---");
    created.forEach((p) => {
      console.log(`  • ${p.name} ($${p.price.toFixed(2)}) [${p.category}]`);
    });

    process.exit(0);
  } catch (error) {
    console.error("✗ Seed failed:", error.message);
    process.exit(1);
  }
}

seedProducts();
