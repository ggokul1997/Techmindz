// import "dotenv/config";         
// import mongoose from "mongoose";
// import Product from "./models/productModel.js";

// const seed = async () => {
//   try {
//     await mongoose.connect(process.env.MONGO_URI);

//     const res = await fetch("https://fakestoreapi.com/products");
//     const data = await res.json();

//     await Product.insertMany(data)
    

//     console.log("Seeded successfully");
//     process.exit();
//   } catch (err) {
//     console.error("Seed error:", err);
//     process.exit(1);
//   }
// };

// seed();

import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "/bcryptjs";
import User from "./models/userModel.js";

const MONGO_URI = process.env.MONGO_URI;

const seedUsers = async () => {
  try {
    await mongoose.connect(MONGO_URI);

    // Clear existing users (optional)
    await User.deleteMany();

    const users = [
      {
        name: "Admin User",
        email: "admin@example.com",
        password: await bcrypt.hash("123456", 10),
      },
      {
        name: "John Doe",
        email: "john@example.com",
        password: await bcrypt.hash("123456", 10),
      },
      {
        name: "Jane Smith",
        email: "jane@example.com",
        password: await bcrypt.hash("123456", 10),
      },
    ];

    await User.insertMany(users);

    console.log("Users seeded successfully");
    process.exit();
  } catch (error) {
    console.error("Seeder error:", error);
    process.exit(1);
  }
};

seedUsers();
