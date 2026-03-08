// TRENDY Web Interaction Script

document.addEventListener('DOMContentLoaded', () => {

    // --- Mobile Menu Logic ---
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const closeMenuBtn = document.getElementById('close-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    const toggleMenu = () => {
        mobileMenu.classList.toggle('-translate-x-full');
        document.body.classList.toggle('overflow-hidden');
    };

    mobileMenuBtn?.addEventListener('click', toggleMenu);
    closeMenuBtn?.addEventListener('click', toggleMenu);

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('-translate-x-full');
            document.body.classList.remove('overflow-hidden');
        });
    });


    // --- Scroll Reveal Animation ---
    const reveal = () => {
        const reveals = document.querySelectorAll('.reveal');
        for (let i = 0; i < reveals.length; i++) {
            const windowHeight = window.innerHeight;
            const elementTop = reveals[i].getBoundingClientRect().top;
            const elementVisible = 100;

            if (elementTop < windowHeight - elementVisible) {
                reveals[i].classList.add('active');
            }
        }
    };

    window.addEventListener('scroll', reveal);
    reveal(); // Initial check


    // --- Navbar State Change on Scroll ---
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('py-2', 'shadow-md');
            navbar.classList.remove('py-4');
        } else {
            navbar.classList.add('py-4');
            navbar.classList.remove('py-2', 'shadow-md');
        }
    });


    // --- WhatsApp Consultation Generator ---
    const consultButtons = document.querySelectorAll('button');
    consultButtons.forEach(btn => {
        if (btn.innerText.includes('Consultar')) {
            btn.addEventListener('click', () => {
                const productCard = btn.closest('.product-card');
                const productName = productCard?.querySelector('h3')?.innerText || 'este producto';
                const whatsappNumber = '595974212377'; // TRENDY Real Number from Screenshot
                const message = encodeURIComponent(`Hola TRENDY, quiero consultar por el producto: ${productName}. ¡Me encantó desde la web!`);
                const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;

                window.open(whatsappUrl, '_blank');
            });
        }
    });

});
