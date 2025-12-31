document.addEventListener('DOMContentLoaded', function () {
    initRippleEffect();
    initCardAnimations();
    initParallaxOrbs();
});

function initRippleEffect() {
    const buttons = document.querySelectorAll('[data-ripple]');

    buttons.forEach(function (button) {
        button.addEventListener('click', function (event) {

            const rect = button.getBoundingClientRect();
            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            const ripple = document.createElement('span');
            ripple.className = 'ripple';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';

            const size = Math.max(rect.width, rect.height);
            ripple.style.width = size + 'px';
            ripple.style.height = size + 'px';
            ripple.style.marginLeft = -(size / 2) + 'px';
            ripple.style.marginTop = -(size / 2) + 'px';

            button.appendChild(ripple);

            setTimeout(() => ripple.remove(), 600);

            showToast('Opening internship details...');
        });
    });
}

function initCardAnimations() {
    const cards = document.querySelectorAll('.card');

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        cards.forEach(card => observer.observe(card));
    }
}

function initParallaxOrbs() {
    const orbs = document.querySelectorAll('.orb');

    if (window.matchMedia('(hover: hover)').matches) {
        document.addEventListener('mousemove', event => {
            const mouseX = (event.clientX / window.innerWidth - 0.5) * 2;
            const mouseY = (event.clientY / window.innerHeight - 0.5) * 2;

            orbs.forEach((orb, index) => {
                const speed = (index + 1) * 15;
                orb.style.transform = `translate(${mouseX * speed}px, ${mouseY * speed}px)`;
            });
        });
    }
}

function showToast(message) {
    let toast = document.querySelector('.toast-notification');

    if (!toast) {
        toast = document.createElement('div');
        toast.className = 'toast-notification';
        toast.style.cssText = `
            position: fixed;
            bottom: 30px;
            left: 50%;
            transform: translateX(-50%) translateY(100px);
            background: linear-gradient(135deg, hsl(220, 90%, 56%), hsl(260, 85%, 60%));
            color: #fff;
            padding: 14px 28px;
            border-radius: 50px;
            font-size: 0.9rem;
            font-weight: 500;
            font-family: Inter, sans-serif;
            box-shadow: 0 10px 40px rgba(0,0,0,0.3);
            z-index: 1000;
            opacity: 0;
            transition: all 0.4s ease;
        `;
        document.body.appendChild(toast);
    }

    toast.textContent = message;

    requestAnimationFrame(() => {
        toast.style.opacity = '1';
        toast.style.transform = 'translateX(-50%) translateY(0)';
    });

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(-50%) translateY(100px)';
        setTimeout(() => toast.remove(), 400);
    }, 1200);
}
