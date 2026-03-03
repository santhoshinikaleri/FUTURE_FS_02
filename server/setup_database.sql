-- MySQL Database Setup for Mini CRM
-- Run this script in your MySQL client (phpMyAdmin, MySQL Workbench, or command line)

-- Create database
CREATE DATABASE IF NOT EXISTS mini_crm CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Use the database
USE mini_crm;

-- Tables will be created automatically by Sequelize when you start the server
-- This script just ensures the database exists

-- Verify database creation
SHOW DATABASES LIKE 'mini_crm';
