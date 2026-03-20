
const PRIZES = [50, 50, 60, 60, 70, 80, 90, 100, 110, 200];
const ICONS = ['🌙', '🌸', '🏮', '🍬', '🤷‍♀️', '👑', '🎉', '✨', '🎁', '💕'];
const COLORS = ['#ef4444', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6', '#ec4899', '#21dd40', '#bbff00', '#ff0055', '#48ecbb'];

let state = { name: "", spinning: false, currentRotation: 0, lastWin: 0 };

function drawWheel() {
    const svg = document.getElementById('svg-wheel');
    const total = PRIZES.length;
    const angleStep = 360 / total;

    PRIZES.forEach((prize, i) => {
        const startAngle = i * angleStep;
        const endAngle = (i + 1) * angleStep;

        const x1 = 50 + 50 * Math.cos(Math.PI * startAngle / 180);
        const y1 = 50 + 50 * Math.sin(Math.PI * startAngle / 180);
        const x2 = 50 + 50 * Math.cos(Math.PI * endAngle / 180);
        const y2 = 50 + 50 * Math.sin(Math.PI * endAngle / 180);

        const pathData = `M 50 50 L ${x1} ${y1} A 50 50 0 0 1 ${x2} ${y2} Z`;

        const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
        const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
        path.setAttribute("d", pathData);
        path.setAttribute("fill", COLORS[i]);
        path.setAttribute("stroke", "rgba(255,255,255,0.3)");
        path.setAttribute("stroke-width", "0.5");

        const textAngle = startAngle + (angleStep / 2);
        const textX = 50 + 32 * Math.cos(Math.PI * textAngle / 180);
        const textY = 50 + 32 * Math.sin(Math.PI * textAngle / 180);

        const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
        text.setAttribute("x", textX);
        text.setAttribute("y", textY);
        text.setAttribute("fill", "#fff");
        text.setAttribute("font-size", "9");
        text.setAttribute("text-anchor", "middle");
        text.setAttribute("dominant-baseline", "middle");
        text.setAttribute("transform", `rotate(${textAngle + 90}, ${textX}, ${textY})`);
        text.textContent = ICONS[i];

        g.appendChild(path);
        g.appendChild(text);
        svg.appendChild(g);
    });
}

function showToast(text) {
    const t = document.getElementById('toast');
    t.innerText = text;
    t.style.display = 'block';
    setTimeout(() => t.style.display = 'none', 3000);
}

function startApp() {
    const name = document.getElementById('user-name').value.trim();
    if (!name) { showToast("দোস্ত, নাম না লিখলে চিনব কেমনে? 😊"); return; }
    state.name = name;
    // document.getElementById('greet').innerText = `ঈদ মোবারক, ${name}! 👋`;
    document.getElementById('greet').innerHTML = "ঈদ মোবারক! 👋"; 
    drawWheel();
    document.getElementById('screen-start').classList.remove('active');
    document.getElementById('screen-wheel').classList.add('active');
}

function startSpin() {
    if (state.spinning) return;
    state.spinning = true;

    const btn = document.getElementById('spin-btn');
    btn.innerText = "ঘুরছে... একটু ওয়েট কর!";
    btn.disabled = true;
    btn.style.opacity = "0.7";

    const wheel = document.getElementById('wheel-inner');
    const total = PRIZES.length;
    const degPerSlice = 360 / total;

    const winningIdx = Math.floor(Math.random() * total);
    const rotations = 360 * 150;
    const stopAngle = 360 - (winningIdx * degPerSlice + (degPerSlice / 2));

    state.currentRotation += rotations + (stopAngle - (state.currentRotation % 360) + 360) % 360;
    wheel.style.transform = `rotate(${state.currentRotation}deg)`;

    setTimeout(() => {
        state.lastWin = PRIZES[winningIdx];
        document.getElementById('res-amt').innerText = state.lastWin;
        document.getElementById('res-msg').innerText = `${state.name}, তুই তো দেখি বড়লোক হয়ে গেলি! ${state.lastWin} টাকা পেলি! 😎`;

        document.getElementById('screen-wheel').classList.remove('active');
        document.getElementById('screen-result').classList.add('active');

        confetti({
            particleCount: 250,
            spread: 80,
            origin: { y: 0.6 },
            colors: COLORS
        });
    }, 15000);
}

function share(platform) {
    const text = `ঈদ মোবারক! 🌙 দোস্ত, আমি তোর কাছে ${state.lastWin} টাকা ঈদের সালামি পাই 😎 তাড়াতাড়ি দেখ: ${window.location.href}`;
    const url = platform === 'wa' ? `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}` : `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`;
    window.open(url);
}
