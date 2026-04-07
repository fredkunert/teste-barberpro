const { pool } = require('../config/db');

class AppointmentRepository {
  async create(appointment) {
    const result = await pool.query(
      `INSERT INTO appointments (
        appointment_date,
        appointment_time,
        status,
        notes,
        client_id,
        service_id,
        created_at
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING *`,
      [
        appointment.appointment_date,
        appointment.appointment_time,
        appointment.status,
        appointment.notes,
        appointment.client_id,
        appointment.service_id,
        appointment.created_at
      ]
    );

    return result.rows[0];
  }

  async update(id, appointment) {
    const result = await pool.query(
      `UPDATE appointments
       SET appointment_date = $1,
           appointment_time = $2,
           status = $3,
           notes = $4,
           service_id = $5
       WHERE id = $6
       RETURNING *`,
      [
        appointment.appointment_date,
        appointment.appointment_time,
        appointment.status,
        appointment.notes,
        appointment.service_id,
        id
      ]
    );

    return result.rows[0] || null;
  }

  async delete(id) {
    const result = await pool.query(
      'DELETE FROM appointments WHERE id = $1',
      [id]
    );
    return result.rowCount > 0;
  }

  async findById(id) {
    const result = await pool.query(
      `SELECT
         a.*,
         s.name AS service_name,
         u.name AS client_name
       FROM appointments a
       INNER JOIN services s ON s.id = a.service_id
       INNER JOIN users u ON u.id = a.client_id
       WHERE a.id = $1`,
      [id]
    );

    return result.rows[0] || null;
  }

  async findAll(filters = {}) {
    let sql = `
      SELECT
        a.id,
        a.appointment_date,
        to_char(a.appointment_time, 'HH24:MI') AS appointment_time,
        a.status,
        a.notes,
        a.client_id,
        a.service_id,
        a.created_at,
        s.name AS service_name,
        s.price AS service_price,
        s.duration_minutes,
        u.name AS client_name,
        u.email AS client_email,
        u.phone AS client_phone
      FROM appointments a
      INNER JOIN services s ON s.id = a.service_id
      INNER JOIN users u ON u.id = a.client_id
      WHERE 1 = 1
    `;

    const params = [];
    let index = 1;

    if (filters.status) {
      sql += ` AND a.status = $${index++}`;
      params.push(filters.status);
    }

    if (filters.date) {
      sql += ` AND a.appointment_date = $${index++}`;
      params.push(filters.date);
    }

    if (filters.client_id) {
      sql += ` AND a.client_id = $${index++}`;
      params.push(filters.client_id);
    }

    if (filters.search) {
      sql += ` AND (u.name ILIKE $${index} OR s.name ILIKE $${index + 1})`;
      const term = `%${filters.search}%`;
      params.push(term, term);
      index += 2;
    }

    sql += ' ORDER BY a.appointment_date ASC, a.appointment_time ASC';

    const result = await pool.query(sql, params);
    return result.rows;
  }
}

module.exports = new AppointmentRepository();