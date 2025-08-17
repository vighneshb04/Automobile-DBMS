const express = require('express');
const bodyParser = require('body-parser');
const { Pool } = require('pg'); // PostgreSQL client
const path = require('path');

const app = express();
const port = 3000;

// Middleware to parse JSON
app.use(bodyParser.json());

// Serve static files (HTML, CSS, JS) from the "public" folder
app.use(express.static(path.join(__dirname, 'public')));

// PostgreSQL Database Configuration
const pool = new Pool({
  user: 'postgres', // Replace with your PostgreSQL username
  host: 'localhost', // Database host
  database: 'project', // Your database name
  password: 'root', // Your PostgreSQL password
  port: 5432, // Default PostgreSQL port
});

// Login Endpoint
app.post('/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'Email and password are required.' });
  }

  try {
    const query = 'SELECT * FROM users WHERE email = $1 AND password = $2';
    const values = [email, password];
    const result = await pool.query(query, values);

    if (result.rows.length > 0) {
      res.status(200).json({ success: true });
    } else {
      res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }
  } catch (error) {
    console.error('Error during login:', error);
    res.status(500).json({ success: false, message: 'Internal server error.' });
  }
});
// MODEL Routes
app.get('/api/model', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM model');
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching models:', error);
    res.status(500).json({ message: 'Error fetching models' });
  }
});

app.post('/api/model', async (req, res) => {
  const { mid, vname, mname, manu_date, geartype, enginetype, mode, price } = req.body;

  if (!mid || !vname || !mname || !manu_date || !geartype || !enginetype || !mode || !price) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  try {
    const query = `
      INSERT INTO model (mid, vname, mname, manu_date, geartype, enginetype, mode, price)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *;
    `;
    const values = [mid, vname, mname, manu_date, geartype, enginetype, mode, price];
    const result = await pool.query(query, values);
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error adding model:', error);
    res.status(500).json({ message: 'Error adding model' });
  }
});

app.delete('/api/model/:mid', async (req, res) => {
  const { mid } = req.params;

  try {
    const result = await pool.query('DELETE FROM model WHERE mid = $1', [mid]);

    if (result.rowCount > 0) {
      res.json({ message: 'Model deleted successfully' });
    } else {
      res.status(404).json({ message: 'Model not found' });
    }
  } catch (error) {
    console.error('Error deleting model:', error);
    res.status(500).json({ message: 'Error deleting model' });
  }
});

// DEALER Routes
app.get('/api/dealer', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM dealer');
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching dealers:', error);
    res.status(500).json({ message: 'Error fetching dealers' });
  }
});

app.post('/api/dealer', async (req, res) => {
  const { did, dname, vname, dphone, dlocation, demail } = req.body;

  if (!did || !dname || !vname || !dphone || !dlocation || !demail) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  try {
    const query = `
      INSERT INTO dealer (did, dname, vname, dphone, dlocation, demail)
      VALUES ($1, $2, $3, $4, $5, $6) RETURNING *;
    `;
    const values = [did, dname, vname, dphone, dlocation, demail];
    const result = await pool.query(query, values);
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error adding dealer:', error);
    res.status(500).json({ message: 'Error adding dealer' });
  }
});

app.delete('/api/dealer/:did', async (req, res) => {
  const { did } = req.params;

  try {
    const result = await pool.query('DELETE FROM dealer WHERE did = $1', [did]);

    if (result.rowCount > 0) {
      res.json({ message: 'Dealer deleted successfully' });
    } else {
      res.status(404).json({ message: 'Dealer not found' });
    }
  } catch (error) {
    console.error('Error deleting dealer:', error);
    res.status(500).json({ message: 'Error deleting dealer' });
  }
});
app.get('/api/dealer/search', async (req, res) => {
  const { term } = req.query;

  try {
    const query = `
      SELECT * FROM dealer 
      WHERE CAST(did AS TEXT) ILIKE $1 
      OR dname ILIKE $1;
    `;
    const values = [`%${term}%`];
    const result = await pool.query(query, values);
    res.json(result.rows);
  } catch (error) {
    console.error('Error searching dealers:', error);
    res.status(500).json({ message: 'Error searching dealers' });
  }
});
app.get('/api/model/search', async (req, res) => {
  const { term } = req.query;

  try {
    const query = `
      SELECT * FROM model 
      WHERE CAST(mid AS TEXT) ILIKE $1 
      OR vname ILIKE $1;
    `;
    const values = [`%${term}%`];
    const result = await pool.query(query, values);
    res.json(result.rows);
  } catch (error) {
    console.error('Error searching models:', error);
    res.status(500).json({ message: 'Error searching models' });
  }
});

// VEHICLE Routes
app.get('/api/vehicle', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM vehicle;');
    res.json(result.rows);
  } catch (err) {
    console.error('Error fetching vehicles:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

app.post('/api/vehicle', async (req, res) => {
  const { vin, vname, mid, fid, back_cam_sensor, infotainment_system, seat_cover, vcolour, fcolor, fprice } = req.body;

  if (!vin || !vname || !mid || !fid || !back_cam_sensor || !infotainment_system || !seat_cover || !vcolour || !fcolor || !fprice) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  try {
    const query = `
      INSERT INTO vehicle (vin, vname, mid, fid, back_cam_sensor, infotainment_system, seat_cover, vcolour, fcolor, fprice)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10) RETURNING *;
    `;
    const values = [vin, vname, mid, fid, back_cam_sensor, infotainment_system, seat_cover, vcolour, fcolor, fprice];
    const result = await pool.query(query, values);
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error('Error adding vehicle:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

app.delete('/api/vehicle/:vin', async (req, res) => {
  const { vin } = req.params;

  try {
    const result = await pool.query('DELETE FROM vehicle WHERE vin = $1;', [vin]);

    if (result.rowCount > 0) {
      res.status(204).send();
    } else {
      res.status(404).json({ message: 'Vehicle not found' });
    }
  } catch (err) {
    console.error('Error deleting vehicle:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

app.get('/api/vehicle-data', async (req, res) => {
  try {
    const query = 'SELECT * FROM vehicle_data';
    const result = await pool.query(query);
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching vehicle data:', error);
    res.status(500).send('Server error');
  }
});

// Fetch all vehicle data
app.get('/api/vehicle', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM vehicle;');
    res.json(result.rows);
  } catch (err) {
    console.error('Error fetching vehicles:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Add a new vehicle
app.post('/api/vehicle', async (req, res) => {
  const { vin, vname, mid, fid, back_cam_sensor, infotainment_system, seat_cover, vcolour, fcolor, fprice } = req.body;
  try {
    const query = `
      INSERT INTO vehicle (vin, vname, mid, fid, back_cam_sensor, infotainment_system, seat_cover, vcolour, fcolor, fprice)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10) RETURNING *;
    `;
    const values = [vin, vname, mid, fid, back_cam_sensor, infotainment_system, seat_cover, vcolour, fcolor, fprice];
    const result = await pool.query(query, values);
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error('Error adding vehicle:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete a vehicle
app.delete('/api/vehicle/:vin', async (req, res) => {
  const { vin } = req.params;
  try {
    const result = await pool.query('DELETE FROM vehicle WHERE vin = $1;', [vin]);
    res.status(204).send();
  } catch (err) {
    console.error('Error deleting vehicle:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Fetch all vehicle data
app.get('/api/vehicle-data', async (req, res) => {
  try {
    const query = 'SELECT * FROM vehicle_data';
    const result = await pool.query(query);
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching vehicle data:', error);
    res.status(500).send('Server error');
  }
});

// Add new vehicle data record
app.post('/api/vehicle-data', async (req, res) => {
  const { data } = req.body; // Expect an object with data fields matching the table columns

  try {
    const query = `
      INSERT INTO vehicle_data (DID, DNAME, DPHONE, DLOCATION, DEMAIL, VIN, VCOLOUR, VNAME, MID, MDATE, MPRICE, MNAME, GEAR_TYPE, ENGINE_TYPE, MODE, FID, BACK_CAM_SENSOR, INFOTAINMENT_SYSTEM, CID, PID, PAYMENT_METHOD)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19, $20, $21, $22)
    `;
    const values = Object.values(data);

    await pool.query(query, values);
    res.status(201).send('Record added successfully');
  } catch (error) {
    console.error('Error adding record:', error);
    res.status(500).send('Server error');
  }
});

// Delete vehicle data record
app.delete('/api/vehicle-data/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const query = 'DELETE FROM vehicle_data WHERE DID = $1';
    await pool.query(query, [id]);
    res.send('Record deleted successfully');
  } catch (error) {
    console.error('Error deleting record:', error);
    res.status(500).send('Server error');
  }
});

// Fetch all customers
app.get('/api/customers', async (req, res) => {
  try {
    const query = `
      SELECT 
        customer.cid,
        customer.cname,
        customer.cemail,
        customer.cphone,
        customer.amount_paid,
        customer.modal_name,
        customer.extra_features,
        vehicle.vcolour
      FROM 
        customer
      LEFT JOIN 
        vehicle ON customer.cid = vehicle.fid
    `;
    const result = await pool.query(query);
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching customer data:', error);
    res.status(500).send('Server error');
  }
});

// Fetch a single customer by ID
app.get('/api/customers/:id', async (req, res) => {
  const id = req.params.id;
  try {
    const query = 'SELECT * FROM customer WHERE cid = $1';
    const result = await pool.query(query, [id]);
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching customer data:', error);
    res.status(500).send('Server error');
  }
});

// Add new customer
app.post('/api/customers', async (req, res) => {
  try {
      const { cname, cemail, cphone, amount_paid, vehicle_name, modal_name, extra_features } = req.body;

      if (!cname || !cemail || !cphone || !amount_paid) {
          return res.status(400).json({ message: 'All fields are required' });
      }

      const query = `
          INSERT INTO customers (cname, cemail, cphone, amount_paid, vehicle_name, modal_name, extra_features)
          VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *;
      `;
      const values = [cname, cemail, cphone, amount_paid, vehicle_name, modal_name, extra_features];

      const result = await pool.query(query, values);

      res.status(201).json(result.rows[0]);
  } catch (err) {
      console.error('Error adding customer:', err);
      res.status(500).json({ message: 'Server error' });
  }
});

// Delete a customer
app.delete('/api/customers/:id', async (req, res) => {
  const id = req.params.id;
  try {
    const query = 'DELETE FROM customer WHERE cid = $1';
    await pool.query(query, [id]);
    res.send('Customer deleted successfully');
  } catch (error) {
    console.error('Error deleting customer:', error);
    res.status(500).send('Server error');
  }
});

// Search vehicle data by DID
app.get('/api/search/vehicle/:did', async (req, res) => {
  const { did } = req.params;
  try {
    const query = 'SELECT * FROM vehicle_data WHERE DID = $1';
    const result = await pool.query(query, [did]);

    if (result.rows.length > 0) {
      res.json(result.rows); // Return all vehicles associated with the dealer
    } else {
      res.status(404).json({ message: 'No vehicles found with the provided DID.' });
    }
  } catch (error) {
    console.error('Error searching vehicle data:', error);
    res.status(500).send('Server error');
  }
});

app.get('/api/dealer/search', async (req, res) => {
  const { term } = req.query;
  console.log(`Searching for dealer with term: ${term}`); // Log search term for better debugging

  try {
    const query = `
      SELECT * FROM dealer 
      WHERE CAST(did AS TEXT) ILIKE $1 
      OR dname ILIKE $1;
    `;
    const values = [`%${term}%`];
    const result = await pool.query(query, values);

    if (result.rows.length > 0) {
      res.json(result.rows); // Return the dealers that match the search term
    } else {
      res.status(404).json({ message: 'No dealers found with the provided search term.' });
    }
  } catch (error) {
    console.error('Error searching dealers:', error);
    res.status(500).json({ message: 'Error searching dealers' });
  }
});
// Backend: Adding a model to the database
app.post('/api/model', async (req, res) => {
  const { mid, vname, mname, manu_date, geartype, enginetype, mode, price } = req.body;

  try {
    const query = `
      INSERT INTO model (mid, vname, mname, manu_date, geartype, enginetype, mode, price)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
    `;
    const values = [mid, vname, mname, manu_date, geartype, enginetype, mode, price];

    const result = await pool.query(query, values);

    if (result.rowCount > 0) {
      res.status(201).json({ message: 'Model added successfully' });
    } else {
      res.status(400).json({ message: 'Failed to add model' });
    }
  } catch (error) {
    console.error('Error adding model:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});


// Search dealer by DID or name
app.get('/api/dealer/search', async (req, res) => {
  const { term } = req.query;

  try {
    const query = `
      SELECT * FROM dealer 
      WHERE CAST(did AS TEXT) ILIKE $1 
      OR dname ILIKE $1;
    `;
    const values = [`%${term}%`];
    const result = await pool.query(query, values);

    res.json(result.rows); // Return the dealers that match the search term
  } catch (error) {
    console.error('Error searching dealers:', error);
    res.status(500).json({ message: 'Error searching dealers' });
  }
});

// Search model by MID or name
app.get('/api/model/search', async (req, res) => {
  const { term } = req.query;

  try {
    const query = `
      SELECT * FROM model 
      WHERE CAST(mid AS TEXT) ILIKE $1 
      OR vname ILIKE $1;
    `;
    const values = [`%${term}%`];
    const result = await pool.query(query, values);

    res.json(result.rows); // Return the models that match the search term
  } catch (error) {
    console.error('Error searching models:', error);
    res.status(500).json({ message: 'Error searching models' });
  }
});


// Fetch statistics for total customers, total cars sold, total dealers, total models, total vehicles
app.get('/api/stats', async (req, res) => {
  try {
    const customerCount = await pool.query('SELECT COUNT(*) FROM customer');
    const vehicleCount = await pool.query('SELECT COUNT(*) FROM vehicle');
    const dealerCount = await pool.query('SELECT COUNT(*) FROM dealer');
    const modelCount = await pool.query('SELECT COUNT(*) FROM model');

    // Assuming "cars sold" refers to vehicles associated with customers (adjust as necessary)
    const carsSold = await pool.query('SELECT COUNT(*) FROM vehicle WHERE vin IN (SELECT vin FROM customer)');

    // Prepare the statistics
    const stats = {
      totalCustomers: customerCount.rows[0].count,
      totalCarsSold: carsSold.rows[0].count,
      totalDealers: dealerCount.rows[0].count,
      totalModels: modelCount.rows[0].count,
      totalVehicles: vehicleCount.rows[0].count,
    };

    res.json(stats);  // Send the statistics as JSON
  } catch (error) {
    console.error('Error fetching statistics:', error);
    res.status(500).json({ error: 'Failed to fetch statistics' });
  }
});

// Start the server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
