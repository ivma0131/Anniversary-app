// Upgraded Origins & Travels Map Rendering & Interactivity

const MapConfig = {
    // Relative coordinates based on a 800x400 grid space (mapping space)
    nodes: [
        {
            id: 'el-salvador',
            label: 'El Salvador (Your Birthplace)',
            x: 473,
            y: 347,
            labelPosition: 'bottom',
            title: 'El Salvador',
            desc: 'Born here and immigrated to the US at age 6. This holds your early childhood roots, Mimi.',
            image: "data:image/svg+xml;charset=utf-8,%3Csvg xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' width%3D'600' height%3D'400' viewBox%3D'0%200%20600%20400'%3E%3Crect width%3D'100%25' height%3D'100%25' fill%3D'%23110c22'%2F%3E%3Ctext x%3D'50%25' y%3D'50%25' dominant-baseline%3D'middle' text-anchor%3D'middle' font-family%3D'sans-serif' font-size%3D'20' fill%3D'%23ffd700'%3E🇸🇻 Roots in El Salvador 🇸🇻%3C%2Ftext%3E%3C%2Fsvg%3E"
        },
        {
            id: 'northern-virginia',
            label: 'Northern Virginia (Your Home)',
            x: 558,
            y: 170,
            labelPosition: 'bottom',
            title: 'Northern Virginia',
            desc: 'Where you grew up, studied, and prepped for the college program that changed everything for us.',
            image: "data:image/svg+xml;charset=utf-8,%3Csvg xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' width%3D'600' height%3D'400' viewBox%3D'0%200%20600%20400'%3E%3Crect width%3D'100%25' height%3D'100%25' fill%3D'%23110c22'%2F%3E%3Ctext x%3D'50%25' y%3D'50%25' dominant-baseline%3D'middle' text-anchor%3D'middle' font-family%3D'sans-serif' font-size%3D'20' fill%3D'%23ffd700'%3E🏡 Childhood in Virginia 🏡%3C%2Ftext%3E%3C%2Fsvg%3E"
        },
        {
            id: 'el-paso',
            label: 'El Paso, Texas (My Home)',
            x: 347,
            y: 221,
            labelPosition: 'top',
            title: 'El Paso, Texas',
            desc: 'Born and raised in El Paso, Texas. Where you visited for high school prom and met my family.',
            image: "data:image/svg+xml;charset=utf-8,%3Csvg xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' width%3D'600' height%3D'400' viewBox%3D'0%200%20600%20400'%3E%3Crect width%3D'100%25' height%3D'100%25' fill%3D'%23110c22'%2F%3E%3Ctext x%3D'50%25' y%3D'50%25' dominant-baseline%3D'middle' text-anchor%3D'middle' font-family%3D'sans-serif' font-size%3D'20' fill%3D'%23ffd700'%3E🌵 El Paso Desert Home 🌵%3C%2Ftext%3E%3C%2Fsvg%3E"
        },
        {
            id: 'usc',
            label: 'USC, Los Angeles (We Met Here)',
            x: 263,
            y: 201,
            labelPosition: 'left',
            title: 'USC, Los Angeles',
            desc: 'Where our lives collided for the first time through HSF. We fell in love here under the California sun.',
            image: "data:image/svg+xml;charset=utf-8,%3Csvg xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' width%3D'600' height%3D'400' viewBox%3D'0%200%20600%20400'%3E%3Crect width%3D'100%25' height%3D'100%25' fill%3D'%23110c22'%2F%3E%3Ctext x%3D'50%25' y%3D'50%25' dominant-baseline%3D'middle' text-anchor%3D'middle' font-family%3D'sans-serif' font-size%3D'20' fill%3D'%23ff8fa3'%3E❤️ We Met Under LA Sun ❤️%3C%2Ftext%3E%3C%2Fsvg%3E"
        },
        {
            id: 'pomona-college',
            label: 'Pomona College (Your College)',
            x: 278,
            y: 205,
            labelPosition: 'right',
            title: 'Pomona College, Claremont',
            desc: 'Your college campus in California. Where I surprised you, helped you move in, and walked campus paths with you.',
            image: "data:image/svg+xml;charset=utf-8,%3Csvg xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' width%3D'600' height%3D'400' viewBox%3D'0%200%20600%20400'%3E%3Crect width%3D'100%25' height%3D'100%25' fill%3D'%23110c22'%2F%3E%3Ctext x%3D'50%25' y%3D'50%25' dominant-baseline%3D'middle' text-anchor%3D'middle' font-family%3D'sans-serif' font-size%3D'20' fill%3D'%23ff8fa3'%3E🎓 Pomona College Campus 🎓%3C%2Ftext%3E%3C%2Fsvg%3E"
        },
        {
            id: 'ut-austin',
            label: 'UT Austin (My College)',
            x: 405,
            y: 229,
            labelPosition: 'top',
            title: 'UT Austin, Texas',
            desc: 'My college campus. Where you visited for weekends, layovers, and shared my Texas routine.',
            image: "data:image/svg+xml;charset=utf-8,%3Csvg xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' width%3D'600' height%3D'400' viewBox%3D'0%200%20600%20400'%3E%3Crect width%3D'100%25' height%3D'100%25' fill%3D'%23110c22'%2F%3E%3Ctext x%3D'50%25' y%3D'50%25' dominant-baseline%3D'middle' text-anchor%3D'middle' font-family%3D'sans-serif' font-size%3D'20' fill%3D'%23ff8fa3'%3E🤘 UT Austin Tower 🤘%3C%2Ftext%3E%3C%2Fsvg%3E"
        },
        {
            id: 'washington-dc',
            label: 'Washington D.C. (Our Visit)',
            x: 562,
            y: 166,
            labelPosition: 'top',
            title: 'Washington D.C.',
            desc: 'Where we visited historic monuments and spent time together in March 2024.',
            image: "data:image/svg+xml;charset=utf-8,%3Csvg xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' width%3D'600' height%3D'400' viewBox%3D'0%200%20600%20400'%3E%3Crect width%3D'100%25' height%3D'100%25' fill%3D'%23110c22'%2F%3E%3Ctext x%3D'50%25' y%3D'50%25' dominant-baseline%3D'middle' text-anchor%3D'middle' font-family%3D'sans-serif' font-size%3D'20' fill%3D'%23ff8fa3'%3E🏛️ Exploring Washington D.C. 🏛️%3C%2Ftext%3E%3C%2Fsvg%3E"
        },
        {
            id: 'umich',
            label: 'UMich, Ann Arbor (Where We Are!)',
            x: 511,
            y: 134,
            labelPosition: 'top',
            title: 'UMich, Ann Arbor',
            desc: 'Your summer research site. Where we are presenting this app live right now, Mimi!',
            image: "data:image/svg+xml;charset=utf-8,%3Csvg xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' width%3D'600' height%3D'400' viewBox%3D'0%200%20600%20400'%3E%3Crect width%3D'100%25' height%3D'100%25' fill%3D'%23110c22'%2F%3E%3Ctext x%3D'50%25' y%3D'50%25' dominant-baseline%3D'middle' text-anchor%3D'middle' font-family%3D'sans-serif' font-size%3D'20' fill%3D'%23ff8fa3'%3E💻 Summer Research at UMich 💻%3C%2Ftext%3E%3C%2Fsvg%3E"
        }
    ],
    routes: [
        { from: 'el-salvador', to: 'northern-virginia', color: '#ffb5a7', glowColor: 'rgba(255, 181, 167, 0.45)' },
        { from: 'northern-virginia', to: 'usc', color: '#ff8fa3', glowColor: 'rgba(255, 143, 163, 0.55)' },
        { from: 'el-paso', to: 'usc', color: '#ff8fa3', glowColor: 'rgba(255, 143, 163, 0.55)' },
        { from: 'el-paso', to: 'ut-austin', color: '#ffb5a7', glowColor: 'rgba(255, 181, 167, 0.45)' },
        { from: 'ut-austin', to: 'pomona-college', color: '#ff8fa3', glowColor: 'rgba(255, 143, 163, 0.55)' },
        { from: 'ut-austin', to: 'washington-dc', color: '#ffb5a7', glowColor: 'rgba(255, 181, 167, 0.45)' },
        { from: 'ut-austin', to: 'umich', color: '#f3d060', glowColor: 'rgba(243, 208, 96, 0.6)' } // Golden path to today
    ]
};

const mapBgImage = new Image();
let mapLoaded = false;

window.drawOriginsMap = function() {
    const canvas = document.getElementById('origins-map-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const container = canvas.parentElement;

    // Responsive Canvas Sizing
    const rect = container.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;

    const widthScale = canvas.width / 800;
    const heightScale = canvas.height / 400;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 1. Draw Map Background Image
    if (mapLoaded && mapBgImage.naturalWidth !== 0) {
        ctx.drawImage(mapBgImage, 0, 0, canvas.width, canvas.height);
        
        // Premium semi-transparent overlay to ensure visual contrast
        ctx.fillStyle = 'rgba(8, 6, 25, 0.4)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    } else {
        // Fallback abstract constellation background grid
        ctx.fillStyle = '#060413';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.02)';
        ctx.lineWidth = 1.5;
        for (let i = 0; i < canvas.width; i += 40) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i, canvas.height);
            ctx.stroke();
        }
    }

    // Helper: Map 800x400 space coordinates to actual canvas sizing
    const getCoords = (nodeId) => {
        const node = MapConfig.nodes.find(n => n.id === nodeId);
        if (!node) return { x: 0, y: 0 };
        return {
            x: node.x * widthScale,
            y: node.y * heightScale
        };
    };

    const time = Date.now() * 0.001;

    // 2. Draw animated flight connections
    MapConfig.routes.forEach(route => {
        const start = getCoords(route.from);
        const end = getCoords(route.to);

        // Arching quadratic curve math
        const controlX = (start.x + end.x) / 2;
        const controlY = Math.min(start.y, end.y) - 50 * heightScale;

        // Draw static path line
        ctx.strokeStyle = route.color;
        ctx.lineWidth = 2.5;
        ctx.lineCap = 'round';
        ctx.shadowBlur = 6;
        ctx.shadowColor = route.glowColor;
        ctx.globalAlpha = 0.55;

        ctx.beginPath();
        ctx.moveTo(start.x, start.y);
        ctx.quadraticCurveTo(controlX, controlY, end.x, end.y);
        ctx.stroke();
        
        ctx.globalAlpha = 1.0;
        ctx.shadowBlur = 0; // Reset shadow

        // 3. Draw premium glowing tracer bead (flying flight particle)
        const duration = 3.5; // Cycle duration in seconds
        const t = (time / duration) % 1.0; // t normalized between 0.0 and 1.0

        // Quadratic Bezier Formula: B(t) = (1-t)^2*P0 + 2*(1-t)*t*P1 + t^2*P2
        const mt = 1 - t;
        const bx = mt * mt * start.x + 2 * mt * t * controlX + t * t * end.x;
        const by = mt * mt * start.y + 2 * mt * t * controlY + t * t * end.y;

        // Draw tracer bead glow
        const beadGlow = ctx.createRadialGradient(bx, by, 1, bx, by, 8);
        beadGlow.addColorStop(0, '#ffffff');
        beadGlow.addColorStop(0.3, route.color);
        beadGlow.addColorStop(1, 'rgba(255, 255, 255, 0)');
        
        ctx.fillStyle = beadGlow;
        ctx.beginPath();
        ctx.arc(bx, by, 8, 0, Math.PI * 2);
        ctx.fill();

        // Draw tiny center core bead
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(bx, by, 2.5, 0, Math.PI * 2);
        ctx.fill();
    });

    // 4. Draw pulsing concentric rings beneath markers directly on canvas
    MapConfig.nodes.forEach(node => {
        const x = node.x * widthScale;
        const y = node.y * heightScale;

        // Concentric pulse cycle
        const pulseRatio = (time % 2.0) / 2.0; // 0 to 1 cycle
        const radius = 6 + pulseRatio * 20;
        const opacity = 1.0 - pulseRatio;

        ctx.strokeStyle = node.id === 'umich' ? 'rgba(243, 208, 96, ' + opacity + ')' : 'rgba(255, 143, 163, ' + opacity + ')';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.stroke();
    });
};

window.initMapMarkers = function() {
    const markersContainer = document.getElementById('map-nodes-container');
    if (!markersContainer) return;
    
    markersContainer.replaceChildren();

    MapConfig.nodes.forEach(node => {
        const xPercent = (node.x / 800) * 100;
        const yPercent = (node.y / 400) * 100;

        const marker = document.createElement('div');
        marker.className = 'map-marker';
        marker.style.left = `${xPercent}%`;
        marker.style.top = `${yPercent}%`;

        // Highlight Current Active Location (UMich) with gold core
        if (node.id === 'umich') {
            marker.style.backgroundColor = '#f3d060';
            marker.style.boxShadow = '0 0 15px #f3d060';
        }

        const label = document.createElement('div');
        label.className = 'map-label';
        label.textContent = node.label;
        
        // Offset labels based on custom placement
        if (node.labelPosition === 'bottom') {
            label.style.top = '25px';
            label.style.left = '50%';
            label.style.transform = 'translateX(-50%)';
        } else if (node.labelPosition === 'left') {
            label.style.right = '25px';
            label.style.top = '50%';
            label.style.transform = 'translateY(-50%)';
        } else if (node.labelPosition === 'right') {
            label.style.left = '25px';
            label.style.top = '50%';
            label.style.transform = 'translateY(-50%)';
        } else { // top (default)
            label.style.bottom = '25px';
            label.style.left = '50%';
            label.style.transform = 'translateX(-50%)';
        }
        
        marker.appendChild(label);

        marker.addEventListener('mouseenter', () => {
            label.style.opacity = '1';
            label.style.transform = node.labelPosition === 'top' 
                ? 'translate(-50%, -8px)' 
                : (node.labelPosition === 'bottom' ? 'translate(-50%, 8px)' : 'translateY(-50%)');
        });
        marker.addEventListener('mouseleave', () => {
            label.style.opacity = '0';
            label.style.transform = 'none';
        });

        marker.addEventListener('click', () => {
            if (window.openDetailModal) {
                window.openDetailModal(node.title, node.desc, node.image);
            }
        });

        markersContainer.appendChild(marker);
    });
};

// Animation Loop for tracers and concentric pulses
let mapAnimId = null;
function animateMap() {
    const activeSection = document.querySelector('.app-section.active');
    if (activeSection && activeSection.id === 'map-section') {
        window.drawOriginsMap();
    }
    mapAnimId = requestAnimationFrame(animateMap);
}
animateMap();

window.addEventListener('resize', () => {
    const activeSection = document.querySelector('.app-section.active');
    if (activeSection && activeSection.id === 'map-section') {
        window.drawOriginsMap();
        window.initMapMarkers();
    }
});

mapBgImage.onload = () => {
    mapLoaded = true;
    window.drawOriginsMap();
    window.initMapMarkers();
};
mapBgImage.src = 'assets/map_bg.jpg?v=5';
