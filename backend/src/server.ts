import express, { Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import { errorHandler, notFound } from './middlewares/errorHandler';

// Routes
import authRoutes from './routes/authRoutes';
import sitesRoutes from './routes/sitesRoutes';
import commentsRoutes from './routes/commentsRoutes';

dotenv.config();

const app: Application = express();
const PORT = process.env.PORT || 5000;

// ✅✅✅ AJOUTER CETTE LIGNE (Trust Proxy pour récupérer la vraie IP) ✅✅✅
app.set('trust proxy', true);

// CORS - Configuration conditionnelle
app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? process.env.FRONTEND_URL 
    : true, // En dev, accepter tous les origins
  credentials: true,
}));

// Parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Sécurité
app.use(helmet({
  crossOriginResourcePolicy: { policy: "cross-origin" }
}));

// Routes
app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'API fonctionnelle',
    timestamp: new Date().toISOString(),
    env: process.env.NODE_ENV || 'development'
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
  console.log('\n╔════════════════════════════════════════╗');
  console.log('║  🚀 SERVEUR BACKEND                    ║');
  console.log('╠════════════════════════════════════════╣');
  console.log(`║  Environment: ${process.env.NODE_ENV || 'development'}     `);
  console.log(`║  Port: ${PORT}                          `);
  if (process.env.NODE_ENV !== 'production') {
    console.log('║  Proxy Vite: localhost:8081 → :5000    ║');
  }
  console.log('╚════════════════════════════════════════╝\n');
});

export default app;