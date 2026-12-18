
const express = require("express");
const router = express.Router();

const personalController = require("../controllers/personal.controller");

// Mostrar los registros de personal
router.get("/", personalController.mostrarPersonas);

module.exports = router;
