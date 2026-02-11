import express from 'express';
import dotenv from 'dotenv';
import connectDB from './db/db.js';
import Product from './models/productModel.js'


dotenv.config();
console.log("MONGO_URI loaded?", !!process.env.MONGO_URI);
console.log("ENV keys:", Object.keys(process.env).filter(k => k.includes("MONGO")));
connectDB();

 
const app = express();
const PORT = process.env.PORT || 3000;
 
app.get('/', (req, res) => {
  res.send('Hello, World!');
} 
); 

app.get('/api/products', async (req, res) => {
  try {
    const products = await Product.find();

    res.json(products);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
});




app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});