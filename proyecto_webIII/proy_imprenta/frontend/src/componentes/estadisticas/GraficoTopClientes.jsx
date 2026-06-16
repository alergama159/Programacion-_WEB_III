import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function GraficoTopClientes({ datos }) {
    const data = {
        labels: datos.map(item => item.nombre),
        datasets: [
            {
                label: 'Total Invertido (Bs.)',
                data: datos.map(item => item.total_invertido),
                backgroundColor: '#3b82f6', // Azul brillante
                borderRadius: 5,
            },
        ],
    };

    const opciones = {
        responsive: true,
        indexAxis: 'y', // 🔥 Esto hace que las barras sean horizontales
        plugins: {
            legend: { display: false } // Ocultamos la leyenda porque solo es una métrica
        },
        scales: {
            x: { grid: { display: false } },
            y: { grid: { display: false } }
        }
    };

    return (
        <div className="tarjeta-grafico grafico-barras-completo">
            <h3>Top 5 Clientes con Mayor Facturación</h3>
            <div className="contenedor-canvas">
                <Bar data={data} options={opciones} />
            </div>
        </div>
    );
}