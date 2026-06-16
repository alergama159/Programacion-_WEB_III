const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors({
    origin: 'http://localhost:5173'
}));
app.use(express.json());

const clienteRutas = require('./rutas/clienteRutas');
const trabajoRutas = require('./rutas/trabajoRutas');
const usuarioRutas = require('./rutas/usuarioRutas');
const estadisticaRutas = require('./rutas/estadisticaRutas');
app.use('/api/clientes', clienteRutas);
app.use('/api/trabajos', trabajoRutas);
app.use('/api/usuario', usuarioRutas);
app.use('/api/estadisticas', estadisticaRutas);

const PUERTO = 3000;
app.listen(PUERTO, () => {
    console.log(`Servidor backend de la imprenta corriendo en http://localhost:${PUERTO}`);
});