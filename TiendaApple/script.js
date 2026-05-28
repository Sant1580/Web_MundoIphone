function openWhatsApp() {
    const phone = "57313207443"; 
    const message = "Buenas, me gustaría información";
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
}

function openFacebook() {
    window.open('https://facebook.com/tupagina', '_blank');
}

function openInstagram() {
    window.open('https://instagram.com/tuperfil', '_blank');
}   

// Mebu responsive
document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('mobile-menu');
    const navList = document.getElementById('nav-list');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navList.classList.toggle('active');
            menuToggle.classList.toggle('open');
        });
    }
});