import { useState, useEffect } from 'react';
import { obtenerTrabajoPorIdBD, actualizarTrabajoBD } from '../../servicios/trabajoServicio';
import { obtenerClientesBD } from '../../servicios/clienteServicio';
import './trabajosEstilos.css';

export default function EditarTrabajo({ idTrabajo, alGuardar, alCancelar }) {
    const [listaClientes, setListaClientes] = useState([]);
    const [trabajo, setTrabajo] = useState({
        cliente_id: '',
        descripcion: '',
        cantidad: '',
        precio_total: '',
        estado: ''
    });
    const [error, setError] = useState(null);
    useEffect(() => {
        const cargarDatosIniciales = async () => {
            try {
                // Ejecutamos ambas consultas al mismo tiempo
                const [clientesData, trabajoData] = await Promise.all([
                    obtenerClientesBD(),
                    obtenerTrabajoPorIdBD(idTrabajo)
                ]);
                
                setListaClientes(clientesData);
                console.log("Datos que vienen de MySQL para editar:", trabajoData);
                setTrabajo(trabajoData);
            } catch (err) {
                setError('Error al recuperar los datos de la orden de trabajo.');
            }
        };

        cargarDatosIniciales();
    }, [idTrabajo]);

    const manejarInput = (e) => {
        setTrabajo({
            ...trabajo,
            [e.target.name]: e.target.value
        });
    };

    const enviarFormulario = async (e) => {
        e.preventDefault();
        setError(null);

        try {
            await actualizarTrabajoBD(idTrabajo, trabajo);
            alGuardar(); // Avisa al padre que la edición fue exitosa
        } catch (err) {
            setError(err.response?.data?.mensaje || 'Error al actualizar la orden');
        }
    };

    return (
        <div className="formulario-tarjeta-trabajo">
            <h3>Editar Orden de Trabajo # {idTrabajo}</h3>
            
            {error && <div className="alerta-error">⚠️ {error}</div>}

            <form onSubmit={enviarFormulario} className="formulario-grid">
                
                <div className="campo-grupo span-2">
                    <label>Cliente Asignado *</label>
                    <select 
                        name="cliente_id" 
                        value={trabajo.cliente_id} 
                        onChange={manejarInput}
                        required
                    >
                        <option value="">-- Seleccione un Cliente --</option>
                        {listaClientes.map((cli) => (
                            <option key={cli.id} value={cli.id}>
                                {cli.nombre}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="campo-grupo span-2">
                    <label>Descripción del Pedido *</label>
                    <textarea 
                        name="descripcion"
                        value={trabajo.descripcion} 
                        onChange={manejarInput} 
                        rows="3"
                        required 
                    />
                </div>

                <div className="campo-grupo">
                    <label>Cantidad *</label>
                    <input 
                        type="number" 
                        name="cantidad"
                        value={trabajo.cantidad} 
                        onChange={manejarInput} 
                        required 
                    />
                </div>

                <div className="campo-grupo">
                    <label>Precio Total (Bs.) *</label>
                    <input 
                        type="number" 
                        name="precio_total"
                        value={trabajo.precio_total} 
                        onChange={manejarInput} 
                        step="0.10"
                        required 
                    />
                </div>

                <div className="campo-grupo span-2">
    <label>Estado de la Orden</label>
    <select name="estado" value={trabajo.estado || ''} onChange={manejarInput}>
        <option value="">-- Seleccione Estado --</option>
        <option value="Pendiente">Pendiente</option>
        <option value="En Diseno">En Diseño</option>
        <option value="Imprimiendo">Imprimiendo</option>
        <option value="Entregado">Entregado</option> 
    </select>
</div>

                <div className="contenedor-botones-form">
                    <button type="button" className="btn-cancelar" onClick={alCancelar}>
                        Cancelar
                    </button>
                    <button type="submit" className="btn-guardar-trabajo" style={{ backgroundColor: '#2563eb' }}>
                        Actualizar Orden
                    </button>
                </div>
            </form>
        </div>
    );
}