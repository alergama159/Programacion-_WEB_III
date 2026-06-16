const db = require('../config/db');

const obtUsuarioNomi = async (nombre_usuario) => {
    const [resultado] = await db.query(
        'SELECT id, nombre_usuario, rol FROM usuarios WHERE nombre_usuario = ? AND activo = 1',
        [nombre_usuario]
    );
    return resultado[0];
};
const obtUsuarioNom = async (nombre_usuario) => {
        // CORREGIDO: Cambiado 'usuario' por 'usuarios'
        const [filas] = await db.query(
            'SELECT * FROM usuarios WHERE nombre_usuario = ? AND activo = 1', 
            [nombre_usuario]
        );
        return filas[0] || null; // Retorna el usuario o null si no existe
    };
const insertaUsuario = async (usuario) => {
    const { nombre_usuario, password, rol } = usuario;
    const [resultado] = await db.query(
        'INSERT INTO usuarios (nombre_usuario, password, rol) VALUES (?, ?, ?)',
        [nombre_usuario, password, rol || 'operador']
    );
    return { id: resultado.insertId, nombre_usuario, rol };
};

const obtTodos = async () => {
    const [resultado] = await db.query('SELECT id, nombre_usuario, rol FROM usuarios WHERE activo = 1');
    return resultado;
};

const eliminaUsuario = async (id) => {
    await db.query('UPDATE usuarios SET activo = 0 WHERE id = ?', [id]);
    return id;
};
const darDeBaja = async (id) => {
        const [resultado] = await db.query(
            'UPDATE usuarios SET activo = 0 WHERE id = ?',
            [id]
        );
        return resultado;
    }

module.exports = {
    obtUsuarioNomi,
    obtUsuarioNom,
    insertaUsuario,
    obtTodos,
    eliminaUsuario,
    darDeBaja
};