const express = require('express');
const cors = require('cors'); // ✅ Import CORS
const db = require('./db'); // ✅ Import your database connection
const app = express();

// ✅ Use CORS Middleware
app.use(cors());

// ✅ Use JSON middleware (if needed for future POST)
app.use(express.json());

// ✅ Import your routes
const bookRoutes = require('./routes/bookRoutes');



// ✅ Use your book routes
app.use('/api', bookRoutes);

// ✅ Start the server
app.listen(5000, () => {
  console.log('Server running on port 5000');
});
