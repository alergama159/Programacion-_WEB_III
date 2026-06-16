import { useState, useEffect } from 'react';
import { guardarTrabajoBD } from '../../servicios/trabajoServicio';
import { obtenerClientesBD } from '../../servicios/clienteServicio';
import './trabajosEstilos.css';

export default function NuevoTrabajo({ alGuardar, alCancelar }) {
    const [listaClientes, setListaClientes] = useState([]); // Guarda los clientes de MySQL
    const [trabajo, setTrabajo] = useState({
        cliente_id: '', // Aquí se guardará el ID del cliente seleccionado
        descripcion: '',
        cantidad: '',
        precio_total: '',
        estado: 'Pendiente'
    });
    const [error, setError] = useState(null);

    //Al cargar el formulario, traemos todos los clientes disponibles
    useEffect(() => {
        const cargarClientesMenu = async () => {
            try {
                const clientesData = await obtenerClientesBD();
                setListaClientes(clientesData);
            } catch (err) {
                setError('No se pudo cargar la lista de clientes para el selector.');
            }
        };
        cargarClientesMenu();
    }, []);

    const manejarInput = (e) => {
        setTrabajo({
            ...trabajo,
            [e.target.name]: e.target.value
        });
    };

    const enviarFormulario = async (e) => {
        e.preventDefault();
        setError(null);

        if (!trabajo.cliente_id) {
            setError('Por favor, selecciona un cliente válido.');
            return;
        }

        try {
            await guardarTrabajoBD(trabajo);
            alGuardar();
        } catch (err) {
            setError(err.response?.data?.mensaje || 'Error al registrar la orden de trabajo');
        }
    };

    return (
        <div className="formulario-tarjeta-trabajo">
            <h3>Registrar Nueva Orden de Trabajo</h3>
            
            {error && <div className="alerta-error">{error}</div>}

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
                                {cli.nombre} {/* El operador ve el Nombre, pero el value manda el ID */}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="campo-grupo span-2">
                    <label>Descripción del Trabajo *</label>
                    <textarea 
                        name="descripcion"
                        value={trabajo.descripcion} 
                        onChange={manejarInput} 
                        placeholder="Ej: 500 Tarjetas de presentación, plastificado mate..."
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
                        placeholder="Ej: 500"
                        min="1"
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
                        placeholder="Ej: 150.00"
                        step="0.10"
                        min="0"
                        required 
                    />
                </div>

                <div className="campo-grupo span-2">
                    <label>Estado Inicial</label>
                    <select name="estado" value={trabajo.estado} onChange={manejarInput}>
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
                    <button type="submit" className="btn-guardar-trabajo">
                        Crear Orden
                    </button>
                </div>
            </form>
        </div>
    );
}