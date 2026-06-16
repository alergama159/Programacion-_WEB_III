import { useState, useEffect } from 'react';
import { obtenerClientePorIdBD, actualizarClienteBD } from '../../servicios/clienteServicio';
import './clienteEstilos.css';

export default function EditarCliente({ idCliente, alGuardar, alCancelar }) {
    const [cliente, setCliente] = useState({
        nombre: '',
        nit_ci: '',
        telefono: '',
        correo: ''
    });
    const [error, setError] = useState(null);

    // Carga los datos actuales del cliente en cuanto se monta el componente
    useEffect(() => {
        const cargarCliente = async () => {
            try {
                const datos = await obtenerClientePorIdBD(idCliente);
                setCliente(datos); // Axios nos da el objeto directo en 'datos'
            } catch (err) {
                setError('No se pudieron recuperar los datos del cliente para editar.');
            }
        };
        cargarCliente();
    }, [idCliente]);

    // Función dinámica para leer los inputs usando el atributo 'name'
    const manejarInput = (e) => {
        setCliente({
            ...cliente,
            [e.target.name]: e.target.value
        });
    };

    const enviarFormulario = async (e) => {
        e.preventDefault(); // Evita la recarga de la página
        setError(null);

        try {
            await actualizarClienteBD(idCliente, cliente);
            alGuardar(); // Notifica al padre que la actualización fue exitosa
        } catch (err) {
            // Captura errores del backend (por ejemplo, si el NIT editado ya existe en otro cliente)
            setError(err.response?.data?.mensaje || 'Error al actualizar el cliente');
        }
    };

    return (
        <div className="formulario-tarjeta">
            <h3>Editar Datos del Cliente</h3>
            
            {error && <div className="alerta-error">{error}</div>}

            <form onSubmit={enviarFormulario} className="formulario-grid">
                <div className="campo-grupo">
                    <label>Nombre / Razón Social *</label>
                    <input 
                        type="text" 
                        name="nombre"
                        value={cliente.nombre} 
                        onChange={manejarInput} 
                        required 
                    />
                </div>

                <div className="campo-grupo">
                    <label>NIT o CI *</label>
                    <input 
                        type="text" 
                        name="nit_ci"
                        value={cliente.nit_ci} 
                        onChange={manejarInput} 
                        required 
                    />
                </div>

                <div className="campo-grupo">
                    <label>Teléfono / Celular</label>
                    <input 
                        type="text" 
                        name="telefono"
                        value={cliente.telefono || ''} 
                        onChange={manejarInput} 
                    />
                </div>

                <div className="campo-grupo">
                    <label>Correo Electrónico</label>
                    <input 
                        type="email" 
                        name="correo"
                        value={cliente.correo || ''} 
                        onChange={manejarInput} 
                    />
                </div>

                <div className="contenedor-botones-form">
                    <button type="button" className="btn-cancelar" onClick={alCancelar}>
                        Cancelar
                    </button>
                    <button type="submit" className="btn-guardar" style={{ backgroundColor: '#2563eb' }}>
                        Actualizar Datos
                    </button>
                </div>
            </form>
        </div>
    );
}