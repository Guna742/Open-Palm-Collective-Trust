document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Fade Up Animation ---
    const fadeElements = document.querySelectorAll('.fade-up');
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Run once
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => observer.observe(el));

    // --- 2. Staggered Text Animation ---
    const staggerElements = document.querySelectorAll('.stagger-text-container');

    staggerElements.forEach(container => {
        const text = container.innerText;
        container.innerHTML = text.split(' ').map((word, i) =>
            `<span class="stagger-word" style="transition-delay: ${i * 0.1}s">${word}&nbsp;</span>`
        ).join('');

        const words = container.querySelectorAll('.stagger-word');
        const staggerObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    words.forEach(word => word.classList.add('visible'));
                    staggerObserver.unobserve(container);
                }
            });
        }, observerOptions);

        staggerObserver.observe(container);
    });

    // --- 3. Parallax Effect ---
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        const parallaxElements = document.querySelectorAll('.parallax-img');

        parallaxElements.forEach(el => {
            const speed = el.dataset.speed || 0.1;
            el.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });

});
