const db = require('../config/db');

const obtTodo = async () => {
    const [resultado] = await db.query('SELECT * FROM clientes WHERE activo = 1');
    return resultado;
};

const obtCliente = async (id) => {
    const [resultado] = await db.query(
        'SELECT * FROM clientes WHERE id = ? AND activo = 1', 
        [id]
    );
    return resultado[0];
};

const insertaCliente = async (cliente) => {
    const { nombre, nit_ci, telefono, correo } = cliente;
    const [resultado] = await db.query(
        'INSERT INTO clientes (nombre, nit_ci, telefono, correo) VALUES (?, ?, ?, ?)',
        [nombre, nit_ci, telefono, correo]
    );
    return { 
        id: resultado.insertId, 
        ...cliente 
    }; 
};

const actualizaCliente = async (id, cliente) => {
    const { nombre, nit_ci, telefono, correo } = cliente;
    await db.query(
        'UPDATE clientes SET nombre = ?, nit_ci = ?, telefono = ?, correo = ? WHERE id = ? AND activo = 1', 
        [nombre, nit_ci, telefono, correo, id]
    );
    return { id, ...cliente };
};

const eliminaCliente = async (id) => {
    await db.query(
        'UPDATE clientes SET activo = 0 WHERE id = ?', 
        [id]
    );
    return id;
};
const obtClienteNit = async (nit_ci) => {
    const [resultado] = await db.query(
        'SELECT * FROM clientes WHERE nit_ci = ? AND activo = 1',
        [nit_ci]
    );
    return resultado[0];
};

module.exports = {
    obtTodo,
    obtCliente,
    insertaCliente,
    actualizaCliente,
    eliminaCliente,
    obtClienteNit
};