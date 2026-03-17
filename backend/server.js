const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',      // Your MySQL username
    password: 'Mukeshmysql1075', // Your MySQL password
    database: 'trading_db'
});

// Login API
app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    db.query('SELECT * FROM users WHERE username = ? AND password = ?', [username, password], (err, result) => {
        if (result.length > 0) res.send({ success: true });
        else res.send({ success: false, message: "Invalid Credentials" });
    });
});

// Save Trade API
app.post('/api/trades', (req, res) => {
    const { type, lotSize, pips, amount, status } = req.body;
    const sql = "INSERT INTO trades (type, lotSize, pips, amount, status) VALUES (?, ?, ?, ?, ?)";
    db.query(sql, [type, lotSize, pips, amount, status], (err, result) => {
        if (err) res.status(500).send(err);
        else res.send(result);
    });
});

// Get Trades API
app.get('/api/trades', (req, res) => {
    db.query('SELECT * FROM trades ORDER BY timestamp DESC', (err, result) => {
        res.send(result);
    });
});

app.listen(5000, () => console.log("Server running on port 5000"));