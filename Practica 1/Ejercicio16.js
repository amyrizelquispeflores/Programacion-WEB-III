// 16. Proporcione un ejemplo para migrar una función con promesas a async/await. 
const obtenerDatos = () => {
    return new Promise((resolve) => {
        setTimeout(() => resolve("Datos Listos"), 2000);
    });
};

//VERSIÓN CON PROMESAS (.then)
function versionPromesa() {
    obtenerDatos().then((resultado) => {
        console.log("Promesa dice: " + resultado);
    });
}

//VERSIÓN MIGRADA (Async/Await)
async function versionAsync() {
    const resultado = await obtenerDatos();
    console.log("Async dice: " + resultado);
}

versionAsync();