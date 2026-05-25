import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Schulnetz MERN Backend is running! 🚀' });
});

app.get('/hemant', (req, res) => {
  res.json({ message: "Oh Yeh its running"});
})

app.get('/api/test', (req, res) => {
  res.json({ 
    message: 'Backend API is working',
    mongoURI: process.env.MONGO_URI ? 'Mongo URI is set' : 'Mongo URI not set'
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
