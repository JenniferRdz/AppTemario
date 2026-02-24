// Esperar a que el DOM esté completamente cargado
document.addEventListener("DOMContentLoaded", () => {
    const menuButton = document.getElementById("menuButton");
    const dropdownMenu = document.getElementById("dropdownMenu");

    // Función para alternar (toggle) el menú
    menuButton.addEventListener("click", function (event) {
        // Evitamos que el evento se propague y cierre inmediatamente el menú
        event.stopPropagation();

        // Usamos el método toggle para añadir/quitar la clase 'show' del menú
        dropdownMenu.classList.toggle("show");

        // También añadimos la clase 'active' al botón para animar la flecha
        menuButton.classList.toggle("active");
    });

    // Cerrar el menú si el usuario hace clic fuera de él
    window.addEventListener("click", function (event) {
        // Verificar si el objetivo del click no es el botón ni el menú
        if (!event.target.matches('.dropbtn') && !event.target.closest('.dropdown-content')) {
            if (dropdownMenu.classList.contains('show')) {
                dropdownMenu.classList.remove('show');
                menuButton.classList.remove('active');
            }
        }
    });

    // Opcional: Cerrar el menú después de hacer click en una opción
    const linkItems = dropdownMenu.querySelectorAll('a');
    linkItems.forEach(link => {
        link.addEventListener('click', () => {
            dropdownMenu.classList.remove('show');
            menuButton.classList.remove('active');
        });
    });
});
