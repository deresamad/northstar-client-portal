const express = require('express');
const router = express.Router();
const clientController = require('../controllers/clientController');

router.get('/', clientController.getHome);

router.get('/clients', clientController.getAllClients);

router.get('/clients/:id', clientController.getClientById);

module.exports = router;
