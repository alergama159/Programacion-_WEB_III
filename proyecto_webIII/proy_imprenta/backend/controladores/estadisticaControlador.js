const estadisticaModelo = require('../modelos/estadisticaModelo');

const estadisticaControlador = {
    obtenerDashboard: async (req, res) => {
        try {
            // Ejecutamos las tres consultas en paralelo para máxima velocidad
            const [resumen, porEstado, topClientes] = await Promise.all([
                estadisticaModelo.obtenerResumenGeneral(),
                estadisticaModelo.obtenerTrabajosPorEstado(),
                estadisticaModelo.obtenerTopClientes()
            ]);

            // Enviamos un solo objeto con todo listo
            res.json({
                resumen,
                porEstado,
                topClientes
            });
        } catch (error) {
            console.error("Error en obtenerDashboard:", error);
            res.status(500).json({ mensaje: "Error al recopilar datos estadísticos" });
        }
    }
};

module.exports = estadisticaControlador;