// ============================================
// GazFazt - Aplicación Principal (Express)
// Punto de entrada del servidor backend
// ============================================
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const errorHandler = require('./middleware/errorHandler');

// Importar rutas
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const walletRoutes = require('./routes/walletRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// ============================================
// Middlewares globales
// ============================================
app.use(cors({
  origin: ['http://localhost:4200', 'http://localhost:4300'],
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ============================================
// Rutas de la API
// ============================================
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/wallet', walletRoutes);

// Ruta de health check
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'GazFazt API está funcionando correctamente.',
    timestamp: new Date().toISOString()
  });
});

// Ruta 404
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: `Ruta ${req.originalUrl} no encontrada.`
  });
});

// ============================================
// Manejo de errores global
// ============================================
app.use(errorHandler);

// ============================================
// Iniciar servidor
// ============================================
app.listen(PORT, () => {
  console.log('='.repeat(50));
  console.log('🚀 GazFazt Backend API');
  console.log(`📡 Servidor corriendo en: http://localhost:${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
  console.log('='.repeat(50));
});

module.exports = app;
