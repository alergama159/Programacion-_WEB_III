import { useState } from 'react';
import { obtenerTrabajosPorClienteBD } from '../../servicios/trabajoServicio'; 
// 1. IMPORTACIÓN CORREGIDA: Traemos jsPDF y el plugin por separado
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

export default function BotonReporteCliente({ cliente }) {
    const [cargando, setCargando] = useState(false);

    const generarPDF = async () => {
        try {
            setCargando(true);
            
            // 2. Traer los trabajos asociados desde el Backend (usando cliente_id interno)
            const trabajos = await obtenerTrabajosPorClienteBD(cliente.id);

            // 3. Inicializar el documento A4
            const doc = new jsPDF({
                orientation: 'portrait',
                unit: 'mm',
                format: 'a4'
            });

            // Colores corporativos (Gris oscuro de tu sidebar e iluminación morada)
            const colorPrimario = [30, 41, 59];  // #1e293b
            const colorAcento = [99, 102, 241];  // #6366f1

            // 4. Diseñar Encabezado del Reporte
            doc.setFillColor(...colorPrimario);
            doc.rect(0, 0, 210, 35, 'F');

            doc.setTextColor(255, 255, 255);
            doc.setFont('Helvetica', 'bold');
            doc.setFontSize(20);
            doc.text('CONTROL DE IMPRENTA - REPORTES', 15, 18);
            
            doc.setFont('Helvetica', 'normal');
            doc.setFontSize(10);
            doc.text('Historial Cronológico de Órdenes de Trabajo', 15, 26);
            
            const fechaActual = new Date().toLocaleDateString();
            doc.text(`Fecha: ${fechaActual}`, 165, 26);

            // 5. Bloque de Datos del Cliente (Usando tus propiedades: nombre y correo)
            doc.setTextColor(...colorPrimario);
            doc.setFont('Helvetica', 'bold');
            doc.setFontSize(13);
            doc.text('DATOS GENERALES DEL CLIENTE', 15, 48);

            doc.setDrawColor(226, 232, 240);
            doc.setLineWidth(0.5);
            doc.line(15, 51, 195, 51);

            doc.setFontSize(10);
            doc.text('Razón Social / Nombre:', 15, 58);
            doc.text('NIT / CI:', 15, 65);
            doc.text('Teléfono:', 110, 65);
            doc.text('Correo Electrónico:', 15, 72);

            doc.setFont('Helvetica', 'normal');
            doc.text(`${cliente.nombre || 'Sin registrar'}`, 58, 58);
            doc.text(`${cliente.nit_ci || 'Sin registrar'}`, 33, 65);
            doc.text(`${cliente.telefono || '---'}`, 128, 65);
            doc.text(`${cliente.correo || '---'}`, 50, 72);

            // 6. Configurar la Tabla de Órdenes
            doc.setFont('Helvetica', 'bold');
            doc.setFontSize(13);
            doc.text('ÓRDENES Y PROYECTOS REGISTRADOS', 15, 85);
            doc.line(15, 88, 195, 88);

            const columnas = [
                { header: 'N° Orden', dataKey: 'id' },
                { header: 'Descripción del Pedido', dataKey: 'descripcion' },
                { header: 'Cantidad', dataKey: 'cantidad' },
                { header: 'Precio Total', dataKey: 'precio' },
                { header: 'Estado', dataKey: 'estado' }
            ];

            const listaTrabajos = trabajos || [];

            // Mapeo adaptado exactamente a tu tabla de MySQL
            const filas = listaTrabajos.map(t => ({
                id: `#${t.id}`,
                descripcion: t.descripcion || 'Sin descripción', // Mapeado a tu columna 'descripcion'
                cantidad: `${t.cantidad || 0} unid.`,
                precio: `${parseFloat(t.precio_total || 0).toFixed(2)} Bs.`,
                estado: (t.estado || 'Pendiente').toUpperCase()
            }));

            // 7. SINTAXIS CORREGIDA: Llamamos a autoTable como función independiente pasándole el objeto doc
            autoTable(doc, {
                columns: columnas,
                body: filas,
                startY: 93,
                margin: { left: 15, right: 15 },
                styles: { font: 'Helvetica', fontSize: 9, cellPadding: 4 },
                headStyles: { fillColor: colorPrimario, textColor: [255, 255, 255], fontStyle: 'bold' },
                alternateRowStyles: { fillColor: [248, 250, 252] }
            });

            // 8. Numeración dinámica de páginas
            const totalPaginas = doc.internal.getNumberOfPages();
            for (let i = 1; i <= totalPaginas; i++) {
                doc.setPage(i);
                doc.setFontSize(8);
                doc.setTextColor(148, 163, 184);
                doc.text(`Página ${i} de ${totalPaginas}`, 180, 288);
            }

            // 9. Forzar la descarga del PDF en el navegador
            const nombreArchivo = `Reporte_${cliente.nombre.trim().replace(/\s+/g, '_')}.pdf`;
            doc.save(nombreArchivo);

        } catch (err) {
            console.error("Error al generar el PDF:", err);
            alert('No se pudo procesar el historial de trabajos en este momento.');
        } finally {
            setCargando(false);
        }
    };

    return (
        <button
            className="btn-accion btn-pdf"
            onClick={generarPDF}
            disabled={cargando}
            title="Descargar Reporte de Trabajos"
        >
            {cargando ? '⌛...' : '🖨️ PDF'}
        </button>
    );
}