const btnCargar = document.getElementById("boton");

btnCargar.addEventListener('click', ()=>{
    // Usamos fetch para pedir el archivo perfil.json
fetch("perfil.json")
// Cuando el archivo llega, lo convertimos a un objeto con response.json()
.then(response => response.json())
// Cuando los datos estan listos, ejecutamos el siguiente bloque
.then(data => {
    console.log("Llegaron los datos con exito");

    // Mostramos la informacion del JSON en consola
    console.log("Nombre:", data.nombre);
    console.log("Edad:", data.edad);
    console.log("Profesión:", data.profesion);


    // Podemos incluso usarlo para mostra un mensaje personalizado
    console.log(`Hola ${data.nombre}, ¡bienvenida al sistema!`);
    })

    // si algo sale mal (por ejemplo, no existe el archivo), mostraremos el error
    .catch(error =>{
        console.error("Error al cargar el JSON:", error);
    
});

});





