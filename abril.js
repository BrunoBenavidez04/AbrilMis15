
document.addEventListener("DOMContentLoaded", function () {

    // CUENTA REGRESIVA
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

        const d = Math.floor(distance / (1000 * 60 * 60 * 24));
        const h = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((distance % (1000 * 60)) / 1000);

        dias.textContent = String(d).padStart(2, "0");
        horas.textContent = String(h).padStart(2, "0");
        minutos.textContent = String(m).padStart(2, "0");
        segundos.textContent = String(s).padStart(2, "0");
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);


    // BOTÓN DE WHATSAPP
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


    // MÚSICA DE FONDO
    const musica = document.getElementById("musicaFondo");

    if (musica) {

        musica.volume = 0.5;

        function iniciarMusica() {

            musica.play().then(() => {
                console.log("Música reproduciéndose");
            }).catch(error => {
                console.log("Error al reproducir música:", error);
            });
        }

        // Iniciar después del primer toque o clic
        document.addEventListener("click", iniciarMusica, { once: true });
        document.addEventListener("touchstart", iniciarMusica, { once: true });

        // Pausar cuando se abandona la pestaña
        document.addEventListener("visibilitychange", function () {

            if (document.hidden) {
                musica.pause();
            }
        });
    }

});
