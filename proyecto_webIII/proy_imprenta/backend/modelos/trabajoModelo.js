const db = require('../config/db');

const obtTodo = async () => {
    const [resultado] = await db.query(`
        SELECT t.*, c.nombre AS cliente_nombre 
        FROM trabajos t
        INNER JOIN clientes c ON t.cliente_id = c.id
        WHERE t.activo = 1
    `);
    return resultado;
};

const obtTrabajo = async (id) => {
    const [resultado] = await db.query(
        'SELECT * FROM trabajos WHERE id = ? AND activo = 1',
        [id]
    );
    return resultado[0];
};

const insertaTrabajo = async (trabajo) => {
    const { cliente_id, descripcion, cantidad, precio_total, estado } = trabajo;
    const [resultado] = await db.query(
        'INSERT INTO trabajos (cliente_id, descripcion, cantidad, precio_total, estado) VALUES (?, ?, ?, ?, ?)',
        [cliente_id, descripcion, cantidad, precio_total, estado || 'Pendiente']
    );
    return { id: resultado.insertId, ...trabajo };
};

const actualizaTrabajo = async (id, trabajo) => {
    const { cliente_id, descripcion, cantidad, precio_total, estado } = trabajo;
    await db.query(
        'UPDATE trabajos SET cliente_id = ?, descripcion = ?, cantidad = ?, precio_total = ?, estado = ? WHERE id = ? AND activo = 1',
        [cliente_id, descripcion, cantidad, precio_total, estado, id]
    );
    return { id, ...trabajo };
};

const eliminaTrabajo = async (id) => {
    await db.query('UPDATE trabajos SET activo = 0 WHERE id = ?', [id]);
    return id;
};
const obtenerPorCliente = async (idCliente) => {
        const [lineas] = await db.query(
            'SELECT * FROM trabajos WHERE cliente_id = ? AND activo = 1 ORDER BY id DESC', 
            [idCliente]
        );
        return lineas;
    };

module.exports = {
    obtTodo,
    obtTrabajo,
    insertaTrabajo,
    actualizaTrabajo,
    eliminaTrabajo,
    obtenerPorCliente
};