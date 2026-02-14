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

// ✅ CORS SIMPLE (le proxy Vite gère tout)
app.use(cors({
  origin: true,  // ← Accepter tous les origins (proxy local uniquement)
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

// Rate limiting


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
  console.log('\n╔════════════════════════════════════════╗');
  console.log('║  🚀 SERVEUR BACKEND                    ║');
  console.log('╠════════════════════════════════════════╣');
  console.log(`║  Port: ${PORT}                          `);
  console.log('║  Proxy Vite: localhost:8081 → :5000    ║');
  console.log('╚════════════════════════════════════════╝\n');
});

export default app;