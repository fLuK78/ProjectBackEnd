// index.js
require('dotenv').config();
const express = require('express');
const app = express();
const bodyParser = require('body-parser');
const cors = require('cors');
const PORT = process.env.PORT || 4000;
const competitionRoutes = require('./src/routes/competition.route'); 

app.use(bodyParser.json()); 
app.use(cors()); 
app.use(bodyParser.urlencoded({ extended: true })); 

app.use('/competitions', competitionRoutes); 

app.get('/', (req, res) => {
  res.send('Welcome to the Competition Registration API');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});