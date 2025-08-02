// Import necessary modules
const express = require('express');
const connectDB = require("./config/db");
const path = require('path');
const dotenv = require("dotenv");
const routes = require("./routes"); 
const cors = require('cors');
dotenv.config(); // This will load variables from the .env file


// Create an Express app
const app = express();
app.use(express.json());

// Middleware
app.use(cors());

// Connect to MongoDB
connectDB();

// Serve static files for Angular app
app.use(express.static(path.join(__dirname, 'dist/your-angular-app')));

/*
// Wildcard route to handle Angular routing on page refresh
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist/your-angular-app/index.html'));
});
*/

// Use the routes
app.use("/api", routes);  // Mount the routes at "/api"

// Set the server to listen on a specific port
const port = process.env.PORT || 3001;
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
