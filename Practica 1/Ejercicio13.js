// 13. Proporcione un ejemplo concreto donde el anidamiento de promesas se puede 
//reescribir mejor con async/await haciendo el código más limpio y mantenible. 
const paso1 = () => new Promise(res => setTimeout(() => res("Paso 1 OK"), 1000));
const paso2 = (data) => new Promise(res => setTimeout(() => res(data + " -> Paso 2 OK"), 1000));

// VERSIÓN LARGA (Promesas anidadas)
function versionPromesas() {
    paso1().then(res1 => {
        return paso2(res1).then(res2 => {
            console.log("Final Promesas: " + res2);
        });
    });
}
// VERSIÓN LIMPIA (Async/Await)
async function versionAsync() {
    const res1 = await paso1();
    const res2 = await paso2(res1);
    console.log("Final Async: " + res2);
}

versionAsync();