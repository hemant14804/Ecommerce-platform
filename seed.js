import dotenv from "dotenv";
import dns from "dns";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import connectDB from "./db/index.js";
import User from "./model/User.js";
import Product from "./model/product.js";
import Order from "./model/order.js";

dns.setServers(["1.1.1.1", "1.0.0.1"]);

dotenv.config({
  path: "./.env",
});

const seedUsers = [
  {
    name: "Admin User",
    email: "admin@example.com",
    password: "password123",
    role: "admin",
    verified: true,
  },
  {
    name: "Aarav Sharma",
    email: "aarav@example.com",
    password: "password123",
    role: "user",
    verified: true,
  },
  {
    name: "Priya Verma",
    email: "priya@example.com",
    password: "password123",
    role: "user",
    verified: true,
  },
  {
    name: "Rohan Patel",
    email: "rohan@example.com",
    password: "password123",
    role: "user",
    verified: true,
  },
  {
    name: "Ananya Iyer",
    email: "ananya@example.com",
    password: "password123",
    role: "user",
    verified: true,
  },
];

const seedProducts = [
  {
    name: "Wireless Noise-Cancelling Headphones",
    description: "Over-ear Bluetooth headphones with active noise cancellation and 30-hour battery life.",
    price: 4999,
    category: "Electronics",
    stock: 25,
    imageUrl: "https://placehold.co/600x400?text=Headphones",
    rating: 4.5,
    numReviews: 42,
  },
  {
    name: "Mechanical Gaming Keyboard",
    description: "RGB backlit mechanical keyboard with tactile switches and detachable USB-C cable.",
    price: 3299,
    category: "Electronics",
    stock: 18,
    imageUrl: "https://placehold.co/600x400?text=Keyboard",
    rating: 4.7,
    numReviews: 31,
  },
  {
    name: "Smart Fitness Watch",
    description: "Water-resistant smartwatch with heart-rate monitor, SpO2 tracking, and sleep analysis.",
    price: 2799,
    category: "Electronics",
    stock: 40,
    imageUrl: "https://placehold.co/600x400?text=Smart+Watch",
    rating: 4.3,
    numReviews: 58,
  },
  {
    name: "Running Sneakers",
    description: "Lightweight breathable mesh running shoes with cushioned EVA midsole.",
    price: 2499,
    category: "Footwear",
    stock: 30,
    imageUrl: "https://placehold.co/600x400?text=Sneakers",
    rating: 4.4,
    numReviews: 27,
  },
  {
    name: "Classic Leather Wallet",
    description: "Slim bifold genuine leather wallet with RFID protection and 6 card slots.",
    price: 899,
    category: "Accessories",
    stock: 60,
    imageUrl: "https://placehold.co/600x400?text=Wallet",
    rating: 4.2,
    numReviews: 19,
  },
  {
    name: "Stainless Steel Water Bottle",
    description: "Double-wall insulated 1L flask that keeps drinks cold for 24 hours or hot for 12 hours.",
    price: 699,
    category: "Home & Kitchen",
    stock: 80,
    imageUrl: "https://placehold.co/600x400?text=Water+Bottle",
    rating: 4.6,
    numReviews: 64,
  },
  {
    name: "Laptop Backpack 25L",
    description: "Water-resistant travel and work backpack with padded 16-inch laptop compartment.",
    price: 1899,
    category: "Accessories",
    stock: 22,
    imageUrl: "https://placehold.co/600x400?text=Backpack",
    rating: 4.5,
    numReviews: 35,
  },
  {
    name: "Yoga Mat 6mm",
    description: "Non-slip eco-friendly TPE yoga mat with alignment lines and carrying strap.",
    price: 999,
    category: "Fitness",
    stock: 45,
    imageUrl: "https://placehold.co/600x400?text=Yoga+Mat",
    rating: 4.1,
    numReviews: 22,
  },
];

const seedDatabase = async () => {
  await connectDB();

  // Seed users (skip if email already exists)
  const usersByEmail = {};
  let usersCreated = 0;

  for (const userData of seedUsers) {
    let user = await User.findOne({ email: userData.email });
    if (!user) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(userData.password, salt);
      user = await User.create({
        ...userData,
        password: hashedPassword,
      });
      usersCreated++;
    }
    usersByEmail[user.email] = user;
  }

  // Seed products (skip if name already exists)
  const productsByName = {};
  let productsCreated = 0;

  for (const productData of seedProducts) {
    let product = await Product.findOne({ name: productData.name });
    if (!product) {
      product = await Product.create(productData);
      productsCreated++;
    }
    productsByName[product.name] = product;
  }

  // Build sample orders referencing seeded users and products
  const buildOrder = (email, items, address, status, paymentId) => {
    const products = items.map(({ name, quantity }) => ({
      product: productsByName[name]._id,
      quantity,
    }));
    const totalAmount = items.reduce(
      (sum, { name, quantity }) => sum + productsByName[name].price * quantity,
      0
    );

    return {
      user: usersByEmail[email]._id,
      products,
      totalAmount,
      address,
      status,
      paymentId,
    };
  };

  const sampleOrders = [
    buildOrder(
      "aarav@example.com",
      [
        { name: "Wireless Noise-Cancelling Headphones", quantity: 1 },
        { name: "Stainless Steel Water Bottle", quantity: 2 },
      ],
      "42 MG Road, Bengaluru, Karnataka 560001",
      "delivered",
      "pay_seed_1001"
    ),
    buildOrder(
      "priya@example.com",
      [
        { name: "Mechanical Gaming Keyboard", quantity: 1 },
        { name: "Classic Leather Wallet", quantity: 1 },
      ],
      "18 Connaught Place, New Delhi 110001",
      "shipped",
      "pay_seed_1002"
    ),
    buildOrder(
      "rohan@example.com",
      [
        { name: "Running Sneakers", quantity: 1 },
        { name: "Yoga Mat 6mm", quantity: 1 },
      ],
      "75 Baner Road, Pune, Maharashtra 411045",
      "processing",
      "pay_seed_1003"
    ),
    buildOrder(
      "ananya@example.com",
      [
        { name: "Smart Fitness Watch", quantity: 1 },
        { name: "Laptop Backpack 25L", quantity: 1 },
      ],
      "9 Anna Nagar, Chennai, Tamil Nadu 600040",
      "pending",
      "pay_seed_1004"
    ),
    buildOrder(
      "aarav@example.com",
      [{ name: "Laptop Backpack 25L", quantity: 2 }],
      "42 MG Road, Bengaluru, Karnataka 560001",
      "delivered",
      "pay_seed_1005"
    ),
  ];

  // Seed orders (skip if paymentId already exists)
  let ordersCreated = 0;

  for (const orderData of sampleOrders) {
    const existingOrder = await Order.findOne({ paymentId: orderData.paymentId });
    if (!existingOrder) {
      await Order.create(orderData);
      ordersCreated++;
    }
  }

  console.log(
    `Seeding complete: ${usersCreated} users, ${productsCreated} products, ${ordersCreated} orders created.`
  );
  console.log("\nSeeded login credentials:");
  console.table(
    seedUsers.map(({ name, email, password, role }) => ({
      name,
      email,
      password,
      role,
    }))
  );
};

seedDatabase()
  .catch((error) => {
    console.error("Error seeding database:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.connection.close();
  });
