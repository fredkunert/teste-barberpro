const { pool } = require('../config/db');

class ServiceRepository {
  async create(service) {
    const result = await pool.query(
      `INSERT INTO services (name, price, duration_minutes, description, created_by)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [service.name, service.price, service.duration_minutes, service.description, service.created_by]
    );

    return result.rows[0];
  }

  async update(id, service) {
    const result = await pool.query(
      `UPDATE services
       SET name = $1, price = $2, duration_minutes = $3, description = $4
       WHERE id = $5
       RETURNING *`,
      [service.name, service.price, service.duration_minutes, service.description, id]
    );

    return result.rows[0] || null;
  }

  async delete(id) {
    const result = await pool.query('DELETE FROM services WHERE id = $1', [id]);
    return result.rowCount > 0;
  }

  async findById(id) {
    const result = await pool.query('SELECT * FROM services WHERE id = $1', [id]);
    return result.rows[0] || null;
  }

  async findAll(search = '') {
    const term = `%${search}%`;
    const result = await pool.query(
      `SELECT s.*, u.name AS created_by_name
       FROM services s
       INNER JOIN users u ON u.id = s.created_by
       WHERE s.name ILIKE $1 OR s.description ILIKE $2
       ORDER BY s.name ASC`,
      [term, term]
    );
    return result.rows;
  }
}

module.exports = new ServiceRepository();