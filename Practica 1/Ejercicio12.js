// 12.  Proporcione un ejemplo concreto donde el anidamiento de callbacks se puede 
// reescribir mejor con async/await haciendo el código más limpio y mantenible. 

//Anidamiento
function version1() {
    setTimeout(() => {
        console.log("Paso 1");
        setTimeout(() => {
            console.log("Paso 2");
            setTimeout(() => {
                console.log("Paso 3");
            }, 1000);
        }, 1000);
    }, 1000);
}
//VERSIÓN ASYNC/AWAIT 

const esperar = (ms) => new Promise(res => setTimeout(res, ms));
async function version2() {
    await esperar(1000);
    console.log("Paso 1");
    await esperar(1000);
    console.log("Paso 2");
    await esperar(1000);
    console.log("Paso 3");
}