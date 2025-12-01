// Smooth scroll navigatsiya
const links = document.querySelectorAll('nav ul li a');
links.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        window.scrollTo({
            top: targetSection.offsetTop - 20,
            behavior: 'smooth'
        });
    });
});

// Scroll orqali animatsiya ishga tushirish
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + window.innerHeight;
    sections.forEach(section => {
        if(scrollY > section.offsetTop + 100){
            section.classList.add('visible');
        }
    });
});