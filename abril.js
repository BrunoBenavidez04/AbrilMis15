
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // APERTURA DEL SOBRE Y MÚSICA
    // =====================================

    const botonSobre = document.getElementById("abrirSobre");
    const pantallaSobre = document.getElementById("pantallaSobre");
    const invitacion = document.getElementById("invitacion");
    const musica = document.getElementById("musicaFondo");

    let sobreAbierto = false;

    if (musica) {
        musica.volume = 0.5;
    }

    if (botonSobre) {

        botonSobre.addEventListener("click", function () {

            // Evitar que se abra varias veces
            if (sobreAbierto) return;

            sobreAbierto = true;

            // Iniciar música con el mismo toque
            if (musica) {
                musica.play().catch(function (error) {
                    console.log("No se pudo reproducir la música:", error);
                });
            }

            // Comenzar animación del sobre
            botonSobre.classList.add("abierto");
            pantallaSobre.classList.add("abriendo");

            // Mostrar la invitación
            setTimeout(function () {

                invitacion.classList.add("visible");

            }, 900);

            // Ocultar completamente la pantalla del sobre
            setTimeout(function () {

                pantallaSobre.classList.add("oculto");

                // Permitir desplazarse por la invitación
                document.body.style.overflowY = "auto";

            }, 1500);

            // Eliminar el sobre después de la transición
            setTimeout(function () {

                pantallaSobre.style.display = "none";

            }, 2600);

        });

    }


    // =====================================
    // CUENTA REGRESIVA
    // =====================================

    const eventDate = new Date(2027, 4, 1, 21, 0, 0).getTime();

    function updateCountdown() {

        const now = new Date().getTime();
        const distance = eventDate - now;

        const dias = document.getElementById("dias");
        const horas = document.getElementById("horas");
        const minutos = document.getElementById("minutos");
        const segundos = document.getElementById("segundos");

        if (!dias || !horas || !minutos || !segundos) return;

        if (distance <= 0) {

            dias.textContent = "00";
            horas.textContent = "00";
            minutos.textContent = "00";
            segundos.textContent = "00";

            return;
        }

        const d = Math.floor(
            distance / (1000 * 60 * 60 * 24)
        );

        const h = Math.floor(
            (distance % (1000 * 60 * 60 * 24)) /
            (1000 * 60 * 60)
        );

        const m = Math.floor(
            (distance % (1000 * 60 * 60)) /
            (1000 * 60)
        );

        const s = Math.floor(
            (distance % (1000 * 60)) / 1000
        );

        dias.textContent = String(d).padStart(2, "0");
        horas.textContent = String(h).padStart(2, "0");
        minutos.textContent = String(m).padStart(2, "0");
        segundos.textContent = String(s).padStart(2, "0");

    }

    updateCountdown();

    setInterval(updateCountdown, 1000);


    // =====================================
    // BOTÓN DE WHATSAPP
    // =====================================

    const whatsappBtn = document.getElementById("botonWhatsApp");

    if (whatsappBtn) {

        whatsappBtn.addEventListener("click", function (e) {

            e.preventDefault();

            const phoneNumber = "5493364189307";

            const message = encodeURIComponent(
                "¡Hola! Quiero confirmar mi asistencia a los 15 de Abril el 01/05/2027 y consultar los datos para abonar la tarjeta. ✨"
            );

            window.open(
                `https://wa.me/${phoneNumber}?text=${message}`,
                "_blank"
            );

        });

    }


    // =====================================
    // MÚSICA AL CAMBIAR DE PESTAÑA
    // =====================================

    document.addEventListener("visibilitychange", function () {

        if (document.hidden && musica) {
            musica.pause();
        }

    });

});
