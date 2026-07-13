// Upgraded Canvas Animations: Floating Lanterns & Audio Visualizer & Quiz Payoffs

// ==========================================
// 1. FLOATING LANTERNS SKY & LAUNCH PARTICLES
// ==========================================
let lanterns = [];
let launchParticles = [];
const preloadedWishes = [
    "FaceTimes that turn into forever.",
    "More trips together, exploring new horizons.",
    "Finally ending the long-distance chapter and sharing our own home.",
    "Decorating our future place with all the gifts we've saved.",
    "Our first trip to El Salvador together to see your roots.",
    "Always finding our way back to each other, no matter the distance.",
    "I promise to always bring you Trader Joe's spicy tortilla roll chips.",
    "I promise to keep making you feel wanted, loved, and desired every day.",
    "Going to Billy Beez with Lou and pretending we're parents.",
    "I promise to always keep you laughing, even if I have to press Goofy again."
];

window.initLanternsSky = function() {
    const canvas = document.getElementById('lanterns-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const container = canvas.parentElement;

    const resizeCanvas = () => {
        const rect = container.getBoundingClientRect();
        canvas.width = rect.width;
        canvas.height = rect.height;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Initialize lanterns
    lanterns = [];
    launchParticles = [];
    for (let i = 0; i < 18; i++) {
        lanterns.push(createLantern(
            Math.random() * canvas.width,
            Math.random() * canvas.height + 40,
            preloadedWishes[i % preloadedWishes.length]
        ));
    }

    // Launch Button Handler
    const launchBtn = document.getElementById('launch-lantern-btn');
    const wishInput = document.getElementById('lantern-wish-input');
    
    const newLaunchBtn = launchBtn.cloneNode(true);
    launchBtn.parentNode.replaceChild(newLaunchBtn, launchBtn);

    newLaunchBtn.addEventListener('click', () => {
        const wish = wishInput.value.trim();
        if (wish) {
            const x = Math.random() * (canvas.width - 120) + 60;
            const y = canvas.height + 40;
            
            // Create custom lantern
            const newLantern = createLantern(x, y, wish, true);
            lanterns.push(newLantern);
            
            // Trigger spark explosion trail at spawn point
            createLaunchSparks(x, y);
            
            wishInput.value = '';
        }
    });

    // Mouse vectors for hover deflection (Breeze effect)
    let lastMouseX = -1000;
    let lastMouseY = -1000;

    canvas.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        lastMouseX = e.clientX - rect.left;
        lastMouseY = e.clientY - rect.top;
    });

    canvas.addEventListener('mouseleave', () => {
        lastMouseX = -1000;
        lastMouseY = -1000;
    });

    canvas.addEventListener('click', (e) => {
        const rect = canvas.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const clickY = e.clientY - rect.top;

        for (let i = lanterns.length - 1; i >= 0; i--) {
            const l = lanterns[i];
            const dist = Math.hypot(l.x - clickX, l.y - clickY);
            if (dist < l.size + 20) {
                if (window.openDetailModal) {
                    window.openDetailModal("A Promise Lantern", l.text);
                }
                break;
            }
        }
    });

    function createLaunchSparks(x, y) {
        for (let i = 0; i < 25; i++) {
            launchParticles.push({
                x: x,
                y: y,
                vx: Math.random() * 2 - 1,
                vy: Math.random() * -3 - 1,
                size: Math.random() * 2 + 1,
                color: `rgba(243, 208, 96, ${Math.random() * 0.7 + 0.3})`,
                life: 1.0,
                decay: Math.random() * 0.02 + 0.015
            });
        }
    }

    // Animation loop
    let animId;
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Sky background gradient
        const skyGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
        skyGrad.addColorStop(0, '#05030f');
        skyGrad.addColorStop(0.5, '#0a0720');
        skyGrad.addColorStop(1, '#130d2d');
        ctx.fillStyle = skyGrad;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        let currentHovered = null;
        const time = Date.now() * 0.003;

        // 1. Draw and update lanterns
        lanterns.forEach((l, idx) => {
            // Flicker scale
            const flicker = Math.sin(time + l.wobbleSpeed) * 0.08 + 1.0;

            // Draw volumetric radial fire glow
            const glowGrad = ctx.createRadialGradient(l.x, l.y + l.size * 0.2, 1, l.x, l.y + l.size * 0.2, l.size * 2.8 * flicker);
            glowGrad.addColorStop(0, 'rgba(255, 240, 200, 1)');
            glowGrad.addColorStop(0.2, 'rgba(243, 208, 96, 0.75)');
            glowGrad.addColorStop(0.6, 'rgba(255, 120, 60, 0.25)');
            glowGrad.addColorStop(1, 'rgba(255, 120, 60, 0)');
            
            ctx.fillStyle = glowGrad;
            ctx.beginPath();
            ctx.arc(l.x, l.y + l.size * 0.2, l.size * 3 * flicker, 0, Math.PI * 2);
            ctx.fill();

            // Draw 3D paper lantern cylinder shape
            ctx.fillStyle = 'rgba(255, 245, 210, 0.95)';
            ctx.beginPath();
            ctx.moveTo(l.x - l.size * 0.5, l.y - l.size * 0.8);
            ctx.quadraticCurveTo(l.x, l.y - l.size * 0.95, l.x + l.size * 0.5, l.y - l.size * 0.8); // Rounded top
            ctx.lineTo(l.x + l.size * 0.65, l.y + l.size * 0.7);
            ctx.quadraticCurveTo(l.x, l.y + l.size * 0.85, l.x - l.size * 0.65, l.y + l.size * 0.7); // Rounded bottom
            ctx.closePath();
            ctx.fill();

            // Draw bottom wooden ring
            ctx.strokeStyle = '#ca9626';
            ctx.lineWidth = 1.8;
            ctx.stroke();

            // Draw hot center flame core
            const flameGrad = ctx.createRadialGradient(l.x, l.y + l.size * 0.45, 1, l.x, l.y + l.size * 0.45, l.size * 0.4 * flicker);
            flameGrad.addColorStop(0, '#ffffff');
            flameGrad.addColorStop(0.5, 'rgba(243, 208, 96, 1)');
            flameGrad.addColorStop(1, 'rgba(255, 70, 0, 0)');
            ctx.fillStyle = flameGrad;
            ctx.beginPath();
            ctx.arc(l.x, l.y + l.size * 0.45, l.size * 0.5 * flicker, 0, Math.PI * 2);
            ctx.fill();

            // Render text next to custom lanterns
            if (l.isCustom) {
                ctx.save();
                ctx.font = "italic 600 12px 'Inter', sans-serif";
                ctx.fillStyle = "#f3d060";
                ctx.shadowBlur = 8;
                ctx.shadowColor = "#f3d060";
                ctx.textAlign = "center";
                ctx.fillText(l.text, l.x, l.y - l.size * 1.6);
                ctx.restore();
            }

            // Deflection vectors (Interactive Wind Breeze)
            const dx = l.x - lastMouseX;
            const dy = l.y - lastMouseY;
            const dist = Math.hypot(dx, dy);
            if (dist < 130) {
                const force = (130 - dist) / 130; // Closer is stronger
                l.x += (dx / dist) * force * 2.2;
            }

            // Slow rising float
            l.y -= l.speed;
            l.x += Math.sin(l.wobbleSpeed + (l.y * 0.008)) * 0.35; // Gentle sway

            const markerDist = Math.hypot(l.x - lastMouseX, l.y - lastMouseY);
            if (markerDist < l.size + 25) {
                currentHovered = l;
            }

            if (l.y < -l.size * 3) {
                if (l.isCustom) {
                    lanterns.splice(idx, 1);
                } else {
                    l.y = canvas.height + 40;
                    l.x = Math.random() * canvas.width;
                }
            }
        });

        // 2. Draw and update launch sparks
        launchParticles.forEach((p, idx) => {
            p.x += p.vx;
            p.y += p.vy;
            p.life -= p.decay;

            ctx.fillStyle = p.color;
            ctx.globalAlpha = p.life;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.globalAlpha = 1.0; // Reset alpha

            if (p.life <= 0) {
                launchParticles.splice(idx, 1);
            }
        });

        // HTML Tooltip overlay rendering
        const tooltip = document.getElementById('lantern-tooltip');
        if (currentHovered) {
            canvas.style.cursor = 'pointer';
            if (tooltip) {
                tooltip.textContent = currentHovered.text;
                const xPercent = (currentHovered.x / canvas.width) * 100;
                const yPercent = (currentHovered.y / canvas.height) * 100;
                tooltip.style.left = `${xPercent}%`;
                tooltip.style.top = `${yPercent}%`;
                tooltip.classList.add('visible');
                tooltip.classList.remove('hidden');
            }
        } else {
            canvas.style.cursor = 'default';
            if (tooltip) {
                tooltip.classList.remove('visible');
                tooltip.classList.add('hidden');
            }
        }

        animId = requestAnimationFrame(animate);
    }
    animate();
};

function createLantern(x, y, text, isCustom = false) {
    return {
        x: x,
        y: y,
        size: Math.random() * 8 + 9 + (isCustom ? 7 : 0),
        speed: Math.random() * 0.35 + 0.25 + (isCustom ? 0.35 : 0),
        wobbleSpeed: Math.random() * 100,
        text: text,
        isCustom: isCustom
    };
}


// ==========================================
// 2. MEMORY QUIZ LOGIC & TICKETING SYSTEM
// ==========================================
const quizQuestions = [
    {
        question: "When we had our very first kiss on the quad during the HSF networking time, what funny thing happened?",
        options: [
            "I stepped on your foot",
            "I accidentally bit your lip a little",
            "I sneezed mid-kiss"
        ],
        correct: 1,
        feedback: "Ouch, but still cute! 💋 I couldn't believe Mimi (you) were real and so pretty in person and bubbly!"
    },
    {
        question: "Where did we eat acai bowls during my surprise move-in visit to Pomona College?",
        options: [
            "Blue Bowl",
            "Ubatuba Acai",
            "Nekter"
        ],
        correct: 1,
        feedback: "Yes! Plus, I got to help you carry your stuff up the Oldenborg building stairs during that visit (RIP Oldenborg!). 📦"
    },
    {
        question: "What did I bring you at the Austin Airport before your close-call TSA dash?",
        options: [
            "Trader Joe's Spicy Tortilla Roll chips",
            "A beautiful bouquet of flowers",
            "A book to read on the flight"
        ],
        correct: [0, 1],
        feedback: "Correct! I brought you both, though you told me to keep the chips! Turns out that TSA line was a close call! 🌶️💐"
    },
    {
        question: "Which Disney character had the nerve to slyly flirt with you at California Adventure?",
        options: [
            "Mickey Mouse",
            "Goofy",
            "Donald Duck"
        ],
        correct: 1,
        feedback: "Yeah, Goofy! I had to press him and tell him to watch it. No one flirts with my girl! 🐶👀"
    },
    {
        question: "What awkward topic was I yapping about on our first Cane's date?",
        options: [
            "How much I love cryptocurrency",
            "Putting black pepper in my ketchup",
            "My childhood fear of chickens"
        ],
        correct: 1,
        feedback: "Classic yapper! But hey, putting hot sauce in the Cane's sauce is a game changer! 🐔🌶️"
    }
];

let currentQuestionIndex = 0;
let quizScore = 0;

window.initMemoryQuiz = function() {
    const startScreen = document.getElementById('quiz-screen-start');
    const questionScreen = document.getElementById('quiz-screen-question');
    const resultScreen = document.getElementById('quiz-screen-result');
    const startBtn = document.getElementById('start-quiz-btn');
    const nextBtn = document.getElementById('next-question-btn');
    
    if (!startScreen || !questionScreen || !resultScreen || !startBtn || !nextBtn) return;

    currentQuestionIndex = 0;
    quizScore = 0;

    startScreen.classList.remove('hidden');
    questionScreen.classList.add('hidden');
    resultScreen.classList.add('hidden');

    startBtn.onclick = () => {
        startScreen.classList.add('hidden');
        questionScreen.classList.remove('hidden');
        showQuestion();
    };

    nextBtn.onclick = () => {
        currentQuestionIndex++;
        if (currentQuestionIndex < quizQuestions.length) {
            showQuestion();
        } else {
            showResults();
        }
    };
};

function showQuestion() {
    const qText = document.getElementById('quiz-question-text');
    const optionsContainer = document.getElementById('quiz-options-container');
    const feedbackText = document.getElementById('quiz-feedback-text');
    const nextBtn = document.getElementById('next-question-btn');
    const progressFill = document.getElementById('quiz-progress-fill');

    if (!qText || !optionsContainer || !feedbackText || !nextBtn || !progressFill) return;

    const q = quizQuestions[currentQuestionIndex];
    qText.textContent = q.question;
    feedbackText.classList.add('hidden');
    nextBtn.classList.add('hidden');

    // Update progress bar width
    const progress = (currentQuestionIndex / quizQuestions.length) * 100;
    progressFill.style.width = `${progress}%`;

    optionsContainer.replaceChildren();

    q.options.forEach((option, idx) => {
        const btn = document.createElement('button');
        btn.className = 'quiz-option-btn';
        btn.textContent = option;
        btn.onclick = () => selectOption(idx);
        optionsContainer.appendChild(btn);
    });
}

function selectOption(selectedIdx) {
    const q = quizQuestions[currentQuestionIndex];
    const optionsContainer = document.getElementById('quiz-options-container');
    const feedbackText = document.getElementById('quiz-feedback-text');
    const nextBtn = document.getElementById('next-question-btn');

    if (!optionsContainer || !feedbackText || !nextBtn) return;

    const buttons = optionsContainer.querySelectorAll('.quiz-option-btn');
    buttons.forEach((btn, idx) => {
        btn.disabled = true;
        const isCorrect = Array.isArray(q.correct) ? q.correct.includes(idx) : idx === q.correct;
        if (isCorrect) {
            btn.classList.add('correct');
        } else if (idx === selectedIdx) {
            btn.classList.add('wrong');
        }
    });

    const isSelectedCorrect = Array.isArray(q.correct) ? q.correct.includes(selectedIdx) : selectedIdx === q.correct;
    if (isSelectedCorrect) {
        quizScore++;
    }

    feedbackText.textContent = q.feedback;
    feedbackText.classList.remove('hidden');
    nextBtn.classList.remove('hidden');
}

function showResults() {
    const questionScreen = document.getElementById('quiz-screen-question');
    const resultScreen = document.getElementById('quiz-screen-result');
    const progressFill = document.getElementById('quiz-progress-fill');

    if (!questionScreen || !resultScreen || !progressFill) return;

    questionScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    progressFill.style.width = "100%";

    resultScreen.replaceChildren();

    const resultBody = document.createElement('div');
    resultBody.className = 'quiz-sub-screen';

    const title = document.createElement('h3');
    title.textContent = `Quiz Completed! Score: ${quizScore}/${quizQuestions.length}`;
    resultBody.appendChild(title);
    
    const p = document.createElement('p');
    p.textContent = "You did amazing! Here is your special boarding pass:";
    resultBody.appendChild(p);

    // Dynamic Boarding Pass wrapper structure
    const ticketWrapper = document.createElement('div');
    ticketWrapper.className = 'ticket-wrapper';

    ticketWrapper.innerHTML = `
        <div class="boarding-pass" id="boarding-pass-card">
            <!-- Flight approved stamp overlay -->
            <div class="flight-stamp">
                <span>Approved</span>
                <span class="stamp-sub">Mimi & Inan</span>
            </div>
            
            <div class="pass-header">
                <h4>BOARDING PASS</h4>
                <span class="plane-icon">✈️</span>
            </div>
            <div class="pass-body">
                <div class="pass-row">
                    <div class="pass-col left">
                        <span class="pass-label">PASSENGER NAME</span>
                        <span class="pass-value">Mimi and Inan</span>
                    </div>
                    <div class="pass-col right">
                        <span class="pass-label">FLIGHT</span>
                        <span class="pass-value accent">4-YEARS</span>
                    </div>
                </div>
                <div class="pass-row">
                    <div class="pass-col left">
                        <span class="pass-label">FROM</span>
                        <span class="pass-value">Wherever we are</span>
                    </div>
                    <div class="pass-col right">
                        <span class="pass-label">TO</span>
                        <span class="pass-value">EL SALVADOR 🇸🇻</span>
                    </div>
                </div>
                <div class="pass-row">
                    <div class="pass-col left">
                        <span class="pass-label">DEPARTURE</span>
                        <span class="pass-value">Our Future</span>
                    </div>
                    <div class="pass-col right">
                        <span class="pass-label">SEAT</span>
                        <span class="pass-value accent">1A (Next to you)</span>
                    </div>
                </div>
                <div class="pass-divider"></div>
                <div class="pass-message">
                    "This ticket is officially unlocked! Valid for a future flight with you to explore your roots in El Salvador. Even though I don't think I'll be able to make it this time around since flights are a bit pricey, I'm truly hoping we can go together one day soon! I love you so much, my pretty little lady! ❤️"
                </div>
            </div>
            <div class="pass-footer">
                <div class="pass-barcode"></div>
            </div>
        </div>
    `;

    resultBody.appendChild(ticketWrapper);

    const restartBtn = document.createElement('button');
    restartBtn.className = 'quiz-btn-primary';
    restartBtn.style.marginTop = '1.2rem';
    restartBtn.textContent = 'Play Again';
    restartBtn.onclick = () => {
        window.initMemoryQuiz();
    };
    resultBody.appendChild(restartBtn);
    resultScreen.appendChild(resultBody);

    // Trigger flight stamp-down animation after delay
    setTimeout(() => {
        const passCard = document.getElementById('boarding-pass-card');
        if (passCard) {
            passCard.classList.add('approved');
        }
    }, 450);
}


// ==========================================
// 3. AUDIO VISUALIZER OSCILLATING PULSES
// ==========================================
function updateMusicVisualizer() {
    const wave = document.querySelector('.music-visualizer-wave');
    if (!wave) return;
    
    let scale = 1.0;
    let opacity = 0.0;
    
    if (window.audioController && window.audioController.isPlaying) {
        const analyser = window.audioController.analyser;
        const bufferLength = analyser.frequencyBinCount;
        const dataArray = new Uint8Array(bufferLength);
        analyser.getByteFrequencyData(dataArray);
        
        // Calculate average frequency volume
        let sum = 0;
        for (let i = 0; i < bufferLength; i++) {
            sum += dataArray[i];
        }
        const average = sum / bufferLength;
        
        // Scale maps to volume
        scale = 1.0 + (average / 255) * 0.95;
        opacity = 0.2 + (average / 255) * 0.8;
    }
    
    wave.style.transform = `translate(-50%, -50%) scale(${scale})`;
    wave.style.opacity = opacity;
    
    requestAnimationFrame(updateMusicVisualizer);
}

// Start Visualizer Loop on DOM Load
document.addEventListener('DOMContentLoaded', () => {
    updateMusicVisualizer();
});
