const personas = [
    {nombre: "Juan",edad: 10},
    {nombre: "Maria",edad: 22},
    {nombre: "Carlos",edad: 25}
];
function buscarUsuario(nom,personas) {
    return new Promise((resolve,reject)=>{
        for (let i = 0; i < personas.length; i++) {
            const nombre = personas[i].nombre;
            if (nombre == nom) {
                resolve(personas[i]);
            }
        }
        reject("no se encontro la persona");
    });
};
function verificarEdad(persona){
    return new Promise((resolve,reject)=>{
        if(persona.edad>=18){
            resolve(true);
        }else{
            reject("el usuario es menor");
        }
    });
};
function procesarAcceso(nombre, flag){
    return new Promise((resolve,reject)=>{
        if(flag){
            resolve(`Acceso concedido a ${nombre}`);
        }else{
            reject("Acceso denegado");
        }
    });
};
/*buscarUsuario("Juan",personas)
    .then((usuario) => {
        verificarEdad(usuario)
            .then((esMayor) => {
                procesarAcceso(usuario.nombre,esMayor)
                    .then(mensaje => {
                        console.log(mensaje);
                    })
                    .catch((error) =>{
                        console.error(error);
                    });
            })
            .catch((error) =>{
                console.error(error);
            });
    })
    .catch((error) =>{
        console.error(error);
    });*/
async function ejecutarBusqueda(nom,personas) {
    try{
        const usuario = await buscarUsuario(nom,personas);
        const esMayor = await verificarEdad(usuario);
        const acceso = await procesarAcceso(usuario.nombre,esMayor);
        console.log(acceso);
    }catch(err){
        console.error(err)
    };
};
ejecutarBusqueda("Maria",personas);