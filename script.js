const playlist = [
    { title: "My Kind Of Woman", src: "My Kind Of Woman - Mac DeMarco.mpeg.mp3" },
    { title: "Tomorrow Never Came", src: "Tommorow Never Came - Lana Del Rey.mpeg.mp3" },
    { title: "Enough For You", src: "Enough For You - Olivia Rodrigo.mp3.mpeg.mp3" },
    { title: "Flackito Jodye", src: "FLACKITO FLOYD - ASAP ROCKY.mpeg.mp3" }
];
let currentTrack = 0;
const audio = document.getElementById('main-audio');
const playBtn = document.getElementById('play-btn');
const trackInfo = document.getElementById('track-info');

function loadTrack(index) { audio.src = playlist[index].src; trackInfo.innerText = playlist[index].title; }
function togglePlay() { if (audio.paused) { audio.play(); playBtn.innerText = "⏸️"; } else { audio.pause(); playBtn.innerText = "▶️"; } }
function nextTrack() { currentTrack = (currentTrack + 1) % playlist.length; loadTrack(currentTrack); audio.play(); playBtn.innerText = "⏸️"; }
function prevTrack() { currentTrack = (currentTrack - 1 + playlist.length) % playlist.length; loadTrack(currentTrack); audio.play(); playBtn.innerText = "⏸️"; }

function initBgParticles() {
    setInterval(() => {
        const p = document.createElement('div'); p.className = 'fall-p';
        p.innerText = ['🌸', '💖', '🌹', '✨'][Math.floor(Math.random() * 4)];
        p.style.left = Math.random() * 100 + 'vw'; p.style.fontSize = (Math.random() * 20 + 20) + 'px';
        p.style.animationDuration = (Math.random() * 2 + 2) + 's';
        document.getElementById('bg-fall-container').appendChild(p); setTimeout(() => p.remove(), 5000);
    }, 200);
}

document.addEventListener('mousemove', (e) => {
    const trail = document.createElement('div'); trail.className = 'cursor-trail';
    trail.innerText = '✨'; trail.style.left = e.clientX + 'px'; trail.style.top = e.clientY + 'px';
    trail.style.fontSize = '25px'; document.body.appendChild(trail); setTimeout(() => trail.remove(), 600);
});

document.addEventListener('click', (e) => {
    if (document.getElementById("myModal").style.display === "block") return;
    for(let i=0; i<5; i++) {
        const tap = document.createElement('div'); tap.className = 'tap-p'; tap.innerText = '💖';
        tap.style.left = e.clientX + 'px'; tap.style.top = e.clientY + 'px';
        tap.style.setProperty('--dx', (Math.random() - 0.5) * 400 + 'px');
        tap.style.setProperty('--dy', (Math.random() - 0.5) * 400 + 'px');
        document.body.appendChild(tap); setTimeout(() => tap.remove(), 800);
    }
});

function showSurprise(cardElement, message) {
    const modal = document.getElementById("myModal");
    const container = document.getElementById("modal-media-container");
    const sourceMedia = cardElement.querySelector('img, video');
    container.innerHTML = '';
    const cloned = sourceMedia.cloneNode(true);
    cloned.className = 'modal-media';
    if(sourceMedia.tagName === 'VIDEO') cloned.controls = true;
    container.appendChild(cloned);
    document.getElementById("surprise-text").innerText = message;
    modal.style.display = "block";
}
function closeModal() { document.getElementById("myModal").style.display = "none"; }
window.onload = () => { loadTrack(0); initBgParticles(); };