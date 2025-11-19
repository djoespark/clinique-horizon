// Animation fade-in
const faders = document.querySelectorAll('.fade');

function reveal() {
    faders.forEach(section => {
        const rect = section.getBoundingClientRect();
        if(rect.top < window.innerHeight - 100) {
            section.classList.add('visible');
        }
    });
}

window.addEventListener('scroll', reveal);
reveal(); // initial check

// Formulaire
document.querySelector(".contact-form").addEventListener("submit", (e) => {
    e.preventDefault();

    alert("Votre message a été envoyé !");
});
