document.addEventListener('DOMContentLoaded', () => {
    // 1. Lenis Smooth Scroll
    const lenis = new Lenis({
        lerp: 0.1,
        smoothWheel: true,
    });

    gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
    });

    lenis.on('scroll', ScrollTrigger.update);

    // 2. Custom Cursor
    const cursor = document.querySelector('.cursor');
    const follower = document.querySelector('.cursor-follower');

    document.addEventListener('mousemove', (e) => {
        gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0 });
        gsap.to(follower, { x: e.clientX - 15, y: e.clientY - 15, duration: 0.3 });
    });

    // 3. Horizontal Scroll
    const horizontalItems = document.querySelector('.horizontal-content');
    if (horizontalItems) {
        gsap.to(horizontalItems, {
            xPercent: -75, // 4 slides, move 3 slides length
            ease: "none",
            scrollTrigger: {
                trigger: ".horizontal-container",
                pin: true,
                scrub: 1,
                end: () => "+=" + horizontalItems.offsetWidth
            }
        });
    }

    // 4. ID Card 3D Inertia
    const cards = document.querySelectorAll('.id-card-container');
    document.addEventListener('mousemove', (e) => {
        const x = (e.clientX - window.innerWidth / 2) / 30;
        const y = (e.clientY - window.innerHeight / 2) / 30;
        cards.forEach(card => {
            gsap.to(card, {
                rotationY: x,
                rotationX: -y,
                duration: 0.8,
                ease: "power2.out"
            });
        });
    });

    // 5. Section & Row Reveals
    // We target rows and sections individually for maximum stability
    const revealTargets = gsap.utils.toArray('.vision-section, .guardian-row, .osi-layer, .story-card, .orch-section h2');

    revealTargets.forEach(target => {
        gsap.from(target, {
            y: 60,
            autoAlpha: 0,
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: {
                trigger: target,
                start: "top 90%",
                toggleActions: "play none none reverse",
                onEnter: () => ScrollTrigger.refresh()
            }
        });
    });

    // Final Sync
    window.addEventListener('load', () => ScrollTrigger.refresh());
});
