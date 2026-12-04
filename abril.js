
document.addEventListener("DOMContentLoaded", function () {

    // FECHA DEL EVENTO: 1 DE MAYO DE 2027 A LAS 21:00 HS
    const eventDate = new Date(2027, 4, 1, 21, 0, 0).getTime();

    function updateCountdown() {

        const now = new Date().getTime();
        const distance = eventDate - now;

        if (distance <= 0) {
            document.getElementById("dias").textContent = "00";
            document.getElementById("horas").textContent = "00";
            document.getElementById("minutos").textContent = "00";
            document.getElementById("segundos").textContent = "00";
            return;
        }

        const dias = Math.floor(distance / (1000 * 60 * 60 * 24));
        const horas = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutos = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const segundos = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById("dias").textContent = String(dias).padStart(2, "0");
        document.getElementById("horas").textContent = String(horas).padStart(2, "0");
        document.getElementById("minutos").textContent = String(minutos).padStart(2, "0");
        document.getElementById("segundos").textContent = String(segundos).padStart(2, "0");
    }

    // INICIAR CONTADOR
    updateCountdown();
    setInterval(updateCountdown, 1000);


    // BOTÓN DE WHATSAPP
    const whatsappBtn = document.getElementById("botonWhatsApp");

    if (whatsappBtn) {
        whatsappBtn.addEventListener("click", function () {

            const phoneNumber = "5493364189307";

            const message = encodeURIComponent(
                "¡Hola! Quiero confirmar mi asistencia a los 15 de Abril el 01/05/2027 y consultar los datos para abonar la tarjeta. ✨"
            );

            window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
        });
    }

});


// MÚSICA DE FONDO

const musica = document.getElementById("musicaFondo");

    // MÚSICA DE FONDO

    const musica = document.getElementById("musicaFondo");

    if (musica) {

    musica.volume = 0.5;

    // Reproducir al primer movimiento o interacción del visitante
    function iniciarMusica() {

        musica.play().then(() => {

            console.log("Música reproduciéndose.");

        }).catch((error) => {

            console.log("No se pudo reproducir la música.", error);

        });

        document.removeEventListener("click", iniciarMusica);
        document.removeEventListener("touchstart", iniciarMusica);
        document.removeEventListener("scroll", iniciarMusica);

    }

    document.addEventListener("click", iniciarMusica);
    document.addEventListener("touchstart", iniciarMusica);
    document.addEventListener("scroll", iniciarMusica);

    // Pausar cuando se cambia de pestaña
    document.addEventListener("visibilitychange", function () {

        if (document.hidden) {
            musica.pause();
        } else {
            iniciarMusica();
        }

    });

}

