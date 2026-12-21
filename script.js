
function mostrarMensaje() {

    const sorpresa = document.getElementById("sorpresa");

    sorpresa.classList.toggle("oculto");

}

function compartirWhatsApp() {

    const enlaceTarjeta = "https://frolicking-stroopwafel-324642.netlify.app/";

    const mensaje = "🎄❤️ ¡Feliz Navidad! Te preparé una sorpresa especial con mucho cariño. Abre tu tarjeta aquí: " + enlaceTarjeta;

    const whatsapp = "https://wa.me/?text=" + encodeURIComponent(mensaje);

    window.open(whatsapp, "_blank");

}

