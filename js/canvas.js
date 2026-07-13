// Canvas Animations: Floating Lanterns & Audio Visualizer

// ==========================================
// 1. FLOATING LANTERNS SKY
// ==========================================
let lanterns = [];
const preloadedWishes = [
    "FaceTimes that turn into forever.",
    "More road trips across the country.",
    "Choosing you, every single day.",
    "To learning and growing side-by-side.",
    "Laughing until our stomachs hurt.",
    "From El Paso and Nova, to our future home.",
    "Building our dreams together.",
    "Always finding our way back to each other."
];

window.initLanternsSky = function() {
    const canvas = document.getElementById('lanterns-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const container = canvas.parentElement;

    // Set canvas dimensions
    const resizeCanvas = () => {
        const rect = container.getBoundingClientRect();
        canvas.width = rect.width;
        canvas.height = rect.height;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Initialize lantern objects
    lanterns = [];
    for (let i = 0; i < 18; i++) {
        lanterns.push(createLantern(
            Math.random() * canvas.width,
            Math.random() * canvas.height + 50,
            preloadedWishes[i % preloadedWishes.length]
        ));
    }

    // Launch button listener
    const launchBtn = document.getElementById('launch-lantern-btn');
    const wishInput = document.getElementById('lantern-wish-input');
    
    // Remove old listeners to avoid duplicates
    const newLaunchBtn = launchBtn.cloneNode(true);
    launchBtn.parentNode.replaceChild(newLaunchBtn, launchBtn);

    newLaunchBtn.addEventListener('click', () => {
        const wish = wishInput.value.trim();
        if (wish) {
            // Spawn a new lantern at the bottom center
            const x = Math.random() * (canvas.width - 100) + 50;
            const y = canvas.height + 50;
            lanterns.push(createLantern(x, y, wish, true));
            wishInput.value = '';
        }
    });

    // Handle Canvas Click to view lantern messages
    canvas.addEventListener('click', (e) => {
        const rect = canvas.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const clickY = e.clientY - rect.top;

        // Find clicked lantern
        for (let i = lanterns.length - 1; i >= 0; i--) {
            const l = lanterns[i];
            const dist = Math.hypot(l.x - clickX, l.y - clickY);
            if (dist < l.size + 15) {
                if (window.openDetailModal) {
                    window.openDetailModal("A Promise Lantern", l.text);
                }
                break;
            }
        }
    });

    // Animation Loop
    let animId;
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw sky background gradient
        const skyGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
        skyGrad.addColorStop(0, '#04020a');
        skyGrad.addColorStop(0.5, '#0e0b24');
        skyGrad.addColorStop(1, '#1b1238');
        ctx.fillStyle = skyGrad;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Draw and update lanterns
        lanterns.forEach((l, idx) => {
            // Draw lantern glow
            const glowGrad = ctx.createRadialGradient(l.x, l.y, 2, l.x, l.y, l.size * 2);
            glowGrad.addColorStop(0, 'rgba(255, 235, 170, 1)');
            glowGrad.addColorStop(0.3, 'rgba(255, 170, 70, 0.7)');
            glowGrad.addColorStop(0.8, 'rgba(255, 100, 30, 0.2)');
            glowGrad.addColorStop(1, 'rgba(255, 100, 30, 0)');
            
            ctx.fillStyle = glowGrad;
            ctx.beginPath();
            ctx.arc(l.x, l.y, l.size * 2.5, 0, Math.PI * 2);
            ctx.fill();

            // Draw lantern body
            ctx.fillStyle = 'rgba(255, 240, 200, 0.95)';
            ctx.beginPath();
            ctx.moveTo(l.x - l.size * 0.5, l.y - l.size * 0.8);
            ctx.lineTo(l.x + l.size * 0.5, l.y - l.size * 0.8);
            ctx.lineTo(l.x + l.size * 0.7, l.y + l.size * 0.8);
            ctx.lineTo(l.x - l.size * 0.7, l.y + l.size * 0.8);
            ctx.closePath();
            ctx.fill();

            // Draw little gold wooden frame details
            ctx.strokeStyle = '#d4af37';
            ctx.lineWidth = 1;
            ctx.stroke();

            // Draw tiny burning flame inside
            const flameGrad = ctx.createRadialGradient(l.x, l.y + l.size * 0.2, 1, l.x, l.y + l.size * 0.2, l.size * 0.5);
            flameGrad.addColorStop(0, 'white');
            flameGrad.addColorStop(0.4, 'rgba(255, 200, 0, 1)');
            flameGrad.addColorStop(1, 'rgba(255, 50, 0, 0)');
            ctx.fillStyle = flameGrad;
            ctx.beginPath();
            ctx.arc(l.x, l.y + l.size * 0.2, l.size * 0.5, 0, Math.PI * 2);
            ctx.fill();

            // Motion physics
            l.y -= l.speed;
            l.x += Math.sin(l.wobbleSpeed + (l.y * 0.01)) * 0.4; // Gentle swaying

            // If lantern floats off-screen, wrap it to bottom
            if (l.y < -l.size * 3) {
                if (l.isCustom) {
                    // Custom ones expire so they don't clog
                    lanterns.splice(idx, 1);
                } else {
                    l.y = canvas.height + 50;
                    l.x = Math.random() * canvas.width;
                }
            }
        });

        animId = requestAnimationFrame(animate);
    }
    animate();
};

function createLantern(x, y, text, isCustom = false) {
    return {
        x: x,
        y: y,
        size: Math.random() * 8 + 8,
        speed: Math.random() * 0.4 + 0.3 + (isCustom ? 0.3 : 0),
        wobbleSpeed: Math.random() * 100,
        text: text,
        isCustom: isCustom
    };
}


// ==========================================
// 2. AUDIO SYNTHESIZER & HEART VISUALIZER
// ==========================================
let audioCtx = null;
let synthInterval = null;
let isPlaying = false;
let analyser = null;

// Warm anniversary chord progression (Synthesized using Web Audio API nodes)
const chords = [
    [130.81, 164.81, 196.00, 246.94], // Cmaj7 (C3, E3, G3, B3)
    [110.00, 130.81, 164.81, 220.00], // Am7 (A2, C3, E3, A3)
    [87.31, 130.81, 174.61, 220.00],  // Fmaj7 (F2, C3, F3, A3)
    [98.00, 146.83, 196.00, 246.94]   // G6 (G2, D3, G3, B3)
];
let chordIndex = 0;

window.initMusicVisualizer = function() {
    const canvas = document.getElementById('music-visualizer-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = 200;

    const playBtn = document.getElementById('play-pause-btn');
    const trackTitle = document.getElementById('track-title');
    trackTitle.textContent = "Anniversary Synth Serenade";

    // Setup Play/Pause interaction
    playBtn.onclick = () => {
        if (!isPlaying) {
            startAudio();
            playBtn.textContent = "⏸";
            playBtn.classList.remove('play');
            isPlaying = true;
        } else {
            stopAudio();
            playBtn.textContent = "▶";
            playBtn.classList.add('play');
            isPlaying = false;
        }
    };

    // Draw visualizer heartbeat wave
    let phase = 0;
    function drawWave() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        let dataArray = new Uint8Array(0);
        let heartScale = 1.0;

        if (analyser && isPlaying) {
            const bufferLength = analyser.frequencyBinCount;
            dataArray = new Uint8Array(bufferLength);
            analyser.getByteFrequencyData(dataArray);

            // Calculate average volume to scale the heart size
            let sum = 0;
            for (let i = 0; i < bufferLength; i++) {
                sum += dataArray[i];
            }
            const average = sum / bufferLength;
            heartScale = 1.0 + (average / 180);
        } else if (isPlaying) {
            // Mock pulse
            heartScale = 1.0 + Math.abs(Math.sin(Date.now() * 0.005)) * 0.15;
        }

        // 1. Draw glowing heart in center
        ctx.save();
        ctx.translate(canvas.width / 2, canvas.height / 2);
        ctx.scale(heartScale, heartScale);
        
        ctx.fillStyle = 'rgba(255, 143, 163, 0.04)';
        ctx.strokeStyle = 'rgba(255, 143, 163, 0.6)';
        ctx.shadowBlur = 15;
        ctx.shadowColor = 'rgba(255, 143, 163, 0.8)';
        ctx.lineWidth = 3;

        ctx.beginPath();
        // Parametric Heart Equation
        for (let t = 0; t <= Math.PI * 2; t += 0.02) {
            const x = 16 * Math.pow(Math.sin(t), 3) * 3;
            const y = -(13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t)) * 3;
            if (t === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        // 2. Draw audio wave line crossing through the heart
        ctx.beginPath();
        ctx.strokeStyle = 'rgba(255, 181, 167, 0.5)';
        ctx.lineWidth = 2;
        ctx.shadowBlur = 0;

        const sliceWidth = canvas.width / 100;
        let x = 0;

        for (let i = 0; i < 100; i++) {
            let yVal = 0;
            if (dataArray.length > 0) {
                // Map frequency data to wave offset
                yVal = (dataArray[i % dataArray.length] / 255) * 50;
            } else if (isPlaying) {
                // Sine wave simulation
                yVal = Math.sin(i * 0.2 + phase) * 15;
            }
            
            const y = (canvas.height / 2) + yVal;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
            x += sliceWidth;
        }
        ctx.stroke();

        phase += 0.08;
        requestAnimationFrame(drawWave);
    }
    drawWave();
};

// Web Audio API Synthesizer player
function startAudio() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        analyser = audioCtx.createAnalyser();
        analyser.fftSize = 256;
    }

    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }

    // Play initial chord
    playChord(chords[chordIndex]);

    // Loop progressions
    synthInterval = setInterval(() => {
        chordIndex = (chordIndex + 1) % chords.length;
        playChord(chords[chordIndex]);
    }, 4000);
}

function stopAudio() {
    if (synthInterval) {
        clearInterval(synthInterval);
    }
}

function playChord(frequencies) {
    if (!audioCtx) return;

    const chordTime = audioCtx.currentTime;
    
    // Master gain node
    const masterGain = audioCtx.createGain();
    masterGain.gain.setValueAtTime(0.08, chordTime); // Low cozy volume
    masterGain.gain.exponentialRampToValueAtTime(0.001, chordTime + 3.8);
    masterGain.connect(analyser);
    analyser.connect(audioCtx.destination);

    // Play multiple notes forming the chord
    frequencies.forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();

        // Warm triangle wave for retro-loving tone
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, chordTime);
        
        // Stagger onset slightly to mimic human finger-strumming
        const offset = idx * 0.04;
        gainNode.gain.setValueAtTime(0, chordTime);
        gainNode.gain.linearRampToValueAtTime(0.3, chordTime + 0.1 + offset);
        gainNode.gain.exponentialRampToValueAtTime(0.01, chordTime + 3.5 + offset);

        osc.connect(gainNode);
        gainNode.connect(masterGain);
        
        osc.start(chordTime + offset);
        osc.stop(chordTime + 3.8 + offset);
    });
}
