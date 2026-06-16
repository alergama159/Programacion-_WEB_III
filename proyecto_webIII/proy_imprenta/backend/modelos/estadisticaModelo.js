const db = require('../config/db');

const estadisticaModelo = {
    // 1. Obtener ingresos totales y cantidad de trabajos finalizados
    obtenerResumenGeneral: async () => {
        const query = `
            SELECT 
                COUNT(*) as total_trabajos,
                SUM(CASE WHEN estado IN ('Entregado', 'Finalizado') THEN precio_total ELSE 0 END) as ingresos_totales,
                COUNT(CASE WHEN estado = 'Pendiente' THEN 1 END) as trabajos_pendientes
            FROM trabajos 
            WHERE activo = 1;
        `;
        const [resultado] = await db.query(query);
        return resultado[0];
    },

    // 2. Contar cuántos trabajos hay por cada estado (para gráficos de pastel)
    obtenerTrabajosPorEstado: async () => {
        const query = `
            SELECT estado, COUNT(*) as cantidad 
            FROM trabajos 
            WHERE activo = 1
            GROUP BY estado;
        `;
        const [lineas] = await db.query(query);
        return lineas;
    },

    // 3. Obtener el Top 5 de clientes que más dinero han dejado (para gráficos de barras)
    obtenerTopClientes: async () => {
        const query = `
            SELECT c.id, c.nombre, SUM(t.precio_total) as total_invertido, COUNT(t.id) as cantidad_trabajos
            FROM trabajos t
            JOIN clientes c ON t.cliente_id = c.id
            WHERE t.activo = 1 AND t.estado IN ('Entregado', 'Finalizado')
            GROUP BY c.id
            ORDER BY total_invertido DESC
            LIMIT 5;
        `;
        const [lineas] = await db.query(query);
        return lineas;
    }
};

module.exports = estadisticaModelo;