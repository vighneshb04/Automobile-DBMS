// database.js
const { Pool } = require('pg');

// Create a pool of connections to the database
const pool = new Pool({
  user: 'postgres',         // Replace with your database user
  host: 'localhost',                  // Database host, usually localhost
  database: 'project',     // Replace with your database name
  password: 'root', // Replace with your database password
  port: 5432,                         // Default PostgreSQL port
});

// Function to execute queries
const query = (text, params) => {
  return pool.query(text, params);
};

module.exports = { query };
