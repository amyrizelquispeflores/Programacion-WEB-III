// 11. Proporcione un ejemplo concreto de encadenamiento de promesas. 

const paso1 = () => new Promise(resolve => setTimeout(() => resolve("Paso 1 completado"), 1000));
const paso2 = (dato) => new Promise(resolve => setTimeout(() => resolve(dato + " -> Paso 2 completado"), 1000));
const paso3 = (dato) => new Promise(resolve => setTimeout(() => resolve(dato + " -> Paso 3 completado"), 1000));

console.log("Iniciando proceso...");

paso1()
    .then(resultado1 => {
        console.log(resultado1);
        return paso2(resultado1); 
    })
    .then(resultado2 => {
        console.log(resultado2);
        return paso3(resultado2); 
    })
    .then(resultadoFinal => {
        console.log("Resultado Final: " + resultadoFinal);
    })
    .catch(error => console.error("Ocurrió un error"));