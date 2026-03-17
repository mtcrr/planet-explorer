const hamburguer = document.querySelector('.hamburger');
const navLinks = document.querySelector('.links-navegacao');

hamburguer.addEventListener('click', () => {
    hamburguer.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// fecha o menu hamburguer

document.querySelectorAll('.links-navegacao').forEach((link) => (
    link.addEventListener("click", () => {
        hamburguer.classList.remove("active");
        navLinks.classList.remove("active");
    })
))