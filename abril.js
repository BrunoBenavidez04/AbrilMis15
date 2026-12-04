
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // APERTURA DEL SOBRE Y MÚSICA
    // =====================================

    const sobre = document.getElementById("sobre");
    const botonAbrir = document.getElementById("botonAbrir");
    const pantallaInicial = document.getElementById("pantallaInicial");
    const contenido = document.getElementById("contenidoInvitacion");
    const musica = document.getElementById("musicaFondo");

    let invitacionAbierta = false;

    async function abrirInvitacion() {

        if (invitacionAbierta) return;

        invitacionAbierta = true;

        // Evitar nuevos clics
        botonAbrir.disabled = true;

        // Iniciar música con la interacción del usuario
        if (musica) {
            musica.volume = 0.5;

            try {
                await musica.play();
                console.log("Música reproduciéndose");
            } catch (error) {
                console.log("No se pudo iniciar la música:", error);
            }
        }

        // Abrir el sobre
        sobre.classList.add("abierto");

        // Esperar la animación
        setTimeout(function () {

            // Ocultar pantalla inicial
            pantallaInicial.classList.add("cerrada");

            // Mostrar invitación
            contenido.classList.add("visible");

            // Permitir desplazamiento
            document.body.style.overflowY = "auto";

        }, 1500);

    }

    // Abrir tocando el sobre
    sobre.addEventListener("click", abrirInvitacion);

    // Abrir tocando el botón
    botonAbrir.addEventListener("click", abrirInvitacion);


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
            (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
        );

        const m = Math.floor(
            (distance % (1000 * 60 * 60)) / (1000 * 60)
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
    // CONTROL DE MÚSICA AL CAMBIAR DE PESTAÑA
    // =====================================

    document.addEventListener("visibilitychange", function () {

        if (document.hidden && musica) {
            musica.pause();
        }

    });

});
    
