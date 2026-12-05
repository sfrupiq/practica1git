
const iconos = [
    "imagenes/logo_1_sin_fondo.png",
    "imagenes/logo_2_sin_fondo.png"
];

let actual = 0;

const favicon = document.getElementById("favicon");

// Crea una versión distorsionada de la imagen
function crearDistorsion(ruta) {

    return new Promise((resolve) => {
        const img = new Image();

        img.onload = function () {

            const base = document.createElement("canvas");
            const resultado = document.createElement("canvas");

            base.width = resultado.width = 64;
            base.height = resultado.height = 64;

            const ctx = base.getContext("2d");
            const ctxFinal = resultado.getContext("2d");

            ctx.drawImage(img, 0, 0, 64, 64);
            ctxFinal.drawImage(base, 0, 0);

            // Pequeñas líneas desplazadas
            for (let i = 0; i < 5; i++) {

                let y = Math.random() * 64;
                let altura = Math.random() * 5 + 1;
                let desplazamiento = Math.random() * 8 - 4;

                ctxFinal.drawImage(
                    base,
                    0, y, 64, altura,
                    desplazamiento, y, 64, altura
                );
            }

            resolve(resultado.toDataURL("image/png"));
        };

        img.src = ruta;
    });
}

async function cambiarIcono() {

    actual = (actual + 1) % iconos.length;

    // Mostrar distorsión
    const distorsion = await crearDistorsion(iconos[actual]);

    favicon.href = distorsion;

    // Duración del efecto glitch
    setTimeout(() => {

        // Mostrar la imagen normal
        favicon.href = iconos[actual];

        // Espera aleatoria entre 2 y 7 segundos
        let tiempo = Math.floor(Math.random() * 5000) + 2000;

        setTimeout(cambiarIcono, tiempo);

    }, 200);
}

cambiarIcono();
