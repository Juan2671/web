// ============================================
// GazFazt - Modelo de Transacción
// Operaciones CRUD para la tabla transactions
// ============================================
const pool = require('../config/database');
const { v4: uuidv4 } = require('uuid');

class TransactionModel {
  /**
   * Crear una nueva transacción
   */
  static async create({ userId, type, amount, description }) {
    const transactionCode = `TXN-${Date.now()}-${uuidv4().split('-')[0].toUpperCase()}`;

    const [result] = await pool.execute(
      'INSERT INTO transactions (user_id, type, amount, description, transaction_code) VALUES (?, ?, ?, ?, ?)',
      [userId, type, amount, description, transactionCode]
    );

    return {
      id: result.insertId,
      userId,
      type,
      amount,
      description,
      transactionCode,
      createdAt: new Date()
    };
  }

  /**
   * Obtener historial de transacciones de un usuario
   */
  static async getByUserId(userId, limit = 50) {
    const [rows] = await pool.execute(
      'SELECT * FROM transactions WHERE user_id = ? ORDER BY created_at DESC LIMIT ?',
      [userId, limit]
    );
    return rows;
  }

  /**
   * Obtener una transacción por ID
   */
  static async findById(id) {
    const [rows] = await pool.execute('SELECT * FROM transactions WHERE id = ?', [id]);
    return rows[0] || null;
  }
}

module.exports = TransactionModel;
