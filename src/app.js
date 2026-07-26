import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import mailRoutes from './routes/mail.routes.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();

app.use(helmet());
app.use(cors({ origin: 'https://app.quickdesk.tech' }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/health', (req, res) => {
  res.json({ message: 'ok' });
});

app.get('/', (req, res) => {
  res.json({ message: 'Welcome to QuickDesk API' });
});

app.use('/api/v1/mail', mailRoutes);

app.use(errorHandler);

export default app;
