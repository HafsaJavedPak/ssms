// Initialize GSAP and Register Plugins
gsap.registerPlugin(ScrollTrigger, TextPlugin);

window.addEventListener("load", () => {
    console.log("Page loaded, initializing animations...");

    // --- PHASE 1: Hero Text & DNA ---
    const heroContentTl = gsap.timeline();
    heroContentTl.from(".reveal-text", { duration: 1, y: 50, opacity: 0, stagger: 0.2 })
                 .from(".slogan", { duration: 1, opacity: 0 }, "-=0.5")
                 .from(".dna-container", { duration: 1, scale: 0, opacity: 0 }, "-=0.5");

    // --- MASTER CONTINUOUS SEQUENCE ---
    const masterPin = document.getElementById("master-pin");
    const masterTl = gsap.timeline({
        scrollTrigger: {
            trigger: masterPin,
            start: "top top",
            end: "+=4000", // Massive scroll distance to allow all phases
            scrub: 1, // Smooth scrubbing
            pin: true,
            anticipatePin: 1
        }
    });

    // Phase 1: Axis Split
    // Left pushes left, right pushes right, top pushes up, bottom pushes down
    masterTl.add("split")
            .to(".ppe-hex", { x: -300, y: 0, rotation: -30, duration: 1 }, "split")
            .to(".equipment-hex", { x: 300, y: 0, rotation: 30, duration: 1 }, "split")
            .to(".training-hex", { x: 0, y: -300, rotation: -30, duration: 1 }, "split")
            .to(".fire-hex", { x: 0, y: 300, rotation: 30, duration: 1 }, "split")
            // Fade in central "SERVICES" hexagon simultaneously
            .to(".core-center-hex", { opacity: 1, scale: 1, duration: 1 }, "split");

    // Phase 2: Orbit the 4 outer hexagons around the center
    masterTl.add("orbit", "+=0.2")
            // Make the whole center spin, which spins the 4 orbiters.
            .to(".orchestration-center", { rotation: 360, duration: 2 }, "orbit")
            // Counter-spin the core so the text doesn't spin
            .to(".core-center-hex", { rotation: -360, duration: 2 }, "orbit")
            // Counter-spin the orbiters so their icons don't spin upside down
            .to(".orbiter", { rotation: "-=360", duration: 2 }, "orbit");

    // Phase 3: Fade out outer hexagons
    masterTl.add("fadeOrbiters", "-=0.5") // start fading before spin completely finishes
            .to(".orbiter", { opacity: 0, scale: 0, duration: 0.5 }, "fadeOrbiters");

    // Phase 4: Morph core text to "3,000,000+ Safe Working Hours"
    // Create a dummy object to animate the counter during scrub
    const counterObj = { val: 0 };
    masterTl.add("morphCore")
            .to(".is-services", { opacity: 0, duration: 0.5 }, "morphCore")
            .to(".is-stats", { opacity: 1, duration: 0.5 }, "morphCore+=0.5")
            .to(counterObj, { 
                val: 3000000, 
                duration: 1,
                ease: "power1.out",
                onUpdate: function() { 
                    document.querySelector(".is-stats .counter").innerText = formatNumber(Math.ceil(counterObj.val));
                }
            }, "morphCore+=0.5");

    // Phase 5: Fade in Farhan's professional experience/bio
    masterTl.add("bio", "-=0.2")
            .to(".founder-bio", { opacity: 1, y: -20, pointerEvents: "auto", duration: 1 }, "bio");

    function formatNumber(num) {
        return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + "+";
    }

    // --- PHASE 6: Clients Honeycomb Reveal ---
    gsap.from(".client-hex", {
        scrollTrigger: {
            trigger: ".clients",
            start: "top 80%",
            end: "top 40%",
            scrub: 1
        },
        opacity: 0,
        scale: 0.5,
        rotation: 30,
        y: 100,
        stagger: 0.1,
        ease: "power2.out"
    });
    // Safety Pulse Line
    gsap.to(".pulse-line", {
        scaleX: 1.5,
        opacity: 0.5,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    });
});
