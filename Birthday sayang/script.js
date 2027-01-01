
// =====================================
// 1. SLIDE NAVIGATION
// =====================================

const slides = document.querySelectorAll(".slide");
const progressFill = document.getElementById("progressFill");
const navigationDots = document.getElementById("navigationDots");

let currentSlide = 0;

// Create navigation dots automatically
slides.forEach((slide, index) => {

    const dot = document.createElement("button");

    dot.className = "nav-dot";

    dot.setAttribute(
        "aria-label",
        "Go to " + slide.dataset.name
    );

    dot.addEventListener("click", () => {
        showSlide(index);
    });

    navigationDots.appendChild(dot);

});

const dots = document.querySelectorAll(".nav-dot");

function showSlide(index) {

    if (index < 0 || index >= slides.length) {
        return;
    }

    slides[currentSlide].classList.remove("active");

    currentSlide = index;

    slides[currentSlide].classList.add("active");

    // Update progress
    const progress =
        ((currentSlide + 1) / slides.length) * 100;

    progressFill.style.width = progress + "%";

    // Update navigation dots
    dots.forEach((dot, i) => {

        dot.classList.toggle(
            "active",
            i === currentSlide
        );

    });

    // Reset slide scroll
    slides[currentSlide].scrollTop = 0;

}

function nextSlide() {

    if (currentSlide < slides.length - 1) {
        showSlide(currentSlide + 1);
    }

}

function prevSlide() {

    if (currentSlide > 0) {
        showSlide(currentSlide - 1);
    }

}

function goToFirstSlide() {

    showSlide(0);

}


// =====================================
// 2. KEYBOARD NAVIGATION
// =====================================

document.addEventListener("keydown", function(event) {

    if (event.key === "ArrowRight") {
        nextSlide();
    }

    if (event.key === "ArrowLeft") {
        prevSlide();
    }

});


// =====================================
// 3. BACKGROUND MUSIC
// =====================================

const music = document.getElementById("bgMusic");

const musicBtn = document.getElementById("musicBtn");

const musicLabel = document.getElementById("musicLabel");

function toggleMusic() {

    if (music.paused) {

        music.play()
            .then(() => {

                musicLabel.textContent = "Pause Music";

                musicBtn.classList.add("playing");

            })
            .catch(() => {

                musicLabel.textContent = "Play Music";

                alert(
                    "Musik belum bisa diputar. Pastikan file assets/musik.mp3 tersedia."
                );

            });

    } else {

        music.pause();

        musicLabel.textContent = "Play Music";

        musicBtn.classList.remove("playing");

    }

}


// =====================================
// 4. BLOW THE BIRTHDAY CANDLE
// =====================================

function blowCandle() {

    const flame = document.getElementById("flame");

    const wishStatus = document.getElementById("wishStatus");

    const blowBtn = document.getElementById("blowBtn");

    if (flame.style.display === "none") {
        return;
    }

    flame.style.display = "none";

    wishStatus.textContent =
        "Aamiin! May all your wishes come true. ♡";

    blowBtn.textContent = "Wish sent successfully! ✨";

    createHeartBurst();

}


// =====================================
// 5. REASONS CARD INTERACTION
// =====================================

function toggleReason(card) {

    card.classList.toggle("revealed");

}


// =====================================
// 6. SECRET LETTER
// =====================================

let letterOpened = false;

function openLetter() {

    const envelope = document.getElementById("envelope");

    const letter = document.getElementById("secretLetter");

    const hint = document.getElementById("envelopeHint");

    if (!letterOpened) {

        envelope.classList.add("open");

        hint.textContent = "Your little letter is open ♡";

        letter.style.display = "block";

        letterOpened = true;

        createHeartBurst();

    } else {

        envelope.classList.remove("open");

        hint.textContent = "Tap the envelope to close";

        letter.style.display = "none";

        letterOpened = false;

    }

}


// =====================================
// 7. FLOATING HEART ANIMATION
// =====================================

const floatingLayer = document.getElementById("floatingLayer");

function createFloatingHeart() {

    const heart = document.createElement("span");

    heart.className = "floating-heart";

    const symbols = ["♡", "♥", "✧", "✿"];

    heart.textContent =
        symbols[Math.floor(Math.random() * symbols.length)];

    heart.style.left = Math.random() * 100 + "%";

    heart.style.fontSize =
        (12 + Math.random() * 18) + "px";

    const duration = 7 + Math.random() * 7;

    heart.style.animationDuration = duration + "s";

    floatingLayer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, duration * 1000);

}

// Create floating hearts periodically
setInterval(createFloatingHeart, 1100);


// =====================================
// 8. HEART BURST EFFECT
// =====================================

function createHeartBurst() {

    for (let i = 0; i < 12; i++) {

        const heart = document.createElement("span");

        heart.className = "floating-heart";

        heart.textContent = "♡";

        heart.style.left =
            (35 + Math.random() * 30) + "%";

        heart.style.bottom = "35%";

        heart.style.fontSize =
            (15 + Math.random() * 20) + "px";

        heart.style.animationDuration =
            (2 + Math.random() * 2) + "s";

        floatingLayer.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 4000);

    }

}


// =====================================
// 9. INITIALIZE WEBSITE
// =====================================

showSlide(0);