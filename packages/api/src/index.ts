import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import dotenv from 'dotenv';
import { userRouter } from './presentation/routes/userRoutes';
import { photoRouter } from './presentation/routes/photoRoutes';
import { orderRouter } from './presentation/routes/orderRoutes';
import { errorHandler } from './presentation/middleware/errorHandler';

dotenv.config();

const app = express();

app.use(helmet());
app.use(cors());
app.use(compression());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static('uploads'));

app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use('/api/users', userRouter);
app.use('/api/photos', photoRouter);
app.use('/api/orders', orderRouter);

app.use(errorHandler);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 API server running on port ${PORT}`);
});
