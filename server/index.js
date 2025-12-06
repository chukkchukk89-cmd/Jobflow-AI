const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const express = require('express');
const cors = require('cors');

const app = express();
const port = 3001;

const apiRoutes = require('./routes/api');

app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json());

// Use the API router
app.use('/api', apiRoutes);

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
