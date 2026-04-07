require('dotenv').config();
const bcrypt = require('bcrypt');
const { pool, initDb } = require('./config/db');

async function seed() {
  await initDb();

  const adminPassword = await bcrypt.hash('123456', 10);
  const clientPassword = await bcrypt.hash('123456', 10);

  await pool.query('TRUNCATE TABLE appointments, services, users RESTART IDENTITY CASCADE');

  await pool.query(
    `INSERT INTO users (name, email, password, role, phone)
     VALUES ($1, $2, $3, $4, $5)`,
    ['Administrador BarberPro', 'admin@barberpro.com', adminPassword, 'admin', '(62) 99999-0001']
  );

  await pool.query(
    `INSERT INTO users (name, email, password, role, phone)
     VALUES ($1, $2, $3, $4, $5)`,
    ['Carlos Cliente', 'cliente@barberpro.com', clientPassword, 'client', '(62) 99999-0002']
  );

  await pool.query(
    `INSERT INTO services (name, price, duration_minutes, description, created_by)
     VALUES ($1, $2, $3, $4, $5)`,
    ['Corte Masculino', 35, 40, 'Corte tradicional masculino.', 1]
  );

  await pool.query(
    `INSERT INTO services (name, price, duration_minutes, description, created_by)
     VALUES ($1, $2, $3, $4, $5)`,
    ['Barba', 25, 25, 'Modelagem completa da barba.', 1]
  );

  await pool.query(
    `INSERT INTO services (name, price, duration_minutes, description, created_by)
     VALUES ($1, $2, $3, $4, $5)`,
    ['Corte + Barba', 55, 60, 'Pacote completo.', 1]
  );

  await pool.query(
    `INSERT INTO appointments (appointment_date, appointment_time, status, notes, client_id, service_id, created_at)
     VALUES ($1, $2, $3, $4, $5, $6, $7)`,
    ['2026-04-10', '14:00', 'agendado', 'Preferência por corte baixo.', 2, 1, new Date().toISOString()]
  );

  await pool.query(
    `INSERT INTO appointments (appointment_date, appointment_time, status, notes, client_id, service_id, created_at)
     VALUES ($1, $2, $3, $4, $5, $6, $7)`,
    ['2026-04-11', '10:30', 'concluido', 'Cliente recorrente.', 2, 3, new Date().toISOString()]
  );

  console.log('Seed executada com sucesso no PostgreSQL.');
  await pool.end();
}

seed().catch(async (error) => {
  console.error('Erro ao executar seed:', error);
  await pool.end();
  process.exit(1);
});