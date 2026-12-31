const express = require('express');
const app = express();
require('dotenv').config();
app.get('/', (req, res) => {
  console.log('Request received');
  res.send(process.env.MESSAGE || 'Hello from Docker');
  console.log('Host:', req.headers.host, '| Real IP:', req.headers['x-real-ip']);
});

app.listen(3000, () => console.log('Server running on port 3000'));