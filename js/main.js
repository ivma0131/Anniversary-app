// Main Application Logic

// 1. Data Store
const DATA = {
    timeline: [
        {
            id: 1,
            date: "July 2022",
            title: "First Day at USC (HSF Program)",
            excerpt: "We both flew out from our hometowns—El Paso and Northern Virginia—and our paths crossed under the California sun.",
            description: "It was a warm summer day at the University of Southern California for the HSF program. Out of hundreds of students, we somehow found ourselves talking, and by the end of the program, we knew this was something incredibly special. It felt like the universe aligned perfectly.",
            image: "data:image/svg+xml;charset=utf-8,%3Csvg xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' width%3D'600' height%3D'400' viewBox%3D'0%200%20600%20400'%3E%3Crect width%3D'100%25' height%3D'100%25' fill%3D'%232f1b40'%2F%3E%3Ctext x%3D'50%25' y%3D'50%25' dominant-baseline%3D'middle' text-anchor%3D'middle' font-family%3D'sans-serif' font-size%3D'20' fill%3D'%23ff8fa3'%3E%5BPhoto%3A Meeting at USC HSF%5D%3C%2Ftext%3E%3C%2Fsvg%3E"
        },
        {
            id: 2,
            date: "February 2023",
            title: "Started Dating (Long Distance)",
            excerpt: "We officially made it official, starting our long-distance chapter.",
            description: "Even with 1,600 miles separating El Paso and Northern Virginia, we decided to embark on this journey together. We officially started dating, choosing love over distance.",
            image: "data:image/svg+xml;charset=utf-8,%3Csvg xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' width%3D'600' height%3D'400' viewBox%3D'0%200%20600%20400'%3E%3Crect width%3D'100%25' height%3D'100%25' fill%3D'%232f1b40'%2F%3E%3Ctext x%3D'50%25' y%3D'50%25' dominant-baseline%3D'middle' text-anchor%3D'middle' font-family%3D'sans-serif' font-size%3D'20' fill%3D'%23ff8fa3'%3E%5BPhoto%3A Official Day%5D%3C%2Ftext%3E%3C%2Fsvg%3E"
        },
        {
            id: 3,
            date: "May 2023",
            title: "Prom in El Paso & Meeting the Family",
            excerpt: "You visited El Paso for the first time to go to my prom and meet my family.",
            description: "You flew all the way to El Paso to be my prom date. You got to meet my family for the first time, and sharing that milestone together made us feel closer than ever.",
            image: "data:image/svg+xml;charset=utf-8,%3Csvg xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' width%3D'600' height%3D'400' viewBox%3D'0%200%20600%20400'%3E%3Crect width%3D'100%25' height%3D'100%25' fill%3D'%232f1b40'%2F%3E%3Ctext x%3D'50%25' y%3D'50%25' dominant-baseline%3D'middle' text-anchor%3D'middle' font-family%3D'sans-serif' font-size%3D'20' fill%3D'%23ff8fa3'%3E%5BPhoto%3A High School Prom%5D%3C%2Ftext%3E%3C%2Fsvg%3E"
        },
        {
            id: 4,
            date: "August 2023",
            title: "College Era Begins",
            excerpt: "You started at Pomona College in California, and I started at UT Austin.",
            description: "A new chapter for both of us! You went to California to study at Pomona College, while I stayed in Texas to attend UT Austin. Two new pathways, but our hearts remained locked.",
            image: "data:image/svg+xml;charset=utf-8,%3Csvg xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' width%3D'600' height%3D'400' viewBox%3D'0%200%20600%20400'%3E%3Crect width%3D'100%25' height%3D'100%25' fill%3D'%232f1b40'%2F%3E%3Ctext x%3D'50%25' y%3D'50%25' dominant-baseline%3D'middle' text-anchor%3D'middle' font-family%3D'sans-serif' font-size%3D'20' fill%3D'%23ff8fa3'%3E%5BPhoto%3A College Starts%5D%3C%2Ftext%3E%3C%2Fsvg%3E"
        },
        {
            id: 5,
            date: "March 2024",
            title: "First Time in D.C. & Virginia",
            excerpt: "Visiting your family and exploring Washington D.C. for the first time.",
            description: "I took my first flight to Virginia to visit you and meet your family. We walked through Washington D.C., saw where you grew up, and it was absolutely beautiful.",
            image: "data:image/svg+xml;charset=utf-8,%3Csvg xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' width%3D'600' height%3D'400' viewBox%3D'0%200%20600%20400'%3E%3Crect width%3D'100%25' height%3D'100%25' fill%3D'%232f1b40'%2F%3E%3Ctext x%3D'50%25' y%3D'50%25' dominant-baseline%3D'middle' text-anchor%3D'middle' font-family%3D'sans-serif' font-size%3D'20' fill%3D'%23ff8fa3'%3E%5BPhoto%3A Exploring D.C.%5D%3C%2Ftext%3E%3C%2Fsvg%3E"
        },
        {
            id: 6,
            date: "July 2024",
            title: "Back in El Paso Desert",
            excerpt: "You returned to El Paso for a summer reunion.",
            description: "You came back to visit me in El Paso. Getting to share my hometown with you again and spend warm summer days together was wonderful.",
            image: "data:image/svg+xml;charset=utf-8,%3Csvg xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' width%3D'600' height%3D'400' viewBox%3D'0%200%20600%20400'%3E%3Crect width%3D'100%25' height%3D'100%25' fill%3D'%232f1b40'%2F%3E%3Ctext x%3D'50%25' y%3D'50%25' dominant-baseline%3D'middle' text-anchor%3D'middle' font-family%3D'sans-serif' font-size%3D'20' fill%3D'%23ff8fa3'%3E%5BPhoto%3A El Paso Summer%5D%3C%2Ftext%3E%3C%2Fsvg%3E"
        },
        {
            id: 7,
            date: "August 2024",
            title: "The Dorm Move-In Surprise",
            excerpt: "Surprising you at Pomona and helping you move into your new dorm.",
            description: "I was in California for a conference, and realized my flight left the same day you arrived to move into college. I traveled from LA to Pomona to surprise you, carried heavy boxes up the dorm stairs, and spent a few precious hours by your side.",
            image: "data:image/svg+xml;charset=utf-8,%3Csvg xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' width%3D'600' height%3D'400' viewBox%3D'0%200%20600%20400'%3E%3Crect width%3D'100%25' height%3D'100%25' fill%3D'%232f1b40'%2F%3E%3Ctext x%3D'50%25' y%3D'50%25' dominant-baseline%3D'middle' text-anchor%3D'middle' font-family%3D'sans-serif' font-size%3D'20' fill%3D'%23ff8fa3'%3E%5BPhoto%3A Dorm Move-In Surprise%5D%3C%2Ftext%3E%3C%2Fsvg%3E"
        },
        {
            id: 8,
            date: "November 2024",
            title: "Autumn in Pomona College",
            excerpt: "A cozy campus visit to catch up on life.",
            description: "I flew to California to see you at Pomona. We spent our time walking around campus, getting away from classes, and talking about everything face-to-face.",
            image: "data:image/svg+xml;charset=utf-8,%3Csvg xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' width%3D'600' height%3D'400' viewBox%3D'0%200%20600%20400'%3E%3Crect width%3D'100%25' height%3D'100%25' fill%3D'%232f1b40'%2F%3E%3Ctext x%3D'50%25' y%3D'50%25' dominant-baseline%3D'middle' text-anchor%3D'middle' font-family%3D'sans-serif' font-size%3D'20' fill%3D'%23ff8fa3'%3E%5BPhoto%3A Pomona Campus Walk%5D%3C%2Ftext%3E%3C%2Fsvg%3E"
        },
        {
            id: 9,
            date: "December 2024",
            title: "Austin Airport Layover",
            excerpt: "Catching you during a brief layover in Austin.",
            description: "You had a layover at the Austin airport, so I rushed over to see you. We only had a few hours, but sitting in the terminal eating food and laughing together was the highlight of my winter.",
            image: "data:image/svg+xml;charset=utf-8,%3Csvg xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' width%3D'600' height%3D'400' viewBox%3D'0%200%20600%20400'%3E%3Crect width%3D'100%25' height%3D'100%25' fill%3D'%232f1b40'%2F%3E%3Ctext x%3D'50%25' y%3D'50%25' dominant-baseline%3D'middle' text-anchor%3D'middle' font-family%3D'sans-serif' font-size%3D'20' fill%3D'%23ff8fa3'%3E%5BPhoto%3A Airport Layover%5D%3C%2Ftext%3E%3C%2Fsvg%3E"
        },
        {
            id: 10,
            date: "May 2025",
            title: "Spontaneous Disneyland Magic",
            excerpt: "A spontaneous trip to the happiest place on earth.",
            description: "While visiting you in California, we spontaneously decided to buy tickets and go to Disneyland! We ran around the park, ate snacks, and laughed all day.",
            image: "data:image/svg+xml;charset=utf-8,%3Csvg xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' width%3D'600' height%3D'400' viewBox%3D'0%200%20600%20400'%3E%3Crect width%3D'100%25' height%3D'100%25' fill%3D'%232f1b40'%2F%3E%3Ctext x%3D'50%25' y%3D'50%25' dominant-baseline%3D'middle' text-anchor%3D'middle' font-family%3D'sans-serif' font-size%3D'20' fill%3D'%23ff8fa3'%3E%5BPhoto%3A Spontaneous Disneyland%5D%3C%2Ftext%3E%3C%2Fsvg%3E"
        },
        {
            id: 11,
            date: "October 2025",
            title: "First Time in Austin",
            excerpt: "You came to visit me at college for the first time.",
            description: "You flew out to Austin, Texas! I was so excited to show you my campus at UT Austin, take you to my favorite local spots, and share my college life with you.",
            image: "data:image/svg+xml;charset=utf-8,%3Csvg xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' width%3D'600' height%3D'400' viewBox%3D'0%200%20600%20400'%3E%3Crect width%3D'100%25' height%3D'100%25' fill%3D'%232f1b40'%2F%3E%3Ctext x%3D'50%25' y%3D'50%25' dominant-baseline%3D'middle' text-anchor%3D'middle' font-family%3D'sans-serif' font-size%3D'20' fill%3D'%23ff8fa3'%3E%5BPhoto%3A Austin First Visit%5D%3C%2Ftext%3E%3C%2Fsvg%3E"
        },
        {
            id: 12,
            date: "November 2025",
            title: "Austin Visit, Part 2",
            excerpt: "Visiting Austin again for more cozy memories.",
            description: "You returned to Austin in November. We spent a relaxing, loving trip together, enjoying the city and building our college routine.",
            image: "data:image/svg+xml;charset=utf-8,%3Csvg xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' width%3D'600' height%3D'400' viewBox%3D'0%200%20600%20400'%3E%3Crect width%3D'100%25' height%3D'100%25' fill%3D'%232f1b40'%2F%3E%3Ctext x%3D'50%25' y%3D'50%25' dominant-baseline%3D'middle' text-anchor%3D'middle' font-family%3D'sans-serif' font-size%3D'20' fill%3D'%23ff8fa3'%3E%5BPhoto%3A Austin Fall Visit%5D%3C%2Ftext%3E%3C%2Fsvg%3E"
        },
        {
            id: 13,
            date: "January 2026",
            title: "Winter Virginia Trip",
            excerpt: "Spending the start of the year in Virginia.",
            description: "I flew to Virginia to visit you and your family again. Starting the new year together made me so excited for our future.",
            image: "data:image/svg+xml;charset=utf-8,%3Csvg xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' width%3D'600' height%3D'400' viewBox%3D'0%200%20600%20400'%3E%3Crect width%3D'100%25' height%3D'100%25' fill%3D'%232f1b40'%2F%3E%3Ctext x%3D'50%25' y%3D'50%25' dominant-baseline%3D'middle' text-anchor%3D'middle' font-family%3D'sans-serif' font-size%3D'20' fill%3D'%23ff8fa3'%3E%5BPhoto%3A Virginia Winter%5D%3C%2Ftext%3E%3C%2Fsvg%3E"
        },
        {
            id: 14,
            date: "June 2026",
            title: "Lou's 5th Birthday in Virginia",
            excerpt: "Celebrating your little sister turning 5 years old.",
            description: "I flew to Virginia to celebrate your little sister Lou turning 5. Getting to hang out with you and your family, and celebrate Lou made me feel so welcomed and happy to be by your side.",
            image: "data:image/svg+xml;charset=utf-8,%3Csvg xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' width%3D'600' height%3D'400' viewBox%3D'0%200%20600%20400'%3E%3Crect width%3D'100%25' height%3D'100%25' fill%3D'%232f1b40'%2F%3E%3Ctext x%3D'50%25' y%3D'50%25' dominant-baseline%3D'middle' text-anchor%3D'middle' font-family%3D'sans-serif' font-size%3D'20' fill%3D'%23ff8fa3'%3E%5BPhoto%3A Lou's Birthday%5D%3C%2Ftext%3E%3C%2Fsvg%3E"
        },
        {
            id: 15,
            date: "July 2026",
            title: "UMich Research Visit (Today!)",
            excerpt: "Visiting you, Mimi, at UMich while you do summer research.",
            description: "This is where we are right now! I am visiting you, Mimi, at UMich where you are doing your research. I am presenting this website to you right now as a symbol of our journey, my honesty, and my promise to always put in the effort to grow with you. I love you!",
            image: "data:image/svg+xml;charset=utf-8,%3Csvg xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' width%3D'600' height%3D'400' viewBox%3D'0%200%20600%20400'%3E%3Crect width%3D'100%25' height%3D'100%25' fill%3D'%232f1b40'%2F%3E%3Ctext x%3D'50%25' y%3D'50%25' dominant-baseline%3D'middle' text-anchor%3D'middle' font-family%3D'sans-serif' font-size%3D'20' fill%3D'%23ff8fa3'%3E%5BPhoto%3A UMich Today%5D%3C%2Ftext%3E%3C%2Fsvg%3E"
        }
    ],
    commitments: [
        {
            title: "Active, Honest Listening",
            desc: "Focusing completely on understanding your thoughts and feelings without immediately jumping to defend myself."
        },
        {
            title: "Weekly Date Night Planning",
            desc: "Taking the initiative to research, coordinate, and plan unique date experiences for us to connect."
        },
        {
            title: "Patience and Calm Reflection",
            desc: "Taking a deep breath to reflect before reacting during stressful moments, choosing kindness over impulses."
        },
        {
            title: "Radical Transparency",
            desc: "Sharing my thoughts, insecurities, and plans openly and early, so we are always on the same page."
        }
    ]
};

// 2. Secret Code Lock Logic
let wrongAttempts = 0;
const SECRET_CODES = ["canes", "raising canes", "raising cane's"];
const HINTS = [
    { threshold: 3, text: "Hint 1: Think of a food date we went on..." },
    { threshold: 5, text: "Hint 2: A fast-food place with an extremely simple menu." },
    { threshold: 7, text: "Hint 3: They serve golden-fried tenders, crinkle-cut fries, and Texas toast." },
    { threshold: 9, text: "Hint 4: Their slogan is 'One Love!' 🐔" }
];

document.getElementById('unlock-btn').addEventListener('click', attemptUnlock);
document.getElementById('secret-key').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') attemptUnlock();
});

function attemptUnlock() {
    const input = document.getElementById('secret-key').value.trim().toLowerCase();
    const welcomePortal = document.getElementById('welcome-portal');
    const mainApp = document.getElementById('main-app');
    
    const hintContainer = document.getElementById('hint-container');
    const errorText = document.getElementById('welcome-error');
    const hintText = document.getElementById('welcome-hint');

    if (SECRET_CODES.includes(input)) {
        welcomePortal.classList.remove('active');
        mainApp.classList.add('active');
        initializeMainApp();
    } else {
        wrongAttempts++;
        
        // Show error container
        hintContainer.classList.remove('hidden');
        errorText.textContent = `Incorrect code (Attempt ${wrongAttempts}). Try again!`;

        // Find highest applicable hint based on wrong attempts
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

        // Simple error vibration effect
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

            // Remove active status
            navItems.forEach(n => n.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));

            // Set active status
            item.classList.add('active');
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.classList.add('active');
                
                // Trigger canvas redraws when switching tabs
                if (targetId === 'map-section' && window.drawOriginsMap) {
                    window.drawOriginsMap();
                } else if (targetId === 'lanterns-section' && window.initLanternsSky) {
                    window.initLanternsSky();
                } else if (targetId === 'music-section' && window.initMusicVisualizer) {
                    window.initMusicVisualizer();
                }
            }
        });
    });
}

// 4. Modal controls
const modal = document.getElementById('detail-modal');
const modalClose = document.querySelector('.close-modal-btn');

modalClose.addEventListener('click', () => {
    modal.classList.remove('active');
});

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('active');
    }
});

function openDetailModal(title, text, imgSrc) {
    const bodyContent = document.getElementById('modal-body-content');
    bodyContent.replaceChildren(); // Safe clearing

    const modalBody = document.createElement('div');
    modalBody.className = 'modal-body';

    if (imgSrc) {
        const img = document.createElement('img');
        img.className = 'modal-img';
        img.src = imgSrc;
        img.alt = title;
        modalBody.appendChild(img);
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

// 5. Injections & Renderers
function renderTimeline() {
    const container = document.getElementById('timeline-nodes-container');
    container.replaceChildren();

    DATA.timeline.forEach((milestone, idx) => {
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

    DATA.commitments.forEach(item => {
        const li = document.createElement('li');
        li.className = 'habit-item';

        const checkbox = document.createElement('div');
        checkbox.className = 'habit-checkbox';
        checkbox.textContent = '✓';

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
}

// 6. Easter Eggs
let keySequence = [];
const EASTER_EGG_CODE = ['l', 'o', 'v', 'e'];

document.addEventListener('keyup', (e) => {
    keySequence.push(e.key.toLowerCase());
    keySequence = keySequence.slice(-4);

    if (keySequence.join('') === EASTER_EGG_CODE.join('')) {
        triggerLoveExplosion();
    }
});

function triggerLoveExplosion() {
    // Generate dozens of floating emoji hearts all over the screen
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

        // Animate up
        setTimeout(() => {
            heart.style.transform = `translateY(-120vh) translateX(${Math.random() * 200 - 100}px) rotate(${Math.random() * 360}deg)`;
            heart.style.opacity = '0';
        }, 50);

        // Cleanup
        setTimeout(() => {
            heart.remove();
        }, 3000);
    }
}

// 7. Initializer
function initializeMainApp() {
    setupNavigation();
    renderTimeline();
    renderCommitments();
    
    // Auto-draw the map if origins view is initially activated (usually timelines first)
    if (window.drawOriginsMap) {
        window.drawOriginsMap();
    }
}
