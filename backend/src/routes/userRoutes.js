// ============================================
// GazFazt - Rutas de Usuarios
// ============================================
const express = require('express');
const router = express.Router();
const { getProfile, updateProfile } = require('../controllers/userController');
const authMiddleware = require('../middleware/auth');

// GET /api/users/profile - Obtener perfil (protegida)
router.get('/profile', authMiddleware, getProfile);

// PUT /api/users/update - Actualizar perfil (protegida)
router.put('/update', authMiddleware, updateProfile);

module.exports = router;
