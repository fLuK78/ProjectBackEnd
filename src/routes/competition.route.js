const express = require('express');
const app = express.Router(); 
const controller = require('../controllers/competition.controller');

app.get('/', controller.getCompetitions);

app.get('/:id', controller.getCompetitionById);

app.get('/:id/slots', controller.getCompetitionSlots);

app.post('/', controller.createCompetition);

app.put('/:id', controller.updateCompetition);

app.delete('/:id', controller.deleteCompetition);

module.exports = app;