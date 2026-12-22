
// Smooth scrolling for navigation links

document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(event) {
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            event.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Welcome animation

window.addEventListener('load', function() {
    const hero = document.querySelector('.hero-content');

    hero.style.opacity = '0';
    hero.style.transform = 'translateY(25px)';

    setTimeout(function() {
        hero.style.transition = 'all 1s ease';
        hero.style.opacity = '1';
        hero.style.transform = 'translateY(0)';
    }, 200);
});
