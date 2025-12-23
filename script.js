

const navToggle = document.getElementById("navToggle");
const nav = document.getElementById("mainNav");
if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
        nav.classList.toggle("open");
    });
    // Close mobile menu when a link is clicked
    const navLinkItems = nav.querySelectorAll("a");
    navLinkItems.forEach((link) => {
        link.addEventListener("click", () => {
            nav.classList.remove("open");
        });
    });
}

// ===== AOS (Animate On Scroll) init =====
document.addEventListener("DOMContentLoaded", () => {
    if (window.AOS) {
        AOS.init({
            duration: 800,
            once: true,
            offset: 120,
            easing: "ease-out",
        });
    }
});



// ===== Fancy rose-gold cursor trail =====
const cursorCanvas = document.getElementById("cursorCanvas");
const cursorCtx = cursorCanvas.getContext("2d");

function resizeCursorCanvas() {
    cursorCanvas.width = window.innerWidth;
    cursorCanvas.height = window.innerHeight;
}
resizeCursorCanvas();
window.addEventListener("resize", resizeCursorCanvas);

function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }

const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let cursorParticles = [];
const MAX_CURSOR = prefersReduced ? 40 : 120;

let lastMouse = { x: window.innerWidth / 2, y: window.innerHeight / 2, t: performance.now() };

function spawnCursor(x, y, vx = 0, vy = 0) {
    if (cursorParticles.length > MAX_CURSOR) cursorParticles.shift();
    cursorParticles.push({
        x, y,
        vx: vx + (Math.random() - 0.5) * 0.4,
        vy: vy + (Math.random() - 0.5) * 0.4 - 0.08,
        size: 2 + Math.random() * 5,
        born: performance.now(),
        life: 650 + Math.random() * 600,
    });
}

window.addEventListener("mousemove", (e) => {
    const now = performance.now();
    const dt = now - lastMouse.t;
    const vx = (e.clientX - lastMouse.x) / Math.max(1, dt);
    const vy = (e.clientY - lastMouse.y) / Math.max(1, dt);
    lastMouse.x = e.clientX;
    lastMouse.y = e.clientY;
    lastMouse.t = now;
    const speed = Math.hypot(vx, vy);
    const count = clamp(Math.round(1 + speed * 0.35), 1, prefersReduced ? 3 : 7);

    for (let i = 0; i < count; i++) {
        spawnCursor(e.clientX + (Math.random() - 0.5) * 6, e.clientY + (Math.random() - 0.5) * 6, vx * 0.6, vy * 0.6);
    }
}, { passive: true }
);

window.addEventListener("touchmove", (e) => {
    const t = e.touches[0];
    if (!t) return;
    spawnCursor(t.clientX, t.clientY, (Math.random() - 0.5) * 0.5, (Math.random() - 0.5) * 0.5);
}, { passive: true }
);

let lastTime = performance.now();
function tick(now) {
    const dt = now - lastTime;
    lastTime = now;
    cursorCtx.clearRect(0, 0, cursorCanvas.width, cursorCanvas.height);

    for (let i = cursorParticles.length - 1; i >= 0; i--) {
        const p = cursorParticles[i];
        const age = now - p.born;
        if (age > p.life || p.size < 0.2) {
            cursorParticles.splice(i, 1);
            continue;
        }
        p.vy += 0.02; p.vx *= 0.995; p.vy *= 0.995;
        p.x += p.vx * (dt * 0.06); p.y += p.vy * (dt * 0.06);

        const alpha = Math.max(0, 1 - age / p.life) * 0.95;
        const r = p.size * (0.9 + alpha * 0.9);

        const g = cursorCtx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 3.2);
        g.addColorStop(0, `rgba(255, 170, 120, ${0.9 * alpha}) `);
        g.addColorStop(0.3, `rgba(255, 170, 120, ${0.35 * alpha})`);
        g.addColorStop(1, `rgba(255, 170, 120, 0)`);


        cursorCtx.beginPath();
        cursorCtx.fillStyle = g;
        cursorCtx.arc(p.x, p.y, r, 0, Math.PI * 2);
        cursorCtx.fill();
    }
    requestAnimationFrame(tick);
}
requestAnimationFrame(tick);
// Year Section in Copyright

const year = document.getElementById('year');

const DateYear = new Date()

year.textContent = DateYear.getFullYear()

// Initalize Swiper
const swiper = new Swiper('.slider-wrapper', {
    loop: true,
    spaceBetween: 30,
    grabCursor: true,
    autoHeight: false, // Set to false so CSS 'stretch' works
    centeredSlides: false,
    
    // Important: recalculates height on window resize or content load
    observer: true,
    observeParents: true,

    pagination: {
        el: '.swiper-pagination',
        clickable: true,
        dynamicBullets: true,
    },

    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },

    breakpoints: {
        0: {
            slidesPerView: 1,
        },
        768: {
            slidesPerView: 2,
        },
        1024: {
            slidesPerView: 3,
        }
    }
});

// Services
const serviceData = [
    { title: "Business and Entrepreneurship", desc: "Help in finding how to handle start ups, and assist in entrepreneurial challenges." },
    { title: "Professional Life Coach Diploma", desc: "The ultimate certification path to becoming a recognized professional life coach." },
    { title: "Happiness life coaching", desc: "Help those who are working towards finding happiness." },
    { title: "Passion and goal life coaching", desc: "Help in guiding you to find your passion and set goals and achievements." },
    { title: "Mindfulness", desc: "Learn to appreciate and maintain a calm and composed mindset." },
    { title: "Rational thinking and acceptance", desc: "Understand thinking patterns and acknowledge thoughts and behaviors." },
    { title: "Creativity and Thinking", desc: "Learn about thinking and being creative." },
    { title: "Building Resilience", desc: "Bounce back and stay strong enough to face life's challenges." },
    { title: "Know Thyself", desc: "Understand yourself completely to become self-aware and conscious." },
    { title: "Goals setting", desc: "Understanding personal needs for growth and development." },
    { title: "Building Self Esteem / confidence", desc: "Learning to handle situations and challenges optimistically." },
    { title: "Attitude and Mindset", desc: "A continuous process of understanding and improving yourself." },
    { title: "Emotional Intelligence", desc: "Staying balanced under various circumstances and change." },
    { title: "Problem solving and control", desc: "Recognize challenges and handle them effectively." },
    { title: "Decision Making", desc: "Realizing realistic and fruitful opportunities for growth." },
    { title: "Writing Resume and Facing Interviews", desc: "Master resume writing and various interview techniques." },
    { title: "Stress Management", desc: "Understanding and effectively managing daily stress." },
    { title: "Unleash your full Potential", desc: "Utilize your strengths to achieve your ultimate goals." },
    { title: "Work Life Balance", desc: "Balancing professional life while improving productivity." },
    { title: "Perfectionism is Myth", desc: "Enhancing actual performance with realistic expectations." },
    { title: "Time Management", desc: "Better utilization tricks and tips for your limited resources." },
    { title: "Over Come Procrastination", desc: "Managing self effectively to enhance overall productivity." },
    { title: "Leadership coaching", desc: "Traits and techniques to become a highly effective leader." },
    { title: "Personal and professional counseling", desc: "1-on-1 coaching for career goals, anger management, and support." },
    { title: "Coach the coach", desc: "Advanced training and mentorship for aspiring coaches." },
    { title: "Mentor the mentor", desc: "Specialized guidance for established mentors to refine their craft." },
    { title: "Train the Trainer", desc: "Comprehensive program to become a professional trainer." },
    
];

const container = document.getElementById('services-container');
const loadMoreBtn = document.getElementById('loadMoreBtn');

function displayServices(showAll = false) {
    const items = showAll ? serviceData : serviceData.slice(0, 6);
    
    container.innerHTML = items.map((item, index) => {
        // Feature logic: identify if this item is the 27th in the total list
        const isDiploma = item.title === "Professional Life Coach Diploma";
        const cardClass = isDiploma ? 'service-card featured-card' : 'service-card';

        return `
            <div class="${cardClass}">
                <span class="card-num">${(index + 1).toString().padStart(2, '0')}</span>
                <h3>${item.title}</h3>
                <p class="card-desc">${item.desc}</p>
            </div>
        `;
    }).join('');

    // Hide the button once all programs are visible
    if (showAll) {
        loadMoreBtn.style.display = 'none';
    }
}

// Initial render of 6 items
displayServices(false);

// Event Listener for the button
loadMoreBtn.addEventListener('click', () => {
    displayServices(true);
});



// Numbers
const counterStats = document.querySelectorAll('.stat-number');

const runCounter = (el) => {
    const target = +el.getAttribute('data-target');
    const duration = 2000; // 2 seconds to complete
    const step = target / (duration / 30);
    let current = 0;

    const update = () => {
        current += step;
        if (current < target) {
            el.innerText = Math.floor(current);
            setTimeout(update, 30);
        } else {
            el.innerText = target;
        }
    };
    update();
};

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            runCounter(entry.target);
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.6 });

counterStats.forEach(s => statsObserver.observe(s));