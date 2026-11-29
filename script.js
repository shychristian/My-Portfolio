document.addEventListener('DOMContentLoaded', function () {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('nav ul');
    const menuIcon = menuToggle.querySelector('i');

    function closeMenu() {
        navMenu.classList.remove('active');
        menuIcon.classList.add('fa-bars');
        menuIcon.classList.remove('fa-times');
        menuToggle.setAttribute('aria-expanded', 'false');
    }

    menuToggle.addEventListener('click', function () {
        navMenu.classList.toggle('active');
        menuIcon.classList.toggle('fa-bars');
        menuIcon.classList.toggle('fa-times');
        menuToggle.setAttribute('aria-expanded', navMenu.classList.contains('active'));
    });

    document.querySelectorAll('nav a').forEach(link => link.addEventListener('click', closeMenu));

    // Typing effect
    const texts = ['Backend Developer', 'API Engineer', 'Software Engineering Student'];
    const typingElement = document.querySelector('.typing-text');
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        const currentText = texts[textIndex];
        let delay;

        if (isDeleting) {
            charIndex--;
            delay = 50;
        } else {
            charIndex++;
            delay = 100;
        }
        typingElement.textContent = currentText.substring(0, charIndex);

        if (!isDeleting && charIndex === currentText.length) {
            isDeleting = true;
            delay = 1500;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
            delay = 500;
        }
        setTimeout(type, delay);
    }
    setTimeout(type, 1000);

    // Smooth scrolling for in-page links (offset for the fixed header)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
            }
        });
    });

    // Contact form: validates, then opens the visitor's email app with the message filled in
    const form = document.getElementById('contact-form');
    if (!form) return;

    const successEl = form.querySelector('.form-success');
    const RECIPIENT = 'nzube.nwokejiezi001@gmail.com';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function show(text, color) {
        successEl.hidden = false;
        successEl.textContent = text;
        successEl.style.color = color;
    }

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        const name = form.name.value.trim();
        const email = form.email.value.trim();
        const subject = form.subject.value.trim() || 'Portfolio enquiry';
        const message = form.message.value.trim();

        if (!name || !email || !message) {
            show('Please fill in the required fields.', '#ffb3b3');
            return;
        }
        if (!emailRegex.test(email)) {
            show('Please enter a valid email address.', '#ffb3b3');
            return;
        }

        const body = `${message}\n\nFrom: ${name} (${email})`;
        window.location.href = `mailto:${RECIPIENT}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

        show('Opening your email app to send the message…', '#d8ccff');
        form.reset();
        setTimeout(() => { successEl.hidden = true; }, 6000);
    });
});
