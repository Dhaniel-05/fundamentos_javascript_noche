/* Eventos
Los eventos más comunes son: click, mouseover, mouseout, keydown, keyup, change, submit, load, unload, focus, blur, etc.

Los eventos son acciones que ocurren en el navegador, como hacer clic en un botón, mover el mouse sobre un elemento, presionar una tecla, cambiar el valor de un campo de formulario, enviar un formulario, cargar una página, etc.
*/

// Agregar un evento escuchar al presionar el boton con id boton1
let boton = document.getElementById("boton1");
boton.addEventListener("click", function() {
    alert("¡Haz hecho clic en el botón!");
});

// Agregar un evento escuchar al presionar el boton con id boton2
    let botonAzul = document.getElementById("boton2");
    function mostrarMensaje () {
        alert("¡Haz presionado el botón Azul!");
    }
    botonAzul.addEventListener("click", mostrarMensaje);

// Agregar un evento escuchar al pasar el mouse sobre el título con id titulo
let pasarEncima = document.getElementById("titulo");
function mostrarEncima () {
    alert("¡Haz pasado el mouse sobre el título!");
}
pasarEncima.addEventListener("mouseover", mostrarEncima);