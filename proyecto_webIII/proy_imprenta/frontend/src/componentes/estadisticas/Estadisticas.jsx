import { useState, useEffect } from 'react';
// En src/componentes/estadisticas/Estadisticas.jsx
import GraficoEstados from './GraficoEstados';
import GraficoTopClientes from './GraficoTopClientes';
import './estadisticaEstilos.css';
import { obtenerDatosDashboard } from '../../servicios/estadisticaServicio'; 

export default function Estadisticas() {
    const [dashboardData, setDashboardData] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const cargarMétricas = async () => {
            try {
                const datos = await obtenerDatosDashboard();
                setDashboardData(datos);
            } catch (err) {
                setError('No se pudieron cargar las estadísticas del sistema.');
            } finally {
                setCargando(false);
            }
        };
        cargarMétricas();
    }, []);

    if (cargando) return <div className="estado-dashboard">⌛ Cargando analíticas del taller...</div>;
    if (error) return <div className="alerta-error">{error}</div>;

    const { resumen, porEstado, topClientes } = dashboardData;

    return (
        <div className="contenedor-modulo">
            <div className="encabezado-modulo">
                <h2>Panel de Estadísticas e Ingresos</h2>
            </div>

            {/* Fila superior: Tarjetas de KPI (Indicadores clave) */}
            <div className="grid-tarjetas-resumen">
                <div className="tarjeta-kpi ingresos">
                    <span className="icono-kpi">💰</span>
                    <div className="datos-kpi">
                        <p className="titulo-kpi">Ingresos Totales (Cobrados)</p>
                        <h4 className="valor-kpi">{parseFloat(resumen?.ingresos_totales || 0).toFixed(2)} Bs.</h4>
                    </div>
                </div>

                <div className="tarjeta-kpi pendientes">
                    <span className="icono-kpi">⏳</span>
                    <div className="datos-kpi">
                        <p className="titulo-kpi">Trabajos en Cola</p>
                        <h4 className="valor-kpi">{resumen?.trabajos_pendientes || 0} órdenes</h4>
                    </div>
                </div>

                <div className="tarjeta-kpi totales">
                    <span className="icono-kpi">📁</span>
                    <div className="datos-kpi">
                        <p className="titulo-kpi">Historial de Órdenes</p>
                        <h4 className="valor-kpi">{resumen?.total_trabajos || 0} registros</h4>
                    </div>
                </div>
            </div>

            {/* Fila inferior: Sección de gráficos */}
            <div className="grid-graficos-dashboard">
                <GraficoEstados datos={porEstado} />
                <GraficoTopClientes datos={topClientes} />
            </div>
        </div>
    );
}