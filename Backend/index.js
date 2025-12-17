const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// MySQL connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'root',
  database: 'equipment_db'
});

db.connect(err => {
  if (err) throw err;
  console.log('MySQL Connected');
});

// GET all equipment
app.get('/api/equipment', (req, res) => {
  db.query('SELECT * FROM equipment', (err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result);
  });
});

// ADD equipment
app.post('/api/equipment', (req, res) => {
  const { name, type, status, last_cleaned } = req.body;
  if (!name || !type || !status || !last_cleaned) {
    return res.status(400).json({ message: 'All fields required' });
  }

  const sql = 'INSERT INTO equipment (name, type, status, last_cleaned) VALUES (?, ?, ?, ?)';
  db.query(sql, [name, type, status, last_cleaned], (err, result) => {
    if (err) return res.status(500).send(err);
    res.json({ id: result.insertId });
  });
});

// UPDATE equipment
app.put('/api/equipment/:id', (req, res) => {
  const { id } = req.params;
  const { name, type, status, last_cleaned } = req.body;

  const sql = 'UPDATE equipment SET name=?, type=?, status=?, last_cleaned=? WHERE id=?';
  db.query(sql, [name, type, status, last_cleaned, id], err => {
    if (err) return res.status(500).send(err);
    res.json({ message: 'Updated' });
  });
});

// DELETE equipment
app.delete('/api/equipment/:id', (req, res) => {
  db.query('DELETE FROM equipment WHERE id=?', [req.params.id], err => {
    if (err) return res.status(500).send(err);
    res.json({ message: 'Deleted' });
  });
});

app.listen(5000, () => {
  console.log('Backend running on port 5000');
});
