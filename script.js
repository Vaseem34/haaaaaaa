/* =========================================
   script.js - Logic & Interactivity
   ========================================= */

// Move between screens
function nextScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
}

// Make the "No" button run away (just for fun)
function dodgeButton() {
    const btn = document.getElementById('no-btn');
    const x = Math.random() * 100 - 50;
    const y = Math.random() * 100 - 50;
    btn.style.transform = `translate(${x}px, ${y}px)`;
}

// Setup the dark room for the interactive stage
function setupStage() {
    nextScreen('screen5');
    document.body.style.backgroundColor = 'var(--bg-dark)';
    document.querySelector('.stars-bg').style.opacity = '0.1';
}

// Logic for the interactive stage (Lights -> Music -> Cake -> Balloons -> Letter)
let stageCount = 0;
function advanceStage() {
    const btn = document.getElementById('stage-btn');
    const title = document.getElementById('stage-title');
    
    if (stageCount === 0) {
        // 1. Turn on lights
        document.body.style.backgroundColor = 'var(--bg-light)';
        document.querySelector('.stars-bg').style.opacity = '0.4';
        title.style.color = 'var(--text-main)';
        document.getElementById('bunting-img').classList.remove('hidden');
        btn.innerText = "Play Music 🎵";
    } 
    else if (stageCount === 1) {
        // 2. Play Music & Show Cake
        btn.innerText = "Decorate 🎈";
        document.getElementById('cake-img').classList.remove('hidden');
    }
    else if (stageCount === 2) {
        // 3. Fly Balloons
        btn.innerText = "I Have A Message For You Madam 💌";
        document.getElementById('balloons-img').classList.remove('hidden');
    }
    else if (stageCount === 3) {
        // 4. Move to Letter Screen
        nextScreen('screen6');
    }
    stageCount++;
}

// Logic for opening the envelope
function openLetter() {
    const envelope = document.getElementById('envelope-wrapper');
    envelope.innerHTML = "<h2 style='color: white; margin: 0;'>Opening... ✨</h2>";
    
    // Wait a moment, hide envelope, show letter
    setTimeout(() => {
        envelope.classList.add('hidden');
        document.getElementById('letter-content').classList.remove('hidden');
    }, 600);
}