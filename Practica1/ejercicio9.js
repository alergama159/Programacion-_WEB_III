function promesa(){
    return new Promise((resolve, reject) => {
        const b = true;
        if(b){
            setTimeout(() => {
                resolve("saludito despues de 3 segundos");
            },3000);
        }else{
            reject("pasó algo revisalo maquina")
        }
    });
}
promesa()
    .then((mensaje) => {
        console.log(mensaje);
    })
    .catch((error) => {
        console.error(error);
    });