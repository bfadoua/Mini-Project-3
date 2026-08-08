import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './dbConnect.js';
import { submitForm } from './app/controllers/formController.js'; // Import the controller

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
connectDB();

// Define the API route and link it to the controller
app.post('/api/form', submitForm);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});