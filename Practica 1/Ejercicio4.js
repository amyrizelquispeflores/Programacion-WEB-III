// 4. Función que encuentra el número mayor y menor
function miFuncion(arreglo) {
    if (arreglo.length === 0) {
        return { mayor: null, menor: null };
    }
    
    let resultado = {
        mayor: arreglo[0], 
        menor: arreglo[0]
    };
    
    for (let i = 1; i < arreglo.length; i++) {
        let numero = arreglo[i];
        
        if (numero > resultado.mayor) {
            resultado.mayor = numero; 
        }
        
        if (numero < resultado.menor) {
            resultado.menor = numero; 
        }
    }
    
    return resultado;
}

let obj = miFuncion([3, 1, 5, 4, 2]);
console.log(obj);