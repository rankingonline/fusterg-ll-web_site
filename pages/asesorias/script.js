console.log('Asesorías script cargado correctamente.');

document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // MOBLE MENU TOGGLE (HAMBURGER)
    // ----------------------------------------------------
    const menuToggle = document.querySelector('.menu-toggle');
    const navbarMenu = document.querySelector('.navbar-menu');
    const iconMenu = document.querySelector('.icon-menu');
    const iconClose = document.querySelector('.icon-close');

    if (menuToggle && navbarMenu) {
        menuToggle.addEventListener('click', () => {
            const isOpen = navbarMenu.classList.contains('is-open');

            if (isOpen) {
                // Cerrar Menú
                navbarMenu.classList.remove('is-open');
                iconMenu.style.display = 'block';
                iconClose.style.display = 'none';
            } else {
                // Abrir Menú
                navbarMenu.classList.add('is-open');
                iconMenu.style.display = 'none';
                iconClose.style.display = 'block';
            }
        });

        // Cerrar menú automáticamente al hacer clic en un enlace
        const navLinks = navbarMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navbarMenu.classList.remove('is-open');
                iconMenu.style.display = 'block';
                iconClose.style.display = 'none';
            });
        });
    }

    // ----------------------------------------------------
    // FAQ ACCORDION (Si se necesita lógica adicional en el futuro)
    // ----------------------------------------------------
});
