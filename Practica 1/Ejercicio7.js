// 7. Almacenar el resto de los elementos de un arreglo sin tomar en cuenta los dos primeros 
//elementos de un arreglo, mediante desestructuración. 

function desestructurarResto() {
    let arreglo = [10, 20, 30, 40, 50, 60];
    let [primero, segundo, ...resto] = arreglo;
    console.log("Arreglo original:", arreglo);
    console.log("Primero:", primero);      // 10
    console.log("Segundo:", segundo);      // 20
    console.log("Resto:", resto); // [30, 40, 50, 60]
}

desestructurarResto();