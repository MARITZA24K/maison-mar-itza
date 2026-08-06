function cambiarImagen(imagen){

    // Cambia la imagen principal
    document.getElementById("imagenPrincipal").src = imagen.src;

    // Quita la clase activa de todas las miniaturas
    let miniaturas = document.querySelectorAll(".miniaturas img");

    miniaturas.forEach(function(item){
        item.classList.remove("activa");
    });

    // Agrega la clase activa a la miniatura seleccionada
    imagen.classList.add("activa");
}