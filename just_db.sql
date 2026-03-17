CREATE DATABASE IF NOT EXISTS trading_db;
USE trading_db;
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL
);
CREATE TABLE trades (
    id INT AUTO_INCREMENT PRIMARY KEY,
    type ENUM('BUY', 'SELL'),
    lotSize DECIMAL(4,2),
    pips INT,
    amount DECIMAL(15,2),
    status ENUM('Profit', 'Loss'),
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO users (username, password) VALUES ('Mukesh', '7576');