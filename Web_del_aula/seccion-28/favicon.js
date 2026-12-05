const iconos = [
    "imagenes/logo_1_sin_fondo.png",
    "imagenes/logo_2_sin_fondo.png"
];

let actual = 0;

function cambiarIcono() {

    actual = (actual + 1) % iconos.length;

    document.getElementById("favicon").href = iconos[actual];

    // Tiempo aleatorio entre 2 y 7 segundos
    let tiempo = Math.floor(Math.random() * 5000) + 2000;

    setTimeout(cambiarIcono, tiempo);
}

cambiarIcono();