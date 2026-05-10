// ============================================
// GazFazt - Controlador de Usuarios
// Maneja perfil y actualización de datos
// ============================================
const UserModel = require('../models/User');

/**
 * Obtener perfil del usuario autenticado
 * GET /api/users/profile
 */
const getProfile = async (req, res, next) => {
  try {
    const user = await UserModel.findById(req.user.id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Usuario no encontrado.'
      });
    }

    res.json({
      success: true,
      data: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        balance: parseFloat(user.balance),
        qrCode: user.qr_code,
        avatar: user.avatar,
        createdAt: user.created_at
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Actualizar datos del usuario
 * PUT /api/users/update
 */
const updateProfile = async (req, res, next) => {
  try {
    const { name, phone, avatar } = req.body;

    const updatedUser = await UserModel.update(req.user.id, { name, phone, avatar });
    if (!updatedUser) {
      return res.status(400).json({
        success: false,
        message: 'No se proporcionaron datos para actualizar.'
      });
    }

    res.json({
      success: true,
      message: 'Perfil actualizado exitosamente.',
      data: {
        id: updatedUser.id,
        name: updatedUser.name,
        email: updatedUser.email,
        phone: updatedUser.phone,
        balance: parseFloat(updatedUser.balance),
        qrCode: updatedUser.qr_code,
        avatar: updatedUser.avatar
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getProfile, updateProfile };
