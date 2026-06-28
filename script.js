document.addEventListener("DOMContentLoaded", () => {
    const screen1 = document.getElementById("screen-1");
    const screen2 = document.getElementById("screen-2");
    const screen3 = document.getElementById("screen-3");
    const orbitItems = document.querySelectorAll(".orbit-item");

    // Click su WhatsApp passa al Benvenuto
    document.getElementById("download-file").addEventListener("click", () => {
        screen1.classList.remove("active");
        screen2.classList.add("active");
    });

    // Cliccando "INICIAR" parte tutto l'universo
    document.getElementById("btn-iniciar").addEventListener("click", () => {
        screen2.classList.remove("active");
        screen3.classList.add("active");
        
        generateStarsBackground();
        generateTikTokHeart();
        generateSpiralGalaxy();
        startOrbitEngine();
    });

    // Controllo cambi di card
    const nextButtons = document.querySelectorAll(".btn-next");
    nextButtons.forEach(button => {
        button.addEventListener("click", () => {
            const targetId = button.getAttribute("data-target");
            const currentCard = button.closest(".letter-card");
            
            currentCard.classList.remove("active");

            if (targetId === "end") {
                alert("¡Gracias por ser mi universo entero! ❤️");
                document.getElementById("card-1").classList.add("active");
            } else {
                document.getElementById(targetId).classList.add("active");
            }
        });
    });

    function generateStarsBackground() {
        const bg = document.getElementById("stars-bg");
        for (let i = 0; i < 60; i++) {
            const star = document.createElement("div");
            star.classList.add("star");
            star.style.left = Math.random() * 100 + "vw";
            star.style.top = Math.random() * 100 + "vh";
            const size = Math.random() * 2 + 1;
            star.style.width = size + "px";
            star.style.height = size + "px";
            bg.appendChild(star);
        }
    }

    // CUORE A STRATI COMPATTI SFUMATI
    function generateTikTokHeart() {
        const container = document.getElementById("heart-particle-container");
        
        function heartEquation(x, y) {
            const mx = x * 1.15;
            const my = y * 1.15 - 0.15;
            return Math.pow(mx * mx + my * my - 1, 3) - mx * mx * Math.pow(my, 3);
        }

        const scale = 75;
        const step = 0.05; // Densità ottimizzata dei puntini

        for (let x = -1.4; x <= 1.4; x += step) {
            for (let y = -1.4; y <= 1.4; y += step) {
                // Micro spostamento casuale delle particelle (effetto polvere)
                const jX = x + (Math.random() - 0.5) * 0.012;
                const jY = y + (Math.random() - 0.5) * 0.012;
                
                const val = heartEquation(jX, jY);

                if (val <= 0) {
                    const dot = document.createElement("div");
                    dot.classList.add("heart-dot");

                    // Ripartizione perfetta dei colori a strati concentrici
                    if (val > -0.08) {
                        dot.classList.add("h-red");
                    } else if (val > -0.28) {
                        dot.classList.add("h-orange");
                    } else if (val > -0.60) {
                        dot.classList.add("h-yellow");
                    } else {
                        dot.classList.add("h-white");
                    }

                    const px = jX * scale;
                    const py = -jY * scale;

                    dot.style.transform = `translate(${px}px, ${py}px)`;
                    container.appendChild(dot);
                }
            }
        }
    }

    // SPIRALE ORIZZONTALE AD AMPIEZZA LOGARITMICA (Esattamente come il video)
    function generateSpiralGalaxy() {
        const container = document.getElementById("galaxy-vortex");
        const totalParticles = 1200; 
        const particlesArray = [];
        
        const numArms = 2; // 2 bracci speculari ad S
        const armSpread = 0.38; 

        for (let i = 0; i < totalParticles; i++) {
            const p = document.createElement("div");
            p.classList.add("galaxy-particle");

            const distRatio = Math.pow(Math.random(), 2.2);
            const radius = 25 + distRatio * 240; 

            const armAngle = (i % numArms) * ((2 * Math.PI) / numArms);
            const spiralFactor = radius * 0.028; 
            const randomScatter = (Math.random() - 0.5) * armSpread * (1.8 - distRatio);
            const finalAngle = armAngle + spiralFactor + randomScatter;

            let color, size, glow;
            if (radius < 60) {
                color = "#ffffff";
                size = Math.random() * 2.8 + 1.5;
                glow = "0 0 6px #ffffff, 0 0 3px #ff0055";
            } else if (radius < 130) {
                color = "#ff6a00";
                size = Math.random() * 2.2 + 1.2;
                glow = "0 0 5px #ff5500";
            } else {
                color = "#ff0044";
                size = Math.random() * 1.8 + 0.8;
                glow = "0 0 4px #ff0044";
            }

            p.style.width = size + "px";
            p.style.height = size + "px";
            p.style.backgroundColor = color;
            p.style.boxShadow = glow;

            particlesArray.push({
                element: p,
                radius: radius,
                angle: finalAngle,
                speed: 0.005 + (1 / radius) * 0.45 // Rotazione kepleriana differenziata
            });

            container.appendChild(p);
        }

        function renderGalaxy() {
            for (let i = 0; i < particlesArray.length; i++) {
                const p = particlesArray[i];
                p.angle += p.speed;

                const x = p.radius * Math.cos(p.angle);
                const y = p.radius * Math.sin(p.angle);

                p.element.style.transform = `translate(${x}px, ${y}px)`;
            }
            requestAnimationFrame(renderGalaxy);
        }
        renderGalaxy();
    }

    // FLUTTUAZIONE DELLE FOTO IN PROSPETTIVA ELLITTICA AD ANELLO
    function startOrbitEngine() {
        let rotationAngle = 0;
        const radiusX = 260; // Estensione orizzontale
        const radiusY = 75;  // Schiacciamento prospettico verticale
        const speed = 0.45;

        function animateOrbit() {
            rotationAngle -= speed;

            orbitItems.forEach(item => {
                const startDeg = parseFloat(item.getAttribute("data-angle"));
                const rad = ((startDeg + rotationAngle) * Math.PI) / 180;

                const x = radiusX * Math.cos(rad);
                // Il -50 sposta l'intera orbita verso l'alto staccandola dal disco galattico sotto
                const y = (radiusY * Math.sin(rad)) - 50; 

                const depthFactor = Math.sin(rad); // Calcola la profondità finta 3D
                const scale = 0.65 + ((depthFactor + 1) / 2) * 0.45;
                const opacity = 0.25 + ((depthFactor + 1) / 2) * 0.75;
                const zIndex = depthFactor < 0 ? 5 : 40;

                item.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
                item.style.opacity = opacity;
                item.style.zIndex = zIndex;
            });

            requestAnimationFrame(animateOrbit);
        }
        animateOrbit();
    }
});