// HTML cargue
document.addEventListener('DOMContentLoaded', function() {
    
    // año actual automáticamente
    const anioActual = new Date().getFullYear();
    
    // mensaje corporativo para Fraga Games
    const mensaje = "© " + anioActual + " Fraga Games | Benjamín Fraga, Director General. Todos los derechos reservados.";
    
    // Buscamos el elemento en el HTML donde se pondra el texto
    const elementoFooter = document.getElementById('mensaje-footer');
    
    // Si el elemento existe, le insertamos el mensaje
    if (elementoFooter) {
        elementoFooter.textContent = mensaje;
    }
});