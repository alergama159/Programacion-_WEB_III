const express = require('express');
const db = require('./db'); 
const app = express();
app.use(express.json());

// --- EJERCICIO 1: POST /categorias ---
app.post('/categorias', async (req, res) => {
    try {
        const { nombre, descripcion } = req.body;
        if (!nombre) return res.status(400).json({ error: 'El nombre es obligatorio' });

        const sql = 'INSERT INTO categorias (nombre, descripcion) VALUES (?, ?)';
        const [resultado] = await db.query(sql, [nombre, descripcion]);

        res.status(201).json({ id: resultado.insertId, nombre, descripcion });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// --- EJERCICIO 2: GET /categorias ---
app.get('/categorias', async (req, res) => {
    try {
        const [filas] = await db.query('SELECT * FROM categorias');
        res.status(200).json(filas);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// --- EJERCICIO 3: GET /categorias/:id (Con sus productos) ---
app.get('/categorias/:id', async (req, res) => {
    try {
        const { id } = req.params;
    
        const [categorias] = await db.query('SELECT * FROM categorias WHERE id = ?', [id]);
        if (categorias.length === 0) return res.status(404).json({ error: 'Categoría no encontrada' });

        const [productos] = await db.query('SELECT * FROM productos WHERE categoria_id = ?', [id]);

        const respuesta = {
            ...categorias[0],
            productos: productos
        };

        res.status(200).json(respuesta);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// --- EJERCICIO 4: PATCH /categorias/:id ---
app.patch('/categorias/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, descripcion } = req.body;

        const sql = `
            UPDATE categorias 
            SET nombre = COALESCE(?, nombre), 
                descripcion = COALESCE(?, descripcion), 
                updatedAt = NOW() 
            WHERE id = ?`;
    
        const [resultado] = await db.query(sql, [nombre, descripcion, id]);
        if (resultado.affectedRows === 0) return res.status(404).json({ error: 'Categoría no encontrada' });

        res.status(200).json({ mensaje: 'Categoría actualizada correctamente' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// --- EJERCICIO 5: DELETE /categorias/:id ---
app.delete('/categorias/:id', async (req, res) => {
    try {
        const { id } = req.params;

    // Gracias al "ON DELETE CASCADE", 
    // al borrar la categoría se borrarán automáticamente los productos de la tabla productos.
        const [resultado] = await db.query('DELETE FROM categorias WHERE id = ?', [id]);
    
        if (resultado.affectedRows === 0) return res.status(404).json({ error: 'Categoría no encontrada' });

        res.status(200).json({ mensaje: 'Categoría y sus productos asociados eliminados correctamente' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});
app.listen(3000, () => {
    console.log('Servidor corriendo en http://localhost:3000');
});