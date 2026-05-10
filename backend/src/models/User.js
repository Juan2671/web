// ============================================
// GazFazt - Modelo de Usuario
// Operaciones CRUD para la tabla users
// ============================================
const pool = require('../config/database');
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');

class UserModel {
  /**
   * Crear un nuevo usuario
   */
  static async create({ name, email, phone, password }) {
    const hashedPassword = await bcrypt.hash(password, 12);
    const qrCode = `GZF-${uuidv4().split('-')[0].toUpperCase()}`;

    const [result] = await pool.execute(
      'INSERT INTO users (name, email, phone, password, qr_code, balance) VALUES (?, ?, ?, ?, ?, ?)',
      [name, email, phone || null, hashedPassword, qrCode, 0.00]
    );

    return { id: result.insertId, name, email, phone, qrCode, balance: 0.00 };
  }

  /**
   * Buscar usuario por email
   */
  static async findByEmail(email) {
    const [rows] = await pool.execute('SELECT * FROM users WHERE email = ?', [email]);
    return rows[0] || null;
  }

  /**
   * Buscar usuario por ID
   */
  static async findById(id) {
    const [rows] = await pool.execute(
      'SELECT id, name, email, phone, balance, qr_code, avatar, created_at FROM users WHERE id = ?',
      [id]
    );
    return rows[0] || null;
  }

  /**
   * Actualizar datos del usuario
   */
  static async update(id, { name, phone, avatar }) {
    const fields = [];
    const values = [];

    if (name) { fields.push('name = ?'); values.push(name); }
    if (phone) { fields.push('phone = ?'); values.push(phone); }
    if (avatar) { fields.push('avatar = ?'); values.push(avatar); }

    if (fields.length === 0) return null;

    values.push(id);
    await pool.execute(`UPDATE users SET ${fields.join(', ')} WHERE id = ?`, values);

    return this.findById(id);
  }

  /**
   * Actualizar saldo del usuario
   */
  static async updateBalance(id, amount) {
    await pool.execute('UPDATE users SET balance = balance + ? WHERE id = ?', [amount, id]);
    return this.findById(id);
  }

  /**
   * Obtener saldo actual
   */
  static async getBalance(id) {
    const [rows] = await pool.execute('SELECT balance FROM users WHERE id = ?', [id]);
    return rows[0] ? parseFloat(rows[0].balance) : 0;
  }
}

module.exports = UserModel;
