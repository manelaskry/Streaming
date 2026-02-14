import express, { Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import { errorHandler, notFound } from './middlewares/errorHandler';
import { apiLimiter } from './middlewares/rateLimiter';

// Routes
import authRoutes from './routes/authRoutes';
import sitesRoutes from './routes/sitesRoutes';
import commentsRoutes from './routes/commentsRoutes';

dotenv.config();

const app: Application = express();
const PORT = process.env.PORT || 5000;

// Sécurité
app.use(helmet());

// CORS Configuration - Allow multiple origins
const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:8081',
  'http://localhost:3000',
  process.env.FRONTEND_URL
].filter(Boolean);

app.use(cors({
  origin: function (origin, callback) {
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);
    
    if (allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
}));

// Parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Rate limiting
app.use('/api/', apiLimiter);

// Routes
app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'API fonctionnelle',
    timestamp: new Date().toISOString()
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/sites', sitesRoutes);
app.use('/api/comments', commentsRoutes);

// Erreurs
app.use(notFound);
app.use(errorHandler);

// Démarrage
app.listen(PORT, () => {
  console.log('╔════════════════════════════════════════╗');
  console.log('║  🚀 SERVEUR DÉMARRÉ                    ║');
  console.log('╠════════════════════════════════════════╣');
  console.log(`║  Port: ${PORT}                          ║`);
  console.log(`║  URL: http://localhost:${PORT}          ║`);
  console.log('║  CORS: Multiple origins allowed        ║');
  console.log('╚════════════════════════════════════════╝');
});

export default app;