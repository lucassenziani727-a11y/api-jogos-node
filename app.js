import express from 'express'
import jogoRoutes from './src/routes/jogoRoutes.js';
import devRoutes from './src/routes/devRoutes.js';

const app = express();

app.use(express.json());

app.use(jogoRoutes);
app.use(devRoutes);

export default app