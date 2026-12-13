
/* FUNCIÓN 1: Actualizar la imagen */

function upDate(previewPic) {

    console.log("El mouse o teclado seleccionó una imagen");

    console.log(previewPic.alt);
    console.log(previewPic.src);

    document.getElementById("imagen").innerHTML = previewPic.alt;

    document.getElementById("imagen").style.backgroundImage =
        "url('" + previewPic.src + "')";
}


/* FUNCIÓN 2: Restaurar la imagen original */

function undo() {

    document.getElementById("imagen").style.backgroundImage = "url('')";

    document.getElementById("imagen").innerHTML =
        "Pase el ratón por encima de una imagen para mostrarla aquí";
}


/* FUNCIÓN 3: Agregar tabindex automáticamente */

function addTabIndex() {

    console.log("La página ha terminado de cargar");

    var imagenes = document.querySelectorAll(".galeria img");

    for (var i = 0; i < imagenes.length; i++) {

        imagenes[i].setAttribute("tabindex", "0");

    }

    console.log("Se agregó tabindex a todas las imágenes");
}


/* EVENTO DE CARGA DE LA PÁGINA */

window.addEventListener("load", addTabIndex);
