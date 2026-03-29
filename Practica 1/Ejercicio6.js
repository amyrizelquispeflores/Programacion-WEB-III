//Desestructuración de arrays en JS 

// 6. Tomar los dos primeros elementos de un arreglo y almacenarlos en dos variables 
//mediante desestructuración. 
function desestructurarPrimeros() {
    let arreglo = [10, 20, 30, 40, 50];
    let [primero, segundo] = arreglo;    
    console.log("Arreglo original:", arreglo);
    console.log("Primer elemento:", primero);  
    console.log("Segundo elemento:", segundo);
}

desestructurarPrimeros();