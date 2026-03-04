// === BENTO PORTFOLIO — script.js ===

document.addEventListener('DOMContentLoaded', () => {

    // ─── 1. PARTICLE BACKGROUND ───
    const canvas = document.getElementById('particles-canvas');
    const ctx = canvas.getContext('2d');
    let particles = [];
    const PARTICLE_COUNT = 60;

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Particle {
        constructor() {
            this.reset();
        }
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 0.5;
            this.speedX = (Math.random() - 0.5) * 0.4;
            this.speedY = (Math.random() - 0.5) * 0.4;
            this.opacity = Math.random() * 0.3 + 0.05;
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
            if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
        }
        draw() {
            const theme = document.documentElement.getAttribute('data-theme');
            const color = theme === 'light' ? '108, 92, 231' : '108, 92, 231';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${color}, ${this.opacity})`;
            ctx.fill();
        }
    }

    for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push(new Particle());
    }

    function drawConnections() {
        const theme = document.documentElement.getAttribute('data-theme');
        const color = theme === 'light' ? '108, 92, 231' : '108, 92, 231';
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 120) {
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(${color}, ${0.05 * (1 - dist / 120)})`;
                    ctx.lineWidth = 0.5;
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        drawConnections();
        requestAnimationFrame(animateParticles);
    }
    animateParticles();


    // ─── 2. TERMINAL EMULATOR ───
    const terminalOutput = document.getElementById('terminal-output');
    const commands = [
        { cmd: 'whoami', response: 'Shravan Pai' },
        { cmd: 'cat role.txt', response: 'MCA Student · Developer · Security Researcher' },
        { cmd: 'cat interests.txt', response: '🛡️ Cybersecurity\n📊 Data Analytics' },
        { cmd: 'ls skills/', response: 'python/  react/  ml/  networking/  security/  sql/' },
        { cmd: 'echo $STATUS', response: '🟢 Available for opportunities' },
        { cmd: 'cat motto.txt', response: '"Build smart. Stay secure. Analyze everything."' },
    ];

    let cmdIndex = 0;
    let charIndex = 0;
    let isTypingCmd = true;
    let currentLine = null;

    function typeTerminal() {
        if (cmdIndex >= commands.length) {
            // Loop back after a pause
            setTimeout(() => {
                terminalOutput.innerHTML = '';
                cmdIndex = 0;
                charIndex = 0;
                isTypingCmd = true;
                currentLine = null;
                typeTerminal();
            }, 4000);
            return;
        }

        const { cmd, response } = commands[cmdIndex];

        if (isTypingCmd) {
            if (charIndex === 0) {
                // Create new prompt line
                currentLine = document.createElement('div');
                currentLine.className = 'terminal-line';
                currentLine.innerHTML = `<span class="prompt">$</span> <span class="typing"></span><span class="cursor">▌</span>`;
                terminalOutput.appendChild(currentLine);
                // Remove initial line if it's the first ever
                const initial = terminalOutput.querySelector('#terminal-text');
                if (initial) initial.closest('.terminal-line').remove();
            }

            const typingSpan = currentLine.querySelector('.typing');
            if (charIndex < cmd.length) {
                typingSpan.textContent += cmd[charIndex];
                charIndex++;
                setTimeout(typeTerminal, 50 + Math.random() * 40);
            } else {
                // Remove cursor, show response
                const cursor = currentLine.querySelector('.cursor');
                if (cursor) cursor.remove();
                isTypingCmd = false;
                charIndex = 0;
                setTimeout(typeTerminal, 300);
            }
        } else {
            // Show response
            const responseDiv = document.createElement('div');
            responseDiv.className = 'terminal-response';
            responseDiv.textContent = response;
            terminalOutput.appendChild(responseDiv);

            // Add spacer
            const spacer = document.createElement('div');
            spacer.className = 'terminal-newline';
            terminalOutput.appendChild(spacer);

            // Scroll to bottom
            terminalOutput.scrollTop = terminalOutput.scrollHeight;

            cmdIndex++;
            charIndex = 0;
            isTypingCmd = true;
            setTimeout(typeTerminal, 800);
        }
    }

    setTimeout(typeTerminal, 600);


    // ─── 3. LIVE CLOCK ───
    function updateClock() {
        const now = new Date();
        const hours = now.getHours().toString().padStart(2, '0');
        const minutes = now.getMinutes().toString().padStart(2, '0');
        const seconds = now.getSeconds().toString().padStart(2, '0');

        document.getElementById('clock-time').textContent = `${hours}:${minutes}`;
        document.getElementById('clock-seconds').textContent = `:${seconds}`;

        const options = { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' };
        document.getElementById('clock-date').textContent = now.toLocaleDateString('en-IN', options);
    }
    updateClock();
    setInterval(updateClock, 1000);


    // ─── 4. SKILL RADAR CHART ───
    const radarCanvas = document.getElementById('radar-chart');
    if (radarCanvas) {
        const rctx = radarCanvas.getContext('2d');
        const skills = [
            { label: 'Python', value: 0.8 },
            { label: 'Security', value: 0.85 },
            { label: 'React', value: 0.7 },
            { label: 'Data', value: 0.75 },
            { label: 'SQL', value: 0.7 },
            { label: 'ML', value: 0.65 },
        ];

        function drawRadar() {
            const w = radarCanvas.width;
            const h = radarCanvas.height;
            const cx = w / 2;
            const cy = h / 2;
            const maxR = Math.min(w, h) / 2 - 30;
            const sides = skills.length;
            const angleStep = (Math.PI * 2) / sides;

            rctx.clearRect(0, 0, w, h);

            // Get computed styles for theme awareness
            const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
            const gridColor = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)';
            const labelColor = isDark ? '#7a7a95' : '#5a5a70';

            // Draw concentric polygons
            for (let ring = 1; ring <= 5; ring++) {
                const r = (maxR / 5) * ring;
                rctx.beginPath();
                for (let i = 0; i < sides; i++) {
                    const angle = angleStep * i - Math.PI / 2;
                    const x = cx + r * Math.cos(angle);
                    const y = cy + r * Math.sin(angle);
                    i === 0 ? rctx.moveTo(x, y) : rctx.lineTo(x, y);
                }
                rctx.closePath();
                rctx.strokeStyle = gridColor;
                rctx.lineWidth = 1;
                rctx.stroke();
            }

            // Draw axes
            for (let i = 0; i < sides; i++) {
                const angle = angleStep * i - Math.PI / 2;
                rctx.beginPath();
                rctx.moveTo(cx, cy);
                rctx.lineTo(cx + maxR * Math.cos(angle), cy + maxR * Math.sin(angle));
                rctx.strokeStyle = gridColor;
                rctx.stroke();
            }

            // Draw data polygon
            rctx.beginPath();
            for (let i = 0; i < sides; i++) {
                const angle = angleStep * i - Math.PI / 2;
                const r = maxR * skills[i].value;
                const x = cx + r * Math.cos(angle);
                const y = cy + r * Math.sin(angle);
                i === 0 ? rctx.moveTo(x, y) : rctx.lineTo(x, y);
            }
            rctx.closePath();
            const gradient = rctx.createLinearGradient(0, 0, w, h);
            gradient.addColorStop(0, 'rgba(108, 92, 231, 0.3)');
            gradient.addColorStop(1, 'rgba(0, 206, 201, 0.3)');
            rctx.fillStyle = gradient;
            rctx.fill();
            rctx.strokeStyle = '#6c5ce7';
            rctx.lineWidth = 2;
            rctx.stroke();

            // Draw data points
            for (let i = 0; i < sides; i++) {
                const angle = angleStep * i - Math.PI / 2;
                const r = maxR * skills[i].value;
                const x = cx + r * Math.cos(angle);
                const y = cy + r * Math.sin(angle);
                rctx.beginPath();
                rctx.arc(x, y, 4, 0, Math.PI * 2);
                rctx.fillStyle = '#6c5ce7';
                rctx.fill();
                rctx.strokeStyle = isDark ? '#0a0a0f' : '#f5f5fa';
                rctx.lineWidth = 2;
                rctx.stroke();
            }

            // Draw labels
            rctx.font = '11px Inter, sans-serif';
            rctx.fillStyle = labelColor;
            rctx.textAlign = 'center';
            rctx.textBaseline = 'middle';
            for (let i = 0; i < sides; i++) {
                const angle = angleStep * i - Math.PI / 2;
                const labelR = maxR + 18;
                const x = cx + labelR * Math.cos(angle);
                const y = cy + labelR * Math.sin(angle);
                rctx.fillText(skills[i].label, x, y);
            }
        }
        drawRadar();

        // Redraw on theme change
        const observer = new MutationObserver(drawRadar);
        observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    }


    // ─── 5. MAGNETIC HOVER EFFECT ───
    const magneticTiles = document.querySelectorAll('.magnetic');

    magneticTiles.forEach(tile => {
        tile.addEventListener('mousemove', (e) => {
            const rect = tile.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -6;
            const rotateY = ((x - centerX) / centerX) * 6;

            tile.style.transform = `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });

        tile.addEventListener('mouseleave', () => {
            tile.style.transform = 'perspective(600px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
        });
    });


    // ─── 6. THEME TOGGLE ───
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    themeToggle.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('portfolio-theme', next);
        updateThemeIcon(next);
    });

    function updateThemeIcon(theme) {
        themeIcon.className = theme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
    }


    // ─── 7. GITHUB-STYLE HEATMAP ───
    const heatmapGrid = document.getElementById('heatmap-grid');
    const totalCells = 26 * 7; // 26 weeks × 7 days

    // Seed a pseudo-random but consistent pattern
    function seededRandom(seed) {
        const x = Math.sin(seed) * 10000;
        return x - Math.floor(x);
    }

    for (let i = 0; i < totalCells; i++) {
        const cell = document.createElement('div');
        cell.className = 'hm-cell';
        const rand = seededRandom(i * 42 + 7);
        let level;
        if (rand < 0.35) level = 0;
        else if (rand < 0.55) level = 1;
        else if (rand < 0.72) level = 2;
        else if (rand < 0.88) level = 3;
        else level = 4;
        cell.classList.add(`hm-level-${level}`);
        heatmapGrid.appendChild(cell);
    }


    // ─── 8. ROTATING QUOTES ───
    const quotes = [
        { text: "The only truly secure system is one that is powered off, cast in a block of concrete, and sealed in a lead-lined room.", author: "Gene Spafford" },
        { text: "Data is the new oil. It's valuable, but if unrefined it cannot really be used.", author: "Clive Humby" },
        { text: "In God we trust. All others must bring data.", author: "W. Edwards Deming" },
        { text: "Security is always excessive until it's not enough.", author: "Robbie Sinclair" },
        { text: "The goal is to turn data into information, and information into insight.", author: "Carly Fiorina" },
        { text: "Hackers are breaking the systems for profit. Before, it was about intellectual curiosity and pursuit of knowledge.", author: "Kevin Mitnick" },
        { text: "Without big data analytics, companies are blind and deaf, wandering onto the web like deer on a freeway.", author: "Geoffrey Moore" },
    ];

    let quoteIndex = 0;
    const quoteText = document.getElementById('quote-text');
    const quoteAuthor = document.getElementById('quote-author');

    function rotateQuote() {
        quoteText.style.opacity = 0;
        quoteAuthor.style.opacity = 0;

        setTimeout(() => {
            quoteIndex = (quoteIndex + 1) % quotes.length;
            quoteText.textContent = quotes[quoteIndex].text;
            quoteAuthor.textContent = `— ${quotes[quoteIndex].author}`;
            quoteText.style.opacity = 1;
            quoteAuthor.style.opacity = 1;
        }, 500);
    }
    setInterval(rotateQuote, 8000);


    // ─── 9. KONAMI CODE EASTER EGG ───
    const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'KeyB', 'KeyA'];
    let konamiIndex = 0;
    const easterEgg = document.getElementById('easter-egg');

    document.addEventListener('keydown', (e) => {
        if (e.code === konamiCode[konamiIndex]) {
            konamiIndex++;
            if (konamiIndex === konamiCode.length) {
                easterEgg.classList.add('active');
                konamiIndex = 0;

                // Add confetti-like particles temporarily
                document.body.style.overflow = 'hidden';
                setTimeout(() => {
                    easterEgg.classList.remove('active');
                    document.body.style.overflow = '';
                }, 4000);
            }
        } else {
            konamiIndex = 0;
        }
    });

    // Click to dismiss easter egg
    easterEgg.addEventListener('click', () => {
        easterEgg.classList.remove('active');
        document.body.style.overflow = '';
    });


    // ─── 10. CONTACT FORM ───
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                message: document.getElementById('message').value
            };
            console.log('Form Submitted:', formData);

            // Animated feedback
            const btn = contactForm.querySelector('button');
            const originalHTML = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-check"></i> Sent!';
            btn.style.background = 'linear-gradient(135deg, #00cec9, #0984e3)';
            setTimeout(() => {
                btn.innerHTML = originalHTML;
                btn.style.background = '';
                contactForm.reset();
            }, 2500);
        });
    }

});
