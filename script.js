const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

canvas.width = 800;
canvas.height = 600;

// Game State
let gameRunning = false;
let startTime = 0;
let elapsedTime = 0;
let collectedItems = 0;
let gameMessage = '';

// Player (Swimmer)
const swimmer = {
    x: 50,
    y: canvas.height / 2,
    radius: 15,
    color: 'red',
    speed: 0,
    maxSpeed: 3,
    acceleration: 0.1,
    drag: 0.05,
    angle: 0, // Swimmer's orientation
    turnSpeed: 0.05,
};

// Collectible Items
const collectibles = [];
const numCollectibles = 10;
const collectibleRadius = 8;
const collectibleColor = 'gold';

// Finish Line
const finishLine = {
    x: canvas.width - 50,
    y: 0,
    width: 5,
    height: canvas.height,
    color: 'white',
};

// Input handling
const keys = {
    ArrowUp: false,
    ArrowDown: false,
    ArrowLeft: false,
    ArrowRight: false,
    w: false,
    a: false,
    s: false,
    d: false,
};

document.addEventListener('keydown', (e) => {
    if (e.key in keys) {
        keys[e.key] = true;
    }
});

document.addEventListener('keyup', (e) => {
    if (e.key in keys) {
        keys[e.key] = false;
    }
});

// Initialize Game
function initGame() {
    swimmer.x = 50;
    swimmer.y = canvas.height / 2;
    swimmer.speed = 0;
    swimmer.angle = 0;
    collectedItems = 0;
    gameMessage = 'Press SPACE to Start!';
    gameRunning = false;
    generateCollectibles();
}

function generateCollectibles() {
    collectibles.length = 0; // Clear existing
    for (let i = 0; i < numCollectibles; i++) {
        collectibles.push({
            x: Math.random() * (canvas.width - 200) + 100, // Avoid edges and start/finish
            y: Math.random() * (canvas.height - 40) + 20,
            radius: collectibleRadius,
            color: collectibleColor,
            collected: false,
        });
    }
}

// Update Game State
function update() {
    if (!gameRunning) return;

    // Update time
    elapsedTime = (Date.now() - startTime) / 1000;
    document.getElementById('time').textContent = elapsedTime.toFixed(2);
    document.getElementById('collected').textContent = collectedItems;

    // Handle Swimmer Movement
    if (keys.ArrowUp || keys.w) {
        swimmer.speed += swimmer.acceleration;
    } else {
        swimmer.speed -= swimmer.drag;
    }
    swimmer.speed = Math.max(0, Math.min(swimmer.speed, swimmer.maxSpeed));

    if (keys.ArrowLeft || keys.a) {
        swimmer.angle -= swimmer.turnSpeed;
    }
    if (keys.ArrowRight || keys.d) {
        swimmer.angle += swimmer.turnSpeed;
    }

    swimmer.x += swimmer.speed * Math.cos(swimmer.angle);
    swimmer.y += swimmer.speed * Math.sin(swimmer.angle);

    // Keep swimmer within canvas bounds
    if (swimmer.x - swimmer.radius < 0) swimmer.x = swimmer.radius;
    if (swimmer.x + swimmer.radius > canvas.width) swimmer.x = canvas.width - swimmer.radius;
    if (swimmer.y - swimmer.radius < 0) swimmer.y = swimmer.radius;
    if (swimmer.y + swimmer.radius > canvas.height) swimmer.y = canvas.height - swimmer.radius;

    // Check for collectible collection
    collectibles.forEach((collectible) => {
        if (!collectible.collected) {
            const dist = Math.hypot(swimmer.x - collectible.x, swimmer.y - collectible.y);
            if (dist < swimmer.radius + collectible.radius) {
                collectible.collected = true;
                collectedItems++;
            }
        }
    });

    // Check for finish line
    if (swimmer.x + swimmer.radius > finishLine.x && collectedItems === numCollectibles) {
        gameRunning = false;
        gameMessage = `You finished in ${elapsedTime.toFixed(2)}s and collected all items! Press R to Restart.`;
        document.getElementById('message').textContent = gameMessage;
    } else if (swimmer.x + swimmer.radius > finishLine.x && collectedItems < numCollectibles) {
        gameMessage = 'Collect all items before crossing the finish line!';
        document.getElementById('message').textContent = gameMessage;
    }
}

// Render Game Elements
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw water effect (simple lines for now)
    ctx.strokeStyle = 'rgba(0, 100, 255, 0.3)';
    ctx.lineWidth = 1;
    for (let i = 0; i < canvas.height; i += 20) {
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(canvas.width, i + Math.sin(Date.now() * 0.005 + i * 0.1) * 5); // Simple wave
        ctx.stroke();
    }


    // Draw Finish Line
    ctx.fillStyle = finishLine.color;
    ctx.fillRect(finishLine.x, finishLine.y, finishLine.width, finishLine.height);

    // Draw Collectibles
    collectibles.forEach((collectible) => {
        if (!collectible.collected) {
            ctx.beginPath();
            ctx.arc(collectible.x, collectible.y, collectible.radius, 0, Math.PI * 2);
            ctx.fillStyle = collectible.color;
            ctx.fill();
            ctx.strokeStyle = 'rgba(0,0,0,0.3)';
            ctx.stroke();
        }
    });

    // Draw Swimmer (simple circle with direction indicator)
    ctx.beginPath();
    ctx.arc(swimmer.x, swimmer.y, swimmer.radius, 0, Math.PI * 2);
    ctx.fillStyle = swimmer.color;
    ctx.fill();
    ctx.strokeStyle = 'black';
    ctx.stroke();

    // Draw swimmer direction
    ctx.beginPath();
    ctx.moveTo(swimmer.x, swimmer.y);
    ctx.lineTo(
        swimmer.x + swimmer.radius * Math.cos(swimmer.angle),
        swimmer.y + swimmer.radius * Math.sin(swimmer.angle)
    );
    ctx.strokeStyle = 'black';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Display messages
    document.getElementById('message').textContent = gameMessage;
}

// Game Loop
function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

// Event listener for starting/restarting the game
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && !gameRunning) {
        gameRunning = true;
        startTime = Date.now();
        gameMessage = '';
        generateCollectibles(); // Reset collectibles on start
    }
    if (e.code === 'KeyR' && !gameRunning) {
        initGame();
        document.getElementById('message').textContent = gameMessage;
        document.getElementById('time').textContent = '0.00';
        document.getElementById('collected').textContent = '0';
    }
});

initGame();
gameLoop();