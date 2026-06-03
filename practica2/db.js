
const mysql = require('mysql2/promise');
const pool = mysql.createPool({
    host: 'localhost',     
    user: 'root',           // Tu usuario de MySQL (por defecto suele ser root)
    password: '', // Tu contraseña de MySQL (déjala vacía '' si no tienes)
    database: 'bd_practica',// El nombre de la base de datos que creamos en el Paso 1
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

module.exports = pool;