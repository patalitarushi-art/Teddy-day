// Popup functions
function openPopup(id) {
    const popup = document.getElementById(id);
    popup.style.visibility = "visible";
    popup.style.opacity = "1";
}

function closePopup(id) {
    const popup = document.getElementById(id);
    popup.style.opacity = "0";
    setTimeout(() => popup.style.visibility = "hidden", 300);
}

// Teddy click interaction
document.getElementById("teddy").addEventListener("click", () => {
    alert("Yohan, this teddy gives you a BIG warm hug! 🤗🧸");
});

// Music logic
let musicInitialized = false;
let isPlaying = false;
let music = document.getElementById('bg-music');

// Initialize music after first user interaction
function initMusic() {
    if (!musicInitialized) {
        music.play().then(() => {
            isPlaying = true;
            musicInitialized = true;
            console.log("Music started!");
        }).catch(err => {
            console.log("Browser blocked autoplay:", err);
        });
    }
}

// Toggle music button
function toggleMusic() {
    if (!musicInitialized) {
        alert("Tap anywhere on the page first to start the music 🎵");
        return;
    }

    if (!isPlaying) {
        music.play();
        isPlaying = true;
    } else {
        music.pause();
        isPlaying = false;
    }
}