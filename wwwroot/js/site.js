/* ============================================
   DAVOO XENEIZE | SITE JS
   ============================================ */

// ---- CUSTOM CURSOR ----
const cursor = document.getElementById('cursor');
const trail = document.getElementById('cursorTrail');
let mx = 0, my = 0, tx = 0, ty = 0;

document.addEventListener('mousemove', (e) => {
    mx = e.clientX; my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top = my + 'px';
});

function animateTrail() {
    tx += (mx - tx) * 0.15;
    ty += (my - ty) * 0.15;
    trail.style.left = tx + 'px';
    trail.style.top = ty + 'px';
    requestAnimationFrame(animateTrail);
}
animateTrail();

document.querySelectorAll('a, button, .plat-card, .content-card, .pill').forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.classList.add('big');
        trail.classList.add('big');
    });
    el.addEventListener('mouseleave', () => {
        cursor.classList.remove('big');
        trail.classList.remove('big');
    });
});

// ---- NAVBAR SCROLL ----
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 80);
});

// ---- REVEAL ON SCROLL ----
const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('visible');
    });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ---- COUNTER ANIMATION ----
function counter(el, target, duration = 2200) {
    const step = target / (duration / 16);
    let val = 0;
    const fmt = (n) => {
        if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M';
        if (n >= 1000) return (n / 1000).toFixed(0) + 'K';
        return Math.floor(n).toString();
    };
    const t = setInterval(() => {
        val += step;
        if (val >= target) { el.textContent = fmt(target); clearInterval(t); }
        else { el.textContent = fmt(val); }
    }, 16);
}

const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.querySelectorAll('[data-target]').forEach(el => {
                counter(el, parseInt(el.dataset.target));
            });
            statObserver.unobserve(e.target);
        }
    });
}, { threshold: 0.5 });

const statsEl = document.querySelector('.hero-stats');
if (statsEl) statObserver.observe(statsEl);

// ---- SMOOTH SCROLL ----
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
        e.preventDefault();
        const t = document.querySelector(a.getAttribute('href'));
        if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});

// ---- PARALLAX BALL ----
window.addEventListener('scroll', () => {
    const ball = document.querySelector('.hero-ball-wrap');
    if (ball) {
        ball.style.transform = `translateY(calc(-50% + ${window.scrollY * 0.25}px))`;
    }
});

// ---- BOCA CONFETTI (on load) ----
const canvas = document.getElementById('confettiCanvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

const COLORS = ['#003087', '#F5C900', '#ffffff', '#0044bb', '#ffe44d'];
let particles = [];

function Particle() {
    this.x = Math.random() * canvas.width;
    this.y = -10;
    this.size = Math.random() * 8 + 4;
    this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
    this.speedY = Math.random() * 3 + 1;
    this.speedX = (Math.random() - 0.5) * 2;
    this.rotation = Math.random() * 360;
    this.rotSpeed = (Math.random() - 0.5) * 5;
    this.alpha = 1;
    this.shape = Math.random() > 0.5 ? 'rect' : 'circle';
}

function launchConfetti(count = 80) {
    for (let i = 0; i < count; i++) {
        setTimeout(() => particles.push(new Particle()), i * 20);
    }
}

function drawConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles = particles.filter(p => p.alpha > 0);
    particles.forEach(p => {
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        if (p.shape === 'rect') {
            ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.5);
        } else {
            ctx.beginPath();
            ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();
        p.y += p.speedY;
        p.x += p.speedX;
        p.rotation += p.rotSpeed;
        if (p.y > canvas.height * 0.7) p.alpha -= 0.02;
    });
    requestAnimationFrame(drawConfetti);
}

drawConfetti();

// Launch confetti after page loads
window.addEventListener('load', () => {
    setTimeout(() => launchConfetti(120), 800);
});

// ACTIVE NAV on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => {
        if (window.scrollY >= s.offsetTop - 200) current = s.id;
    });
    navLinks.forEach(l => {
        l.style.color = l.getAttribute('href') === `#${current}` ? 'var(--boca-gold)' : '';
    });
});

// ---- CARD TILT ----
document.querySelectorAll('.plat-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const rx = ((e.clientY - r.top) / r.height - 0.5) * -10;
        const ry = ((e.clientX - r.left) / r.width - 0.5) * 10;
        card.style.transform = `translateY(-10px) rotateX(${rx}deg) rotateY(${ry}deg)`;
        card.style.transition = 'transform 0.1s ease';
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
        card.style.transition = 'transform 0.5s ease';
    });
});
