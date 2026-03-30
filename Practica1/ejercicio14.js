const personas = [
    {nombre: "Juan",edad: 10},
    {nombre: "Maria",edad: 22},
    {nombre: "Carlos",edad: 25}
];
const exito = () =>{
    console.log("si se encontro");
};
const noexito = () =>{
    console.log("no se encontro");
}
function busqueda (nom, personas){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            for (let i = 0; i < personas.length; i++) {
                const nombre = personas[i].nombre;
                if (nombre === nom) {
                    resolve('si se encontro');
                }
            }
            reject('no se encontro');
        }, 1000);
    });    
}
/*busqueda("Ana", personas)
    .then((mensaje) => console.log(mensaje))
    .catch((mensaje) => console.error(mensaje));*/
function busquedacall (nom, personas,callback1,callback2){
        setTimeout(() => {
            for (let i = 0; i < personas.length; i++) {
                const nombre = personas[i].nombre;
                if (nombre === nom) {
                    return callback1();
                }
            }
            return callback2();
        }, 1000);    
};
busquedacall("Ana", personas,exito,noexito);