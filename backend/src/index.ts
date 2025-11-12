import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes';
import quoteRoutes from './routes/quoteRoutes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/auth', authRoutes);
app.use('/quotes', quoteRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Quotes API is running' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
