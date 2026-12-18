
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import { connectDB } from './config/db.js';
import sensorRoutes from './routes/sensorRoutes.js';

dotenv.config();

const app = express();

app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000'
}));

app.use(express.json({ limit: '20kb' }));

app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'JalMitra API is running',
    state: 'Karnataka'
  });
});

app.use('/api', sensorRoutes);

const PORT = process.env.PORT || 5000;

async function startServer() {
  await connectDB();

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`JalMitra API running on port ${PORT}`);
  });
}

startServer();
