-- Create database and games table for GameStore
CREATE DATABASE IF NOT EXISTS `gamestore` CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE `gamestore`;

CREATE TABLE IF NOT EXISTS `games` (
  `id` INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(255) NOT NULL,
  `description` TEXT,
  `image` VARCHAR(512),
  `price` DECIMAL(10,2) DEFAULT 0,
  `type` VARCHAR(100),
  `year` INT,
  `key` VARCHAR(100)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Optional sample insert
INSERT INTO `games` (`name`, `description`, `image`, `price`, `type`, `year`, `key`) VALUES
('Sample Game', 'This is a sample game inserted by create_db.sql', '', 9.99, 'Sample', 2025, 'SAMPLE-KEY-0001');
