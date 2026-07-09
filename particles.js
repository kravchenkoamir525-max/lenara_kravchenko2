// ==============================================================
// PARTICLES BACKGROUND — секция "Мини-тест"
// Объёмный (псевдо-3D) фон из частиц, которые плавно "расплываются"
// (блюр + рассеивание) при приближении курсора и мягко возвращаются
// на место, когда курсор уходит.
// ==============================================================

(function () {

    const canvas = document.getElementById("particles-bg");
    if (!canvas) return;

    const section = canvas.closest("section");
    const ctx = canvas.getContext("2d");

    const reduceMotion =
        window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Палитра в тон бренду (тёплое золото/шоколад + мягкие акценты)
    const PALETTE = [
        "155,123,89",   // --primary
        "212,180,140",  // светлое золото
        "125,98,70",    // --primary-dark
        "230,210,180",  // кремовый блик
        "180,150,110"
    ];

    let width, height, dpr;
    let particles = [];
    let mouse = { x: -9999, y: -9999, active: false };
    let raf = null;
    let visible = true;

    const REPEL_RADIUS = 150;   // зона реакции на курсор (px)
    const REPEL_STRENGTH = 2.6; // сила рассеивания
    const DAMPING = 0.9;        // затухание скорости (пружина)
    const RETURN_EASE = 0.06;   // скорость возврата к "родной" точке

    function particleCount() {
        const area = width * height;
        return Math.max(35, Math.min(90, Math.round(area / 9000)));
    }

    function resize() {
        const rect = section.getBoundingClientRect();
        width = rect.width;
        height = rect.height;
        dpr = Math.min(window.devicePixelRatio || 1, 2);

        canvas.width = width * dpr;
        canvas.height = height * dpr;
        canvas.style.width = width + "px";
        canvas.style.height = height + "px";
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        createParticles();
    }

    function createParticles() {
        const count = particleCount();
        particles = [];

        for (let i = 0; i < count; i++) {
            const z = Math.random(); // "глубина": 0 = далеко, 1 = близко

            const baseX = Math.random() * width;
            const baseY = Math.random() * height;

            particles.push({
                baseX,
                baseY,
                x: baseX,
                y: baseY,
                z,
                radius: 1.2 + z * 3.6,
                color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
                baseAlpha: 0.18 + z * 0.4,
                phaseX: Math.random() * Math.PI * 2,
                phaseY: Math.random() * Math.PI * 2,
                speed: 0.25 + z * 0.35,
                ampX: 18 + z * 26,
                ampY: 14 + z * 22,
                vx: 0,
                vy: 0,
                scatter: 0
            });
        }
    }

    function drawParticle(p) {
        const glow = p.radius * (2.4 + p.scatter * 3.5);
        const alpha = p.baseAlpha * (1 - p.scatter * 0.55);

        ctx.save();
        ctx.globalAlpha = Math.max(alpha, 0.03);
        ctx.shadowBlur = glow;
        ctx.shadowColor = `rgba(${p.color},.9)`;
        ctx.fillStyle = `rgba(${p.color},1)`;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * (1 + p.scatter * 0.9), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }

    let t = 0;

    function tick() {

        t += 0.016;

        ctx.clearRect(0, 0, width, height);

        for (const p of particles) {

            // лёгкое "дыхание" — базовая плавающая траектория
            const floatX = Math.sin(t * p.speed + p.phaseX) * p.ampX;
            const floatY = Math.cos(t * p.speed * 0.8 + p.phaseY) * p.ampY;

            const targetX = p.baseX + floatX;
            const targetY = p.baseY + floatY;

            let targetScatter = 0;

            if (mouse.active) {

                const dx = p.x - mouse.x;
                const dy = p.y - mouse.y;
                const dist = Math.hypot(dx, dy);

                if (dist < REPEL_RADIUS) {

                    const force =
                        (1 - dist / REPEL_RADIUS) * REPEL_STRENGTH * (0.4 + p.z);

                    const angle = Math.atan2(dy, dx);

                    p.vx += Math.cos(angle) * force;
                    p.vy += Math.sin(angle) * force;

                    targetScatter = 1 - dist / REPEL_RADIUS;

                }

            }

            p.scatter += (targetScatter - p.scatter) * 0.12;

            p.vx *= DAMPING;
            p.vy *= DAMPING;

            p.x += (targetX - p.x) * RETURN_EASE + p.vx;
            p.y += (targetY - p.y) * RETURN_EASE + p.vy;

            drawParticle(p);

        }

        raf = requestAnimationFrame(tick);

    }

    function start() {
        if (raf || reduceMotion) return;
        raf = requestAnimationFrame(tick);
    }

    function stop() {
        if (raf) cancelAnimationFrame(raf);
        raf = null;
    }

    // ---- события курсора (в пределах секции) ----

    section.addEventListener("mousemove", e => {
        const rect = section.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
        mouse.active = true;
    });

    section.addEventListener("mouseleave", () => {
        mouse.active = false;
    });

    section.addEventListener(
        "touchmove",
        e => {
            const rect = section.getBoundingClientRect();
            const touch = e.touches[0];
            if (!touch) return;
            mouse.x = touch.clientX - rect.left;
            mouse.y = touch.clientY - rect.top;
            mouse.active = true;
        },
        { passive: true }
    );

    section.addEventListener("touchend", () => {
        mouse.active = false;
    });

    // ---- запуск/пауза, когда секция вне экрана (производительность) ----

    if ("IntersectionObserver" in window) {
        new IntersectionObserver(entries => {
            entries.forEach(entry => {
                visible = entry.isIntersecting;
                if (visible) start();
                else stop();
            });
        }, { threshold: .05 }).observe(section);
    } else {
        start();
    }

    window.addEventListener("resize", resize);

    resize();

    if (reduceMotion) {
        // рисуем один статичный кадр без анимации и реакции на курсор
        ctx.clearRect(0, 0, width, height);
        particles.forEach(drawParticle);
    } else if (visible) {
        start();
    }

})();
