// Origins & Travels Map Rendering & Interactivity

const MapConfig = {
    // Relative coordinates based on a 800x400 grid space (matching assets/map_bg.jpg)
    nodes: [
        {
            id: 'el-salvador',
            label: 'El Salvador (Your Birthplace)',
            x: 473,
            y: 347,
            labelPosition: 'bottom',
            title: 'El Salvador',
            desc: 'Born here and immigrated to the US at age 6. This holds your early childhood roots, Mimi.',
            image: "data:image/svg+xml;charset=utf-8,%3Csvg xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' width%3D'600' height%3D'400' viewBox%3D'0%200%20600%20400'%3E%3Crect width%3D'100%25' height%3D'100%25' fill%3D'%23110c22'%2F%3E%3Ctext x%3D'50%25' y%3D'50%25' dominant-baseline%3D'middle' text-anchor%3D'middle' font-family%3D'sans-serif' font-size%3D'20' fill%3D'%23ffd700'%3E%5BPhoto%3A El Salvador Childhood%5D%3C%2Ftext%3E%3C%2Fsvg%3E"
        },
        {
            id: 'northern-virginia',
            label: 'Northern Virginia (Your Home)',
            x: 558,
            y: 170,
            labelPosition: 'bottom',
            title: 'Northern Virginia',
            desc: 'Where you grew up, studied, and prepped for the college program that changed everything for us.',
            image: "data:image/svg+xml;charset=utf-8,%3Csvg xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' width%3D'600' height%3D'400' viewBox%3D'0%200%20600%20400'%3E%3Crect width%3D'100%25' height%3D'100%25' fill%3D'%23110c22'%2F%3E%3Ctext x%3D'50%25' y%3D'50%25' dominant-baseline%3D'middle' text-anchor%3D'middle' font-family%3D'sans-serif' font-size%3D'20' fill%3D'%23ffd700'%3E%5BPhoto%3A Northern Virginia Life%5D%3C%2Ftext%3E%3C%2Fsvg%3E"
        },
        {
            id: 'el-paso',
            label: 'El Paso, Texas (My Home)',
            x: 347,
            y: 221,
            labelPosition: 'top',
            title: 'El Paso, Texas',
            desc: 'Born and raised in El Paso, Texas. Where you visited for high school prom and met my family.',
            image: "data:image/svg+xml;charset=utf-8,%3Csvg xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' width%3D'600' height%3D'400' viewBox%3D'0%200%20600%20400'%3E%3Crect width%3D'100%25' height%3D'100%25' fill%3D'%23110c22'%2F%3E%3Ctext x%3D'50%25' y%3D'50%25' dominant-baseline%3D'middle' text-anchor%3D'middle' font-family%3D'sans-serif' font-size%3D'20' fill%3D'%23ffd700'%3E%5BPhoto%3A El Paso Desert%5D%3C%2Ftext%3E%3C%2Fsvg%3E"
        },
        {
            id: 'usc',
            label: 'USC, Los Angeles (We Met Here)',
            x: 263,
            y: 201,
            labelPosition: 'left',
            title: 'USC, Los Angeles',
            desc: 'Where our lives collided for the first time through HSF. We fell in love here under the California sun.',
            image: "data:image/svg+xml;charset=utf-8,%3Csvg xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' width%3D'600' height%3D'400' viewBox%3D'0%200%20600%20400'%3E%3Crect width%3D'100%25' height%3D'100%25' fill%3D'%23110c22'%2F%3E%3Ctext x%3D'50%25' y%3D'50%25' dominant-baseline%3D'middle' text-anchor%3D'middle' font-family%3D'sans-serif' font-size%3D'20' fill%3D'%23ff8fa3'%3E%5BPhoto%3A USC Campus & Us%5D%3C%2Ftext%3E%3C%2Fsvg%3E"
        },
        {
            id: 'pomona-college',
            label: 'Pomona College (Your College)',
            x: 267,
            y: 203,
            labelPosition: 'right',
            title: 'Pomona College, Claremont',
            desc: 'Your college campus in California. Where I surprised you, helped you move in, and walked campus paths with you.',
            image: "data:image/svg+xml;charset=utf-8,%3Csvg xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' width%3D'600' height%3D'400' viewBox%3D'0%200%20600%20400'%3E%3Crect width%3D'100%25' height%3D'100%25' fill%3D'%23110c22'%2F%3E%3Ctext x%3D'50%25' y%3D'50%25' dominant-baseline%3D'middle' text-anchor%3D'middle' font-family%3D'sans-serif' font-size%3D'20' fill%3D'%23ff8fa3'%3E%5BPhoto%3A Pomona Campus%5D%3C%2Ftext%3E%3C%2Fsvg%3E"
        },
        {
            id: 'ut-austin',
            label: 'UT Austin (My College)',
            x: 405,
            y: 229,
            labelPosition: 'top',
            title: 'UT Austin, Texas',
            desc: 'My college campus. Where you visited for weekends, layovers, and shared my Texas routine.',
            image: "data:image/svg+xml;charset=utf-8,%3Csvg xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' width%3D'600' height%3D'400' viewBox%3D'0%200%20600%20400'%3E%3Crect width%3D'100%25' height%3D'100%25' fill%3D'%23110c22'%2F%3E%3Ctext x%3D'50%25' y%3D'50%25' dominant-baseline%3D'middle' text-anchor%3D'middle' font-family%3D'sans-serif' font-size%3D'20' fill%3D'%23ff8fa3'%3E%5BPhoto%3A UT Austin Tower%5D%3C%2Ftext%3E%3C%2Fsvg%3E"
        },
        {
            id: 'washington-dc',
            label: 'Washington D.C. (Our Visit)',
            x: 562,
            y: 166,
            labelPosition: 'top',
            title: 'Washington D.C.',
            desc: 'Where we visited historic monuments and spent time together in March 2024.',
            image: "data:image/svg+xml;charset=utf-8,%3Csvg xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' width%3D'600' height%3D'400' viewBox%3D'0%200%20600%20400'%3E%3Crect width%3D'100%25' height%3D'100%25' fill%3D'%23110c22'%2F%3E%3Ctext x%3D'50%25' y%3D'50%25' dominant-baseline%3D'middle' text-anchor%3D'middle' font-family%3D'sans-serif' font-size%3D'20' fill%3D'%23ff8fa3'%3E%5BPhoto%3A Washington D.C.%5D%3C%2Ftext%3E%3C%2Fsvg%3E"
        },
        {
            id: 'umich',
            label: 'UMich, Ann Arbor (Where We Are!)',
            x: 511,
            y: 134,
            labelPosition: 'top',
            title: 'UMich, Ann Arbor',
            desc: 'Your summer research site. Where we are presenting this app live right now, Mimi!',
            image: "data:image/svg+xml;charset=utf-8,%3Csvg xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' width%3D'600' height%3D'400' viewBox%3D'0%200%20600%20400'%3E%3Crect width%3D'100%25' height%3D'100%25' fill%3D'%23110c22'%2F%3E%3Ctext x%3D'50%25' y%3D'50%25' dominant-baseline%3D'middle' text-anchor%3D'middle' font-family%3D'sans-serif' font-size%3D'20' fill%3D'%23ff8fa3'%3E%5BPhoto%3A UMich Campus%5D%3C%2Ftext%3E%3C%2Fsvg%3E"
        }
    ],
    // Traced pathways connecting locations
    routes: [
        { from: 'el-salvador', to: 'northern-virginia', color: 'rgba(255, 181, 167, 0.45)', dash: [4, 4] },
        { from: 'northern-virginia', to: 'usc', color: 'rgba(255, 143, 163, 0.65)', dash: [6, 6] },
        { from: 'el-paso', to: 'usc', color: 'rgba(255, 143, 163, 0.65)', dash: [6, 6] },
        { from: 'el-paso', to: 'ut-austin', color: 'rgba(255, 181, 167, 0.55)', dash: [5, 5] },
        { from: 'ut-austin', to: 'pomona-college', color: 'rgba(255, 143, 163, 0.65)', dash: [4, 6] },
        { from: 'ut-austin', to: 'washington-dc', color: 'rgba(255, 181, 167, 0.55)', dash: [5, 5] },
        { from: 'ut-austin', to: 'umich', color: 'rgba(255, 215, 0, 0.75)', dash: [6, 4] } // Golden path to today
    ]
};

// Declare map background image
const mapBgImage = new Image();

window.drawOriginsMap = function() {
    const canvas = document.getElementById('origins-map-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const container = canvas.parentElement;

    // Make canvas responsive to container sizing
    const rect = container.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;

    const widthScale = canvas.width / 800;
    const heightScale = canvas.height / 400;

    // Clear Canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 1. Draw preloaded background map image
    if (mapBgImage.complete && mapBgImage.naturalWidth !== 0) {
        ctx.drawImage(mapBgImage, 0, 0, canvas.width, canvas.height);
        
        // Add a dark semi-transparent tint overlay to keep lines/labels readable
        ctx.fillStyle = 'rgba(10, 8, 25, 0.25)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    } else {
        // Fallback celestial background grid if image fails to load
        ctx.fillStyle = '#070614';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
        ctx.lineWidth = 1;
        for (let i = 0; i < canvas.width; i += 40) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i, canvas.height);
            ctx.stroke();
        }
    }

    // Helper: Map absolute coordinates to scale
    const getCoords = (nodeId) => {
        const node = MapConfig.nodes.find(n => n.id === nodeId);
        if (!node) return { x: 0, y: 0 };
        return {
            x: node.x * widthScale,
            y: node.y * heightScale
        };
    };

    // 2. Draw animated connecting paths (Routes)
    MapConfig.routes.forEach(route => {
        const start = getCoords(route.from);
        const end = getCoords(route.to);

        ctx.strokeStyle = route.color;
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        ctx.shadowBlur = 8;
        ctx.shadowColor = route.color;

        // Animated moving line dash effect
        ctx.setLineDash(route.dash);
        let offset = (Date.now() / 60) % 20;
        ctx.lineDashOffset = -offset;

        ctx.beginPath();
        ctx.moveTo(start.x, start.y);

        // Arching quadratic curve for airport flight paths look
        const controlX = (start.x + end.x) / 2;
        const controlY = Math.min(start.y, end.y) - 45 * heightScale;
        ctx.quadraticCurveTo(controlX, controlY, end.x, end.y);
        ctx.stroke();

        ctx.shadowBlur = 0; // Reset shadows
        ctx.setLineDash([]); // Reset line dash
    });

    // 3. Overlay DOM Interactive Node Markers on top of Canvas
    const markersContainer = document.getElementById('map-nodes-container');
    markersContainer.replaceChildren();

    MapConfig.nodes.forEach(node => {
        const xPercent = (node.x / 800) * 100;
        const yPercent = (node.y / 400) * 100;

        // Create marker button element
        const marker = document.createElement('div');
        marker.className = 'map-marker';
        marker.style.left = `${xPercent}%`;
        marker.style.top = `${yPercent}%`;

        // Highlight current active location (UMich) with a unique pulse color
        if (node.id === 'umich') {
            marker.style.backgroundColor = '#ffd700';
            marker.style.boxShadow = '0 0 15px #ffd700';
        }

        // Add hoverable labels
        const label = document.createElement('div');
        label.className = 'map-label';
        label.textContent = node.label;
        
        // Offset labels to prevent overlaps (like USC and Pomona)
        if (node.labelPosition === 'bottom') {
            label.style.top = '20px';
            label.style.left = '50%';
            label.style.transform = 'translateX(-50%)';
        } else if (node.labelPosition === 'left') {
            label.style.right = '20px';
            label.style.top = '50%';
            label.style.transform = 'translateY(-50%)';
        } else if (node.labelPosition === 'right') {
            label.style.left = '20px';
            label.style.top = '50%';
            label.style.transform = 'translateY(-50%)';
        } else { // top (default)
            label.style.bottom = '20px';
            label.style.left = '50%';
            label.style.transform = 'translateX(-50%)';
        }
        
        marker.appendChild(label);

        // Show/hide label on hover using JS events directly for bulletproof rendering
        marker.addEventListener('mouseenter', () => {
            label.style.opacity = '1';
        });
        marker.addEventListener('mouseleave', () => {
            label.style.opacity = '0';
        });

        // Details modal click trigger
        marker.addEventListener('click', () => {
            if (window.openDetailModal) {
                window.openDetailModal(node.title, node.desc, node.image);
            }
        });

        markersContainer.appendChild(marker);
    });
};

// Loop canvas redraw for dash animations
let mapAnimId = null;
function animateMap() {
    const activeSection = document.querySelector('.app-section.active');
    if (activeSection && activeSection.id === 'map-section') {
        window.drawOriginsMap();
    }
    mapAnimId = requestAnimationFrame(animateMap);
}

// Start listener loop
animateMap();

window.addEventListener('resize', () => {
    const activeSection = document.querySelector('.app-section.active');
    if (activeSection && activeSection.id === 'map-section') {
        window.drawOriginsMap();
    }
});

// Start map image loading after function definitions
mapBgImage.onload = () => {
    window.drawOriginsMap();
};
mapBgImage.src = 'assets/map_bg.jpg?v=5';

// Temporary Calibration Helper: Click anywhere on the map to see its relative coordinates
const canvasEl = document.getElementById('origins-map-canvas');
if (canvasEl) {
    canvasEl.addEventListener('mousedown', (e) => {
        const rect = canvasEl.getBoundingClientRect();
        const clickX = Math.round((e.clientX - rect.left) / (rect.width / 800));
        const clickY = Math.round((e.clientY - rect.top) / (rect.height / 400));
        
        let devBanner = document.getElementById('dev-coords-banner');
        if (!devBanner) {
            devBanner = document.createElement('div');
            devBanner.id = 'dev-coords-banner';
            devBanner.style.position = 'absolute';
            devBanner.style.top = '10px';
            devBanner.style.right = '10px';
            devBanner.style.background = 'rgba(0,0,0,0.9)';
            devBanner.style.color = '#ffd700';
            devBanner.style.padding = '0.6rem 1.2rem';
            devBanner.style.borderRadius = '8px';
            devBanner.style.zIndex = '999';
            devBanner.style.fontSize = '0.85rem';
            devBanner.style.border = '1px solid var(--color-accent)';
            devBanner.style.fontFamily = 'monospace';
            canvasEl.parentElement.appendChild(devBanner);
        }
        devBanner.textContent = `x: ${clickX}, y: ${clickY}`;
        console.log(`Calibration click relative coords: x: ${clickX}, y: ${clickY}`);
    });
}
