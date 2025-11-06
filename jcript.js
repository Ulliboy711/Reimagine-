
// Gallery image change with dots
const images = [
    "rsam/231.png",
    "rsam/777.png",
    "rsam/222.png"
];

let currentIndex = 0;
const mainImage = document.getElementById('mainImage');
const dots = document.querySelectorAll('.dot');

dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        currentIndex = index;
        mainImage.style.opacity = 0;
        setTimeout(() => {
            mainImage.src = images[currentIndex];
            mainImage.style.opacity = 1;
        }, 300);

        dots.forEach(d => d.classList.remove('active'));
        dot.classList.add('active');
    });
});

// Auto change image every 4s
setInterval(() => {
    currentIndex = (currentIndex + 1) % images.length;
    mainImage.style.opacity = 0;
    setTimeout(() => {
        mainImage.src = images[currentIndex];
        mainImage.style.opacity = 1;
    }, 300);
    dots.forEach(d => d.classList.remove('active'));
    dots[currentIndex].classList.add('active');
}, 4000);

// Hero text animation
gsap.from(".cantent h1", {
    y: -100,
    opacity: 0,
    duration: 1.2,
    ease: "bounce.out"
});

gsap.from(".cantent p", {
    y: 50,
    opacity: 0,
    duration: 1,
    delay: 0.5,
    ease: "power2.out"
});

gsap.from(".cantent .btn", {
    scale: 0,
    opacity: 0,
    duration: 0.8,
    delay: 1,
    ease: "elastic.out(1, 0.5)"
});

// Button hover effect
document.querySelectorAll('.btn, .btn1').forEach(btn => {
    btn.addEventListener('mouseenter', () => {
        gsap.to(btn, { scale: 1.1, duration: 0.3 });
    });
    btn.addEventListener('mouseleave', () => {
        gsap.to(btn, { scale: 1, duration: 0.3 });
    });
});

// Footer QR code pop
gsap.from(".qr-box", {
    scale: 0.8,
    opacity: 0,
    duration: 1,
    scrollTrigger: {
        trigger: "footer",
        start: "top 90%",
    }
});

// Navbar scroll effekti
window.addEventListener('scroll', () => {
    document.querySelector('.navber').classList.toggle('scrolled', window.scrollY > 50);
});


// Navbar scroll blur
window.addEventListener('scroll', () => {
    document.querySelector('.navber').classList.toggle('scrolled', window.scrollY > 50);
});

// Scroll bilan sekin chiqish (Intersection Observer)
// Navbar scroll blur
window.addEventListener('scroll', () => {
    document.querySelector('.navber').classList.toggle('scrolled', window.scrollY > 50);
    document.querySelector('header').classList.toggle('scrolled', window.scrollY > 30);
});

// Card stagger appear
const cards = document.querySelectorAll('.k1,.k2,.k3,.u1,.u2,.t1,.t2,.t3');
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('card-appear');
            }, i * 180);
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

cards.forEach(card => observer.observe(card));