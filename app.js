import express from 'express';
import complaintRoutes from './routes/complaint.routes.js';
import logger from './middleware/logger.middleware.js';

const app = express();

// Middleware
app.use(express.json());
app.use(logger); // App-level logger middleware

// Routes
app.use('/complaints', complaintRoutes);

export default app;
