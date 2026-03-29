// 14. Proporcione un ejemplo para convertir una promesa en un callback. 
const miPromesa = new Promise((resolve) => {
    setTimeout(() => resolve("Tarea Terminada"), 2000);
});

function promesaACallback(callback) {
    miPromesa.then((resultado) => {
        callback(resultado); 
    });
}
promesaACallback((mensaje) => {
    console.log("El resultado es: " + mensaje);
});