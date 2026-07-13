// Upgraded Main Application Logic

// 1. Data Store
const DATA = {
    timeline: [
        {
            id: 1,
            date: "July 2022",
            title: "First Day at USC (HSF Program)",
            excerpt: "We both flew out from our hometowns—El Paso and Northern Virginia—and our paths crossed under the California sun.",
            description: "It was a warm summer day at the University of Southern California for the HSF program. Out of hundreds of students, we somehow found ourselves talking, and by the end of the program, we knew this was something incredibly special. It felt like the universe aligned perfectly.",
            image: "assets/1.jpg"
        },
        {
            id: 2,
            date: "February 2023",
            title: "Started Dating (Long Distance)",
            excerpt: "We officially made it official, starting our long-distance chapter.",
            description: "Even with 1,600 miles separating El Paso and Northern Virginia, we decided to embark on this journey together. We officially started dating, choosing love over distance.",
            image: "assets/2.jpg"
        },
        {
            id: 3,
            date: "May 2023",
            title: "Prom in El Paso & Meeting the Family",
            excerpt: "You visited El Paso for the first time to go to my prom and meet my family.",
            description: "You flew all the way to El Paso to be my prom date. You got to meet my family for the first time, and sharing that milestone together made us feel closer than ever.",
            image: "assets/3.jpg"
        },
        {
            id: 4,
            date: "August 2023",
            title: "College Era Begins",
            excerpt: "You started at Pomona College in California, and I started at UT Austin.",
            description: "A new chapter for both of us! You went to California to study at Pomona College, while I stayed in Texas to attend UT Austin. Two new pathways, but our hearts remained locked.",
            image: ["assets/4.1.jpg", "assets/4.2.jpg"]
        },
        {
            id: 5,
            date: "March 2024",
            title: "First Time in D.C. & Virginia",
            excerpt: "Visiting your family and exploring Washington D.C. for the first time.",
            description: "I took my first flight to Virginia to visit you and meet your family. We walked through Washington D.C., saw where you grew up, and it was absolutely beautiful.",
            image: "assets/5.jpg"
        },
        {
            id: 6,
            date: "July 2024",
            title: "Back in El Paso Desert",
            excerpt: "You returned to El Paso for a summer reunion.",
            description: "You came back to visit me in El Paso. Getting to share my hometown with you again and spend warm summer days together was wonderful.",
            image: "assets/6.jpg"
        },
        {
            id: 7,
            date: "August 2024",
            title: "The Dorm Move-In Surprise",
            excerpt: "Surprising you at Pomona and helping you move into your new dorm.",
            description: "I was in California for a conference, and realized my flight left the same day you arrived to move into college. I traveled from LA to Pomona to surprise you, carried heavy boxes up the dorm stairs, and spent a few precious hours by your side.",
            image: "assets/7.jpg"
        },
        {
            id: 8,
            date: "November 2024",
            title: "Autumn in Pomona College",
            excerpt: "A cozy campus visit to catch up on life.",
            description: "I flew to California to see you at Pomona. We spent our time walking around campus, getting away from classes, and talking about everything face-to-face.",
            image: "assets/8.jpg"
        },
        {
            id: 9,
            date: "December 2024",
            title: "Austin Airport Layover",
            excerpt: "Catching you during a brief layover in Austin.",
            description: "You had a layover at the Austin airport, so I rushed over to see you. We only had a few hours, but sitting in the terminal eating food and laughing together was the highlight of my winter.",
            image: "assets/9.jpg"
        },
        {
            id: 10,
            date: "May 2025",
            title: "Spontaneous Disneyland Magic",
            excerpt: "A spontaneous trip to the happiest place on earth.",
            description: "While visiting you in California, we spontaneously decided to buy tickets and go to Disneyland! We ran around the park, ate snacks, and laughed all day.",
            image: "assets/10.jpg"
        },
        {
            id: 11,
            date: "October 2025",
            title: "First Time in Austin",
            excerpt: "You came to visit me at college for the first time.",
            description: "You flew out to Austin, Texas! I was so excited to show you my campus at UT Austin, take you to my favorite local spots, and share my college life with you.",
            image: "assets/11.jpg"
        },
        {
            id: 12,
            date: "November 2025",
            title: "Austin Visit, Part 2",
            excerpt: "Visiting Austin again for more cozy memories.",
            description: "You returned to Austin in November. We spent a relaxing, loving trip together, enjoying the city and building our college routine.",
            image: "assets/12.jpg"
        },
        {
            id: 13,
            date: "January 2026",
            title: "Winter Virginia Trip",
            excerpt: "Spending the start of the year in Virginia.",
            description: "I flew to Virginia to visit you and your family again. Starting the new year together made me so excited for our future.",
            image: "assets/13.jpg"
        },
        {
            id: 14,
            date: "June 2026",
            title: "Lou's 5th Birthday in Virginia",
            excerpt: "Celebrating your little sister turning 5 years old.",
            description: "I flew to Virginia to celebrate your little sister Lou turning 5. Getting to hang out with you and your family, and celebrate Lou made me feel so welcomed and happy to be by your side.",
            image: "assets/14.jpg"
        },
        {
            id: 15,
            date: "July 2026",
            title: "UMich Research Visit (Today!)",
            excerpt: "Visiting you, Mimi, at UMich while you do summer research.",
            description: "This is where we are right now! I am visiting you, Mimi, at UMich where you are doing your research. I am presenting this website to you right now as a symbol of our journey, my honesty, and my promise to always put in the effort to grow with you. I love you!",
            image: null
        }
    ],
    commitments: [
        {
            title: "Active, Honest Listening",
            desc: "Focusing completely on understanding your thoughts and feelings without immediately jumping to defend myself.",
            completed: true
        },
        {
            title: "Making You Feel Wanted & Desired",
            desc: "Taking active, thoughtful steps to ensure you always know how deeply loved, valued, and desired you are in my life.",
            completed: true
        },
        {
            title: "Patience and Calm Reflection",
            desc: "Taking a deep breath to reflect before reacting during stressful moments, choosing kindness over impulses.",
            completed: true
        },
        {
            title: "Radical Transparency",
            desc: "Sharing my thoughts, insecurities, and plans openly and early, so we are always on the same page.",
            completed: true
        }
    ]
};

// 2. Initial Settings
let wrongAttempts = 0;
const SECRET_CODES = ["canes", "raising canes", "raising cane's"];
const HINTS = [
    { threshold: 3, text: "Hint 1: Think of a food date we went on..." },
    { threshold: 5, text: "Hint 2: A fast-food place with an extremely simple menu." },
    { threshold: 7, text: "Hint 3: They serve golden-fried tenders, crinkle-cut fries, and Texas toast." },
    { threshold: 9, text: "Hint 4: Their slogan is 'One Love!' 🐔" }
];

// Initialize Backgrounds
document.addEventListener('DOMContentLoaded', () => {
    initGlobalStarfield();
    
    document.getElementById('unlock-btn').addEventListener('click', attemptUnlock);
    document.getElementById('secret-key').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') attemptUnlock();
    });

    // Double-Click Heart Spin
    const portalHeart = document.querySelector('.heart-pulse-container');
    if (portalHeart) {
        portalHeart.addEventListener('dblclick', () => {
            const svg = portalHeart.querySelector('.heart-svg');
            if (svg) {
                svg.style.transition = 'transform 1.2s cubic-bezier(0.25, 0.8, 0.25, 1)';
                svg.style.transform = 'scale(1.8) rotate(720deg)';
                triggerLoveExplosion();
                setTimeout(() => {
                    svg.style.transform = 'scale(1) rotate(0deg)';
                }, 1200);
            }
        });
    }

    // Logo Double-Click Easter Egg
    const logoContainer = document.querySelector('.logo');
    if (logoContainer) {
        logoContainer.style.cursor = 'pointer';
        logoContainer.addEventListener('dblclick', () => {
            openDetailModal(
                "✨ A Secret Message For Mimi ✨", 
                "You found a secret! Inan loves Mimi more than all the stars in the sky, all the sand in El Paso, and all the pupusas in El Salvador! 🇸🇻✨",
                "data:image/svg+xml;charset=utf-8,%3Csvg xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' width%3D'600' height%3D'400' viewBox%3D'0%200%20600%20400'%3E%3Crect width%3D'100%25' height%3D'100%25' fill%3D'%23110c22'%2F%3E%3Ctext x%3D'50%25' y%3D'50%25' dominant-baseline%3D'middle' text-anchor%3D'middle' font-family%3D'sans-serif' font-size%3D'24' fill%3D'%23ffd700'%3E❤️ I Love You ❤️%3C%2Ftext%3E%3C%2Fsvg%3E"
            );
        });
    }

    // Envelope Wax Seal Interaction
    const waxSeal = document.getElementById('envelope-wax-seal');
    const envelope = document.getElementById('love-envelope');
    if (waxSeal && envelope) {
        waxSeal.addEventListener('click', () => {
            if (!envelope.classList.contains('open')) {
                waxSeal.classList.add('broken');
                setTimeout(() => {
                    envelope.classList.add('open');
                }, 400);
            } else {
                envelope.classList.remove('open');
                waxSeal.classList.remove('broken');
            }
        });
    }
});

function attemptUnlock() {
    const input = document.getElementById('secret-key').value.trim().toLowerCase();
    const welcomePortal = document.getElementById('welcome-portal');
    const mainApp = document.getElementById('main-app');
    const musicDeck = document.getElementById('music-deck');
    
    const hintContainer = document.getElementById('hint-container');
    const errorText = document.getElementById('welcome-error');
    const hintText = document.getElementById('welcome-hint');

    // Easter Egg: Custom portal input responses
    if (input === 'goofy') {
        openDetailModal(
            "🐶 Goofy's Apology Note",
            "He wanted me to tell you he's sorry for flirting with you at Disney! I told him you're taken. 😉❤️",
            "data:image/svg+xml;charset=utf-8,%3Csvg xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' width%3D'600' height%3D'400' viewBox%3D'0%200%20600%20400'%3E%3Crect width%3D'100%25' height%3D'100%25' fill%3D'%23110c22'%2F%3E%3Ctext x%3D'50%25' y%3D'50%25' dominant-baseline%3D'middle' text-anchor%3D'middle' font-family%3D'sans-serif' font-size%3D'24' fill%3D'%23ffd700'%3E🐶 Awh, Shucks! ❤️%3C%2Ftext%3E%3C%2Fsvg%3E"
        );
        document.getElementById('secret-key').value = '';
        return;
    }
    if (input === 'yapper') {
        openDetailModal(
            "🗣️ Yapper Alert!",
            "Inan is currently yapping about black pepper ketchup somewhere. Please send Cane's sauce immediately! 🐔",
            "data:image/svg+xml;charset=utf-8,%3Csvg xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' width%3D'600' height%3D'400' viewBox%3D'0%200%20600%20400'%3E%3Crect width%3D'100%25' height%3D'100%25' fill%3D'%23110c22'%2F%3E%3Ctext x%3D'50%25' y%3D'50%25' dominant-baseline%3D'middle' text-anchor%3D'middle' font-family%3D'sans-serif' font-size%3D'24' fill%3D'%23ffd700'%3E🗣️ yap yap yap... 🗣️%3C%2Ftext%3E%3C%2Fsvg%3E"
        );
        document.getElementById('secret-key').value = '';
        return;
    }
    if (input === 'mimi' || input === 'iloveyou' || input === 'i love you') {
        openDetailModal(
            "👑 Queen Mimi Access Granted",
            "You found a secret entry shortcut! Welcome prettiest queen. Access granted forever! 💖✨",
            "data:image/svg+xml;charset=utf-8,%3Csvg xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' width%3D'600' height%3D'400' viewBox%3D'0%200%20600%20400'%3E%3Crect width%3D'100%25' height%3D'100%25' fill%3D'%23110c22'%2F%3E%3Ctext x%3D'50%25' y%3D'50%25' dominant-baseline%3D'middle' text-anchor%3D'middle' font-family%3D'sans-serif' font-size%3D'24' fill%3D'%23ffd700'%3E👑 Hello Prettiest Queen! 👑%3C%2Ftext%3E%3C%2Fsvg%3E"
        );
        welcomePortal.style.transition = 'opacity 0.6s ease';
        welcomePortal.style.opacity = '0';
        setTimeout(() => {
            welcomePortal.classList.remove('active');
            mainApp.classList.add('active');
            if (musicDeck) {
                musicDeck.classList.remove('hidden');
                initMusicBox();
            }
            initializeMainApp();
        }, 1500);
        document.getElementById('secret-key').value = '';
        return;
    }

    if (SECRET_CODES.includes(input)) {
        // Fade out landing
        welcomePortal.style.transition = 'opacity 0.6s ease';
        welcomePortal.style.opacity = '0';
        setTimeout(() => {
            welcomePortal.classList.remove('active');
            mainApp.classList.add('active');
            
            // Show floating music deck
            if (musicDeck) {
                musicDeck.classList.remove('hidden');
                // Setup music player triggers
                initMusicBox();
            }
            
            initializeMainApp();
        }, 600);
    } else {
        wrongAttempts++;
        hintContainer.classList.remove('hidden');
        errorText.textContent = `Incorrect code (Attempt ${wrongAttempts}). Try again!`;

        let currentHint = "";
        for (let i = 0; i < HINTS.length; i++) {
            if (wrongAttempts >= HINTS[i].threshold) {
                currentHint = HINTS[i].text;
            }
        }
        
        if (currentHint) {
            hintText.textContent = currentHint;
            hintText.classList.remove('hidden');
        } else {
            hintText.textContent = "";
            hintText.classList.add('hidden');
        }

        const portalCard = document.querySelector('.portal-card');
        portalCard.style.animation = 'none';
        void portalCard.offsetWidth; // Trigger reflow
        portalCard.style.animation = 'shake 0.4s ease-in-out';
    }
}

// 3. Navigation Controls
function setupNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.app-section');

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const targetId = item.getAttribute('data-target');

            navItems.forEach(n => n.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));

            item.classList.add('active');
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.classList.add('active');
                
                if (targetId === 'map-section') {
                    if (window.drawOriginsMap) window.drawOriginsMap();
                    if (window.initMapMarkers) window.initMapMarkers();
                } else if (targetId === 'lanterns-section' && window.initLanternsSky) {
                    window.initLanternsSky();
                } else if (targetId === 'quiz-section' && window.initMemoryQuiz) {
                    window.initMemoryQuiz();
                }
            }
        });
    });
}

// 4. Modal controls
const modal = document.getElementById('detail-modal');
const modalClose = document.querySelector('.close-modal-btn');

if (modalClose) {
    modalClose.addEventListener('click', () => {
        modal.classList.remove('active');
    });
}

if (modal) {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });
}

function openDetailModal(title, text, imgSrc) {
    const bodyContent = document.getElementById('modal-body-content');
    bodyContent.replaceChildren();

    const modalBody = document.createElement('div');
    modalBody.className = 'modal-body';

    if (imgSrc) {
        if (Array.isArray(imgSrc)) {
            const imgContainer = document.createElement('div');
            imgContainer.className = 'modal-img-container-split';
            imgSrc.forEach(src => {
                const img = document.createElement('img');
                img.className = 'modal-img-split';
                img.src = src;
                img.alt = title;
                imgContainer.appendChild(img);
            });
            modalBody.appendChild(imgContainer);
        } else {
            const img = document.createElement('img');
            img.className = 'modal-img';
            img.src = imgSrc;
            img.alt = title;
            modalBody.appendChild(img);
        }
    } else {
        // Cute placeholder for blank / future memories
        const placeholder = document.createElement('div');
        placeholder.className = 'modal-img-placeholder';
        placeholder.innerHTML = `
            <div class="heart-pulse-container" style="transform: scale(0.85); margin: 1rem auto 1.5rem auto; width: 40px; height: 40px;">
                <svg class="heart-svg" viewBox="0 0 32 29.6" style="fill: var(--color-accent); width: 40px; height: 40px;">
                    <path d="M23.6,0c-3.4,0-6.3,2.7-7.6,5.6C14.7,2.7,11.8,0,8.4,0C3.8,0,0,3.8,0,8.4c0,9.4,9.5,11.9,16,21.2
                    c6.1-9.3,16-12.1,16-21.2C32,3.8,28.2,0,23.6,0z"/>
                </svg>
            </div>
            <p style="font-size: 0.95rem; color: var(--color-text-muted); font-style: italic; margin-bottom: 1.5rem;">
                Memory in the making... ✨
            </p>
        `;
        modalBody.appendChild(placeholder);
    }

    const modalTitle = document.createElement('h3');
    modalTitle.className = 'modal-title';
    modalTitle.textContent = title;
    modalBody.appendChild(modalTitle);

    const modalDesc = document.createElement('p');
    modalDesc.className = 'modal-desc';
    modalDesc.textContent = text;
    modalBody.appendChild(modalDesc);

    bodyContent.appendChild(modalBody);
    modal.classList.add('active');
}
window.openDetailModal = openDetailModal;

// 5. Injections & Renderers
function renderTimeline() {
    const container = document.getElementById('timeline-nodes-container');
    container.replaceChildren();

    DATA.timeline.forEach((milestone) => {
        const node = document.createElement('div');
        node.className = 'timeline-node';
        node.addEventListener('click', () => {
            openDetailModal(milestone.title, milestone.description, milestone.image);
        });

        const dotContainer = document.createElement('div');
        dotContainer.className = 'timeline-dot-container';
        const dot = document.createElement('div');
        dot.className = 'timeline-dot';
        dotContainer.appendChild(dot);

        const content = document.createElement('div');
        content.className = 'timeline-content glass';

        const date = document.createElement('div');
        date.className = 'timeline-date';
        date.textContent = milestone.date;

        const title = document.createElement('h3');
        title.className = 'timeline-title';
        title.textContent = milestone.title;

        const excerpt = document.createElement('p');
        excerpt.className = 'timeline-excerpt';
        excerpt.textContent = milestone.excerpt;

        content.appendChild(date);
        content.appendChild(title);
        content.appendChild(excerpt);

        node.appendChild(dotContainer);
        node.appendChild(content);
        container.appendChild(node);
    });
}

function renderCommitments() {
    const list = document.getElementById('commitments-list');
    list.replaceChildren();

    DATA.commitments.forEach((item, index) => {
        const li = document.createElement('li');
        li.className = 'habit-item';
        if (item.completed) {
            li.classList.add('completed');
        }

        const checkbox = document.createElement('div');
        checkbox.className = 'habit-checkbox';
        checkbox.textContent = '✓';
        
        checkbox.addEventListener('click', (e) => {
            e.stopPropagation();
            item.completed = !item.completed;
            if (item.completed) {
                li.classList.add('completed');
            } else {
                li.classList.remove('completed');
            }
            updateCommitmentsProgress();
        });

        const details = document.createElement('div');
        details.className = 'habit-details';

        const title = document.createElement('h4');
        title.textContent = item.title;

        const desc = document.createElement('p');
        desc.textContent = item.desc;

        details.appendChild(title);
        details.appendChild(desc);

        li.appendChild(checkbox);
        li.appendChild(details);
        list.appendChild(li);
    });
    updateCommitmentsProgress();
}

function updateCommitmentsProgress() {
    const total = DATA.commitments.length;
    const completed = DATA.commitments.filter(c => c.completed).length;
    const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
    
    const progressText = document.getElementById('commitments-progress-text');
    if (progressText) {
        progressText.textContent = `${pct}%`;
    }
    
    const circle = document.getElementById('commitments-progress-circle');
    if (circle) {
        const maxOffset = 176; // circle perimeter is 2 * Math.PI * 28
        const offset = maxOffset - (pct / 100) * maxOffset;
        circle.style.strokeDashoffset = offset;
    }
}

// 6. Global Canvas Starfield Background
function initGlobalStarfield() {
    const canvas = document.getElementById('global-starfield-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let stars = [];
    let clickHearts = [];

    const resizeStarfield = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    };
    resizeStarfield();
    window.addEventListener('resize', resizeStarfield);

    stars = [];
    for (let i = 0; i < 70; i++) {
        stars.push({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            size: Math.random() * 1.5 + 0.5,
            baseAlpha: Math.random() * 0.4 + 0.3,
            phase: Math.random() * Math.PI * 2,
            speed: Math.random() * 0.03 + 0.01
        });
    }

    // Heart Burst Easter Egg on Background click
    window.addEventListener('click', (e) => {
        if (e.target === canvas) {
            for (let i = 0; i < 8; i++) {
                clickHearts.push({
                    x: e.clientX,
                    y: e.clientY,
                    size: Math.random() * 10 + 6,
                    vx: Math.random() * 2.0 - 1.0,
                    vy: Math.random() * -2.5 - 1.5,
                    alpha: 1.0,
                    decay: Math.random() * 0.02 + 0.01,
                    color: Math.random() > 0.5 ? '#ff8fa3' : '#f3d060' // Gold and pink hearts
                });
            }
        }
    });

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = '#060414';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Render stars
        stars.forEach(star => {
            star.phase += star.speed;
            // Cosine twinkle cycle
            const twinkle = Math.cos(star.phase) * 0.3 + 0.7;
            ctx.fillStyle = `rgba(255, 255, 255, ${star.baseAlpha * twinkle})`;
            ctx.beginPath();
            ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
            ctx.fill();

            // Drift slowly up
            star.y -= 0.08;
            if (star.y < -star.size) {
                star.y = canvas.height + star.size;
                star.x = Math.random() * canvas.width;
            }
        });

        // Render and update clicking hearts
        for (let i = clickHearts.length - 1; i >= 0; i--) {
            const h = clickHearts[i];
            h.x += h.vx;
            h.y += h.vy;
            h.alpha -= h.decay;

            if (h.alpha <= 0) {
                clickHearts.splice(i, 1);
                continue;
            }

            ctx.save();
            ctx.globalAlpha = h.alpha;
            ctx.fillStyle = h.color;
            ctx.beginPath();
            // Draw standard canvas heart shape path
            const d = h.size;
            ctx.moveTo(h.x, h.y + d / 4);
            ctx.quadraticCurveTo(h.x, h.y, h.x - d / 2, h.y);
            ctx.quadraticCurveTo(h.x - d, h.y, h.x - d, h.y + d / 2);
            ctx.quadraticCurveTo(h.x - d, h.y + d * 0.85, h.x - d * 0.2, h.y + d * 1.2);
            ctx.lineTo(h.x, h.y + d * 1.4);
            ctx.lineTo(h.x + d * 0.2, h.y + d * 1.2);
            ctx.quadraticCurveTo(h.x + d, h.y + d * 0.85, h.x + d, h.y + d / 2);
            ctx.quadraticCurveTo(h.x + d, h.y, h.x + d / 2, h.y);
            ctx.quadraticCurveTo(h.x, h.y, h.x, h.y + d / 4);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
        }

        requestAnimationFrame(animate);
    }
    animate();
}

// 7. Interactive Music Box Synthesizer (Web Audio API)
let musicController = {
    audioCtx: null,
    analyser: null,
    isPlaying: false,
    timerId: null,
    currentStep: 0,
    
    // Romantic music box arpeggio progression (C Major, G Major, A Minor, F Major)
    // Structured as 8 notes per bar. Freqs represent higher chime registers.
    notes: [
        // Bar 1 (C Major)
        523.25, 659.25, 783.99, 1046.50, 783.99, 659.25, 523.25, 659.25, // C5, E5, G5, C6
        // Bar 2 (G Major)
        587.33, 739.99, 880.00, 1174.66, 880.00, 739.99, 587.33, 739.99, // D5, F#5, A5, D6
        // Bar 3 (A Minor)
        440.00, 523.25, 659.25, 880.00, 659.25, 523.25, 440.00, 523.25,  // A4, C5, E5, A5
        // Bar 4 (F Major)
        349.23, 440.00, 523.25, 698.46, 523.25, 440.00, 349.23, 440.00   // F4, A4, C5, F5
    ]
};

function initMusicBox() {
    const playBtn = document.getElementById('music-play-btn');
    const vinyl = document.getElementById('vinyl-disk');
    
    if (!playBtn) return;
    
    playBtn.addEventListener('click', () => {
        if (!musicController.audioCtx) {
            // Instantiate Audio Context upon user gesture
            musicController.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            musicController.analyser = musicController.audioCtx.createAnalyser();
            musicController.analyser.fftSize = 64;
            musicController.analyser.connect(musicController.audioCtx.destination);
        }
        
        if (musicController.isPlaying) {
            pauseMusic();
        } else {
            playMusic();
        }
    });

    function playMusic() {
        if (musicController.audioCtx.state === 'suspended') {
            musicController.audioCtx.resume();
        }
        
        musicController.isPlaying = true;
        playBtn.textContent = '⏸';
        if (vinyl) vinyl.classList.add('spinning');
        
        const stepTime = 180; // Duration of eighth note in ms
        musicController.currentStep = 0;
        
        playIntervalId = setInterval(() => {
            playChime(musicController.notes[musicController.currentStep % musicController.notes.length]);
            musicController.currentStep++;
        }, stepTime);
    }

    function pauseMusic() {
        musicController.isPlaying = false;
        playBtn.textContent = '▶';
        if (vinyl) vinyl.classList.remove('spinning');
        clearInterval(playIntervalId);
    }

    function playChime(freq) {
        if (!musicController.audioCtx || !musicController.isPlaying) return;
        
        const ctx = musicController.audioCtx;
        const now = ctx.currentTime;
        
        // Triangle wave for metal chime sound
        const osc = ctx.createOscillator();
        const gainNode = ctx.createGain();
        
        // High-pass filter to strip low rumbles, making it sound more metallic & sweet
        const filter = ctx.createBiquadFilter();
        filter.type = "highpass";
        filter.frequency.setValueAtTime(300, now);
        
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now);
        
        // Quick transient click / chime envelope
        gainNode.gain.setValueAtTime(0, now);
        gainNode.gain.linearRampToValueAtTime(0.18, now + 0.02); // Quick click attack
        gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.7); // Gentle ringing decay
        
        osc.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(musicController.analyser);
        
        osc.start(now);
        osc.stop(now + 0.75);
    }
    
    // Expose controller variables to canvas.js for sound reaction
    window.audioController = musicController;
}

// 8. Easter Eggs
let keySequence = [];
const LOVE_CODE = 'love';
const MIMI_CODE = 'mimi';

document.addEventListener('keyup', (e) => {
    keySequence.push(e.key.toLowerCase());
    keySequence = keySequence.slice(-4);

    const seq = keySequence.join('');
    if (seq === LOVE_CODE) {
        triggerLoveExplosion();
    } else if (seq === MIMI_CODE) {
        triggerMimiExplosion();
    }
});

function triggerLoveExplosion() {
    for (let i = 0; i < 40; i++) {
        const heart = document.createElement('div');
        heart.textContent = '❤️';
        heart.style.position = 'fixed';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.top = '105vh';
        heart.style.fontSize = Math.random() * 20 + 20 + 'px';
        heart.style.zIndex = '999';
        heart.style.pointerEvents = 'none';
        heart.style.transition = 'all 3s cubic-bezier(0.1, 0.8, 0.3, 1)';
        document.body.appendChild(heart);

        setTimeout(() => {
            heart.style.transform = `translateY(-120vh) translateX(${Math.random() * 200 - 100}px) rotate(${Math.random() * 360}deg)`;
            heart.style.opacity = '0';
        }, 50);

        setTimeout(() => {
            heart.remove();
        }, 3000);
    }
}

function triggerMimiExplosion() {
    const emojis = ['🌸', '✨', '🫧', '🐱', '💖', '⭐️'];
    for (let i = 0; i < 40; i++) {
        const item = document.createElement('div');
        item.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        item.style.position = 'fixed';
        item.style.left = Math.random() * 100 + 'vw';
        item.style.top = '105vh';
        item.style.fontSize = Math.random() * 20 + 20 + 'px';
        item.style.zIndex = '999';
        item.style.pointerEvents = 'none';
        item.style.transition = 'all 3.5s cubic-bezier(0.1, 0.8, 0.2, 1)';
        document.body.appendChild(item);

        setTimeout(() => {
            item.style.transform = `translateY(-120vh) translateX(${Math.random() * 250 - 125}px) rotate(${Math.random() * 720}deg)`;
            item.style.opacity = '0';
        }, 50);

        setTimeout(() => {
            item.remove();
        }, 3500);
    }
}

// 9. Initializer
function initializeMainApp() {
    setupNavigation();
    renderTimeline();
    renderCommitments();
    
    if (window.drawOriginsMap) {
        window.drawOriginsMap();
    }
    if (window.initMapMarkers) {
        window.initMapMarkers();
    }
}
