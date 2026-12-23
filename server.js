const express = require('express');
const cors = require('cors');
const path = require('path');
const { Pool } = require('pg');
const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

pool.query(`
  CREATE TABLE IF NOT EXISTS ads (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    price NUMERIC NOT NULL,
    category TEXT,
    location TEXT,
    phone TEXT,
    description TEXT,
    image_url TEXT,
    created_at TIMESTAMP DEFAULT NOW()
  );
`);

app.get('/api/ads', async (req, res) => {
  const result = await pool.query('SELECT * FROM ads ORDER BY created_at DESC');
  res.json(result.rows);
});

app.post('/api/ads', async (req, res) => {
  const { title, price, category, location, phone, description, image_url } = req.body;
  const result = await pool.query(
    'INSERT INTO ads (title, price, category, location, phone, description, image_url) VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING *',
    [title, price, category, location, phone, description, image_url]
  );
  res.json(result.rows[0]);
});

app.get('/', (req,res)=> res.sendFile(path.join(__dirname, 'index.html')));

const PORT = process.env.PORT || 10000;
app.listen(PORT, ()=> console.log('Sanyu running on ' + PORT));