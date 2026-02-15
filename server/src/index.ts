import express from 'express';
import cors from 'cors';
import podcastRoutes from './routes/podcasts';

const app = express();
const PORT = process.env.PORT || 0;

app.use(cors());
app.use(express.json());

app.use('/api', podcastRoutes);

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

const server = app.listen(PORT, () => {
  const addr = server.address();
  const port = typeof addr === 'object' && addr ? addr.port : PORT;
  console.log(`PodSkip server running on http://localhost:${port}`);
});
