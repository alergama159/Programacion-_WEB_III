const express = require('express');
const router = express.Router();
const estadisticaControlador = require('../controladores/estadisticaControlador');

// Ruta protegida o pública según manejes tu sesión
router.get('/dashboard', estadisticaControlador.obtenerDashboard);

module.exports = router;