const { pool } = require('../config/db');

class UserRepository {
  async findByEmail(email) {
    const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    return result.rows[0] || null;
  }

  async findById(id) {
    const result = await pool.query(
      'SELECT id, name, email, role, phone FROM users WHERE id = $1',
      [id]
    );
    return result.rows[0] || null;
  }

  async create(user) {
    const result = await pool.query(
      `INSERT INTO users (name, email, password, role, phone)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, name, email, role, phone`,
      [user.name, user.email, user.password, user.role, user.phone]
    );
    return result.rows[0];
  }

  async listClients() {
    const result = await pool.query(
      `SELECT id, name, email, role, phone
       FROM users
       WHERE role = 'client'
       ORDER BY name ASC`
    );
    return result.rows;
  }
}

module.exports = new UserRepository();