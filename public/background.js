/**
 * SUPREME GENERATIVE BACKGROUND
 * High-End Flow Field (Red/Black)
 * Designed for Engineers & Creative Devs
 */

(function () {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.id = 'generative-bg';
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100vw';
    canvas.style.height = '100vh';
    canvas.style.zIndex = '-1';
    canvas.style.pointerEvents = 'none';
    document.body.prepend(canvas);

    let width, height;
    let particles = [];
    const particleCount = 200;
    const colors = ['#ff0000', '#330000', '#111111'];

    class Particle {
        constructor() {
            this.init();
        }

        init() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.vx = (Math.random() - 0.5) * 0.2;
            this.vy = (Math.random() - 0.5) * 0.2;
            this.history = [];
            this.maxHistory = Math.floor(Math.random() * 20 + 10);
            this.color = colors[Math.floor(Math.random() * colors.length)];
            this.lw = Math.random() * 2 + 0.5;
        }

        update(t) {
            // Noise-like flow field
            const angle = Math.sin(this.x * 0.005 + t) * Math.cos(this.y * 0.005 + t) * Math.PI * 2;
            this.vx += Math.cos(angle) * 0.05;
            this.vy += Math.sin(angle) * 0.05;

            // Friction
            this.vx *= 0.99;
            this.vy *= 0.99;

            this.x += this.vx;
            this.y += this.vy;

            // Tail
            this.history.push({ x: this.x, y: this.y });
            if (this.history.length > this.maxHistory) this.history.shift();

            // Edge wrap
            if (this.x < 0) this.x = width;
            if (this.x > width) this.x = 0;
            if (this.y < 0) this.y = height;
            if (this.y > height) this.y = 0;
        }

        draw() {
            if (this.history.length < 2) return;
            ctx.beginPath();
            ctx.moveTo(this.history[0].x, this.history[0].y);
            for (let i = 1; i < this.history.length; i++) {
                ctx.lineTo(this.history[i].x, this.history[i].y);
            }
            ctx.strokeStyle = this.color;
            ctx.lineWidth = this.lw;
            ctx.globalAlpha = 0.2;
            ctx.stroke();
            ctx.globalAlpha = 1;
        }
    }

    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        particles = [];
        for (let i = 0; i < particleCount; i++) particles.push(new Particle());
    }

    let time = 0;
    function animate() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.05)'; // Trail effect
        ctx.fillRect(0, 0, width, height);

        time += 0.001;
        particles.forEach(p => {
            p.update(time);
            p.draw();
        });

        requestAnimationFrame(animate);
    }

    resize();
    window.addEventListener('resize', resize);
    animate();
})();
