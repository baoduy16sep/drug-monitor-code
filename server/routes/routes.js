const express = require('express');
const route = express.Router();

const services = require('../services/render');
const controller = require('../controller/controller');
const validateDrug = require('../middlewares/validateDrug'); // middleware check input

// ---------- View Routes ----------
route.get('/', services.home);
route.get('/manage', services.manage);
route.get('/dosage', services.dosage);
route.get('/purchase', services.purchase);
route.get('/add-drug', services.addDrug);
route.get('/update-drug', services.updateDrug);

// ---------- API Routes (CRUD) ----------
route.post('/api/drugs', validateDrug, controller.create); // CREATE with middleware
route.get('/api/drugs', controller.find); // READ
route.put('/api/drugs/:id', validateDrug, controller.update); // UPDATE with middleware
route.delete('/api/drugs/:id', controller.delete); // DELETE

route.post('/api/drugs/:id/purchase', controller.purchase);


module.exports = route;