import express from 'express';
import cors from 'cors';
import axios from 'axios';
import { ClerkExpressRequireAuth } from '@clerk/clerk-sdk-node';
import authRoutes from './routes/authRoutes';
import analysisRoutes from './routes/analysisRoutes';
import { scheduleRssProcessing } from './jobs/rssJobs';
import { Server } from 'http';
import { initSocketService } from './services/socketService';

const app = express();
const port = process.env.PORT || 3000;
const server = new Server(app);

initSocketService(server);

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/analysis', analysisRoutes);

app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'OK' });
});

app.get('/api/health/ai', async (req, res) => {
  try {
    const response = await axios.get(`${process.env.AI_SERVICE_URL || 'http://localhost:8000'}/health`);
    res.status(200).json(response.data);
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'AI service is down' });
  }
});

app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err.stack);
  res.status(401).send('Unauthenticated!');
});

server.listen(port, () => {
  console.log(`Server is running on port ${port}`);
  scheduleRssProcessing();
});
