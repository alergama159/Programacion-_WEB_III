import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

// Registrar los elementos necesarios de Chart.js
ChartJS.register(ArcElement, Tooltip, Legend);

export default function GraficoEstados({ datos }) {
    // Estructuramos los datos para Chart.js
    const data = {
        labels: datos.map(item => item.estado),
        datasets: [
            {
                label: 'Cantidad de Trabajos',
                data: datos.map(item => item.cantidad),
                backgroundColor: [
                    '#6366f1', // Morado acento (En Diseño/Impresión)
                    '#10b981', // Verde (Entregado/Finalizado)
                    '#f59e0b', // Amarillo/Naranja (Pendiente)
                    '#ef4444', // Rojo (Cancelado)
                    '#64748b'  // Gris (Otros)
                ],
                borderWidth: 1,
            },
        ],
    };

    const opciones = {
        responsive: true,
        plugins: {
            legend: { position: 'bottom' }
        }
    };

    return (
        <div className="tarjeta-grafico">
            <h3>Estado de las Órdenes</h3>
            <div className="contenedor-canvas">
                <Doughnut data={data} options={opciones} />
            </div>
        </div>
    );
}