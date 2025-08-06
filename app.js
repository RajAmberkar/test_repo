const express = require('express');
const app = express();
const mysql = require('mysql2');

const db = mysql.createConnection({
    host: 'localhost',
    user: "root",
    password: "n3u3da!",
    database:"stockmarketdata"
});

app.use(express.json());

db.connect((err) => {
    if (err) {
        console.error('Database connection failed:', err);
        return;
    }
    console.log('Connected to the database');
})

app.get('/init-structure', (req, res) => {
const query = `create table IF NOT EXISTS stock_data (stockID INT Primary key, stockName VARCHAR(255), stockSymbol VARCHAR(10), stockPrice DECIMAL(10, 2), high DECIMAL(10, 2), low DECIMAL(10, 2))`;
    db.query(query, (err, results) => {
        if (err) {
            console.error('Error creating table:', err);
            res.status(500).send('Internal Server Error');
            return;
        }
        res.send('Table created successfully');
    });

})


app.get('/stockData', (req, res) => {
    const query = 'SELECT * FROM stock_data';
    db.query(query, (err, results) => {
        if (err) {
            console.error('Error fetching stock data:', err);
            res.status(500).send('Internal Server Error');
            return;
        }
        res.json(results);
    });
})


app.post('/insertStockData', (req, res) => {
    const { stockID,stockName, stocksymbol, stockPrice, high, low } = req.body;
    const query = 'INSERT INTO stock_data (stockID,stockName, stocksymbol, stockPrice, high, low) VALUES (?,?, ?, ?, ?, ?)';
    db.query(query, [stockID,stockName, stocksymbol, stockPrice, high, low], (err, results) => {
        if (err) {
            console.error('Error inserting stock data:', err);
            res.status(500).send('Internal Server Error');
            return;
        }
        res.status(201).send('Data inserted successfully');
    });
});


app.listen(3000, () => {
    console.log('Server is running on port 3000');
});
