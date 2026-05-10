// ============================================
// GazFazt - Rutas de Wallet
// ============================================
const express = require('express');
const router = express.Router();
const { getBalance, recharge, pay, getHistory } = require('../controllers/walletController');
const authMiddleware = require('../middleware/auth');

// Todas las rutas de wallet requieren autenticación
router.use(authMiddleware);

// GET /api/wallet/balance - Obtener saldo
router.get('/balance', getBalance);

// POST /api/wallet/recharge - Recargar saldo
router.post('/recharge', recharge);

// POST /api/wallet/pay - Pagar combustible
router.post('/pay', pay);

// GET /api/wallet/history - Historial de transacciones
router.get('/history', getHistory);

module.exports = router;
