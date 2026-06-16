export default function Sidebar({ pestana, setPestana, rol }) {
    const esAdmin = rol?.toLowerCase().trim() === 'administrador';

    return (
        <aside className="menu-lateral">
            <h3>Menú Sistema</h3>
            
            <button 
                className={`btn-menu-item ${pestana === 'trabajos' ? 'activo' : ''}`} 
                onClick={() => setPestana('trabajos')}
            >
                📊 Ver Trabajos
            </button>
            
            <button 
                className={`btn-menu-item ${pestana === 'clientes' ? 'activo' : ''}`} 
                onClick={() => setPestana('clientes')}
            >
                👥 Clientes
            </button>
            
            {/* 🎯 BOTONES EXCLUSIVOS PARA ADMINISTRADORES */}
            {esAdmin && (
                <>
                    {/* Añadimos el enlace al nuevo módulo */}
                    <button 
                        className={`btn-menu-item ${pestana === 'estadisticas' ? 'activo' : ''}`} 
                        onClick={() => setPestana('estadisticas')}
                    >
                        📈 Estadísticas e Ingresos
                    </button>

                    <button 
                        className={`btn-menu-item ${pestana === 'usuarios' ? 'activo' : ''}`} 
                        onClick={() => setPestana('usuarios')}
                    >
                        👑 Gestionar Usuarios
                    </button>
                </>
            )}
        </aside>
    );
}