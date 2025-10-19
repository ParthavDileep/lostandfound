CREATE DATABASE IF NOT EXISTS lost_found_db;
USE lost_found_db;

CREATE TABLE IF NOT EXISTS users (
  user_id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(100) UNIQUE,
  password VARCHAR(255),
  role ENUM('user','admin') DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS lost_items (
  item_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  item_name VARCHAR(100),
  description TEXT,
  lost_date DATE,
  location VARCHAR(150),
  status ENUM('unclaimed','found','claimed') DEFAULT 'unclaimed',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS found_items (
  found_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  item_name VARCHAR(100),
  description TEXT,
  found_date DATE,
  location VARCHAR(150),
  status ENUM('unclaimed','returned') DEFAULT 'unclaimed',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS claims (
  claim_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  item_type ENUM('lost','found'),
  item_id INT,
  proof TEXT,
  status ENUM('pending','approved','rejected') DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE SET NULL
);
