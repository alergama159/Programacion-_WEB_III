function saludo(){
    console.log("holas, como andas??");
}
function miFuncion(callback){
    console.log("cargando saludo...");
    setTimeout(()=>{
        callback();
    },2000);
}
miFuncion(saludo);