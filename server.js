require('dotenv').config();
const express = require('express');
const path = require('path');
const app = express();

// Serve static files....
app.use(express.static(__dirname + '/dist/lazy-image'));

// Send all requests to index.html
app.get('/*', function(req, res) {
  res.sendFile(path.join(__dirname + '/dist/lazy-image/index.html'));
});

// default Heroku PORT
const port = process.env.PORT || 3005;
app.listen(port, () => {
  console.log(`App front listening on port: ${port}`);
});
