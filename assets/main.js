document.addEventListener('DOMContentLoaded', () => {
    // Initialize AOS
    AOS.init({ duration: 1000, once: true });

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        const nav = document.querySelector('nav');
        if (window.scrollY > 50) nav.classList.add('shadow-lg', 'bg-white/90');
        else nav.classList.remove('shadow-lg', 'bg-white/90');
    });
});
