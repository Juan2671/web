// ============================================
// GazFazt - Controlador de Wallet
// Maneja saldo, recargas, pagos e historial
// ============================================
const UserModel = require('../models/User');
const TransactionModel = require('../models/Transaction');

/**
 * Obtener saldo del usuario
 * GET /api/wallet/balance
 */
const getBalance = async (req, res, next) => {
  try {
    const balance = await UserModel.getBalance(req.user.id);

    res.json({
      success: true,
      data: { balance }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Recargar saldo
 * POST /api/wallet/recharge
 */
const recharge = async (req, res, next) => {
  try {
    const { amount } = req.body;

    // Validaciones
    if (!amount || amount <= 0) {
      return res.status(400).json({
        success: false,
        message: 'El monto debe ser mayor a 0.'
      });
    }

    if (amount > 10000) {
      return res.status(400).json({
        success: false,
        message: 'El monto máximo de recarga es $10,000.'
      });
    }

    // Actualizar saldo
    const user = await UserModel.updateBalance(req.user.id, amount);

    // Registrar transacción
    const transaction = await TransactionModel.create({
      userId: req.user.id,
      type: 'recharge',
      amount,
      description: `Recarga de saldo por $${amount.toFixed(2)}`
    });

    res.json({
      success: true,
      message: `Recarga de $${amount.toFixed(2)} exitosa.`,
      data: {
        balance: parseFloat(user.balance),
        transaction
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Pagar combustible
 * POST /api/wallet/pay
 */
const pay = async (req, res, next) => {
  try {
    const { amount, fuelType } = req.body;

    // Validaciones
    if (!amount || amount <= 0) {
      return res.status(400).json({
        success: false,
        message: 'El monto debe ser mayor a 0.'
      });
    }

    // Verificar saldo suficiente
    const currentBalance = await UserModel.getBalance(req.user.id);
    if (currentBalance < amount) {
      return res.status(400).json({
        success: false,
        message: 'Saldo insuficiente para realizar el pago.'
      });
    }

    // Descontar saldo
    const user = await UserModel.updateBalance(req.user.id, -amount);

    // Registrar transacción
    const description = fuelType 
      ? `Pago de combustible (${fuelType}) por $${amount.toFixed(2)}`
      : `Pago de combustible por $${amount.toFixed(2)}`;

    const transaction = await TransactionModel.create({
      userId: req.user.id,
      type: 'payment',
      amount,
      description
    });

    res.json({
      success: true,
      message: 'Pago realizado exitosamente.',
      data: {
        balance: parseFloat(user.balance),
        transaction
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Obtener historial de transacciones
 * GET /api/wallet/history
 */
const getHistory = async (req, res, next) => {
  try {
    const transactions = await TransactionModel.getByUserId(req.user.id);

    res.json({
      success: true,
      data: transactions
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getBalance, recharge, pay, getHistory };
