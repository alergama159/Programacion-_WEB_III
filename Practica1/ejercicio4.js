function miFuncion(numeros) {
    const mayMen={
        mayor:0,
        menor:0
    };
    let may = Number.MIN_VALUE;
    let men = Number.MAX_VALUE;
    for (let i = 0; i < numeros.length; i++) {
        if (numeros[i] > may) {
            may = numeros[i];
        }
        if (numeros[i] < men) {
            men = numeros[i];
        }
    }
    mayMen.mayor=may;
    mayMen.menor=men;
    return mayMen
}
let obj = miFuncion([3, 1, 5, 4, 2]);
console.log(obj); // { mayor: 5, menor: 1 }