const iconos = [
    "imagenes/logo_1_sin_fondo.png",
    "imagenes/logo_2_sin_fondo.png"
];

let actual = 0;

const favicon = document.getElementById("favicon");

// Mostrar el primer icono
favicon.href = iconos[0];

// Cambiar al segundo después de 1 milisegundo
setTimeout(() => {
    actual = 1;
    favicon.href = iconos[actual];

}, 1);