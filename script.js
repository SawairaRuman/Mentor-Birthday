// ===========================================
// SCENE 1 - STARS
// ===========================================

const stars = document.getElementById("stars");

if (stars) {
    for (let i = 0; i < 250; i++) {
        const star = document.createElement("div");
        star.className = "star";
        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";
        star.style.opacity = Math.random();
        star.style.animationDelay = Math.random() * 3 + "s";
        stars.appendChild(star);
    }
}


// ===========================================
// SCENE 2 - STARS
// ===========================================

const scene2Stars = document.getElementById("scene2-stars");

if (scene2Stars) {
    for (let i = 0; i < 150; i++) {
        const star2 = document.createElement("div");
        star2.className = "star2";
        star2.style.left = Math.random() * 100 + "%";
        star2.style.top = Math.random() * 100 + "%";
        star2.style.opacity = Math.random();
        star2.style.animationDelay = Math.random() * 3 + "s";
        scene2Stars.appendChild(star2);
    }
}


// ===========================================
// SCENE 1 - LOADING
// ===========================================

const progress = document.querySelector(".loading-progress");
const percent = document.getElementById("loading-percent");

let value = 0;

const loading = setInterval(() => {

    value++;

    if (progress) progress.style.width = value + "%";
    if (percent) percent.innerHTML = value + "%";

    if (value >= 100) {

        clearInterval(loading);

        setTimeout(() => {

            const loadingScreen = document.getElementById("loading-screen");

            if (loadingScreen) {

                loadingScreen.style.opacity = "0";
                loadingScreen.style.transition = "1s";

                setTimeout(() => {

                    loadingScreen.style.display = "none";

                }, 1000);

            }

        }, 500);

    }

}, 30);

// ===========================================
// SCENE 2 - TYPING
// ===========================================

const typingText = document.getElementById("typingText");

const text = "A Surprise Awaits You...";

let index = 0;

function typeWriter() {

    if (!typingText) return;

    if (index < text.length) {

        typingText.innerHTML += text.charAt(index);

        index++;

        setTimeout(typeWriter, 70);

    }

}

typeWriter();

// ===========================================
// SCENE 2 -> SCENE 3
// ===========================================

const doorBtn = document.getElementById("doorBtn");
const magicDoor = document.getElementById("magicDoor");
const light = document.querySelector(".light-rays");

if (doorBtn) {

    doorBtn.addEventListener("click", () => {

        magicDoor?.classList.add("openDoor");
        light?.classList.add("lightOn");

        setTimeout(() => {

            document.getElementById("scene2")?.classList.add("hidden");
            document.getElementById("scene3")?.classList.remove("hidden");

        }, 1500);

    });

}

// ===========================================
// SCENE 3 -> SCENE 4
// ===========================================

const gift = document.getElementById("giftBox");
const message = document.querySelector(".birthday-message");
const music = document.getElementById("birthdayMusic");

if (gift) {

    gift.addEventListener("click", () => {

        gift.classList.add("openGift");

        message?.classList.add("showMessage");

        music?.play();

        if (typeof confetti === "function") {

            confetti({
                particleCount: 350,
                spread: 180,
                origin: { y: 0.6 }
            });

        }

        setTimeout(() => {

            document.getElementById("scene3")?.classList.add("hidden");
            document.getElementById("scene4")?.classList.remove("hidden");

        }, 3500);

    });

}

// ===========================================
// SCENE 4 - LETTER
// ===========================================

const envelope = document.getElementById("envelope");
const letter = document.getElementById("letter");

if (envelope) {

    envelope.addEventListener("click", () => {

        envelope.classList.add("openEnvelope");

        setTimeout(() => {

            letter?.classList.add("showLetter");

        }, 800);

    });

}

// ===========================================
// SCENE 4 -> SCENE 5
// ===========================================

const letterNext = document.getElementById("letterNext");

if (letterNext) {

    letterNext.addEventListener("click", () => {

        document.getElementById("scene4")?.classList.add("hidden");
        document.getElementById("scene5")?.classList.remove("hidden");

    });

}

// ===========================================
// SCENE 5 -> SCENE 6
// ===========================================

const galleryNext = document.getElementById("galleryNext");

if (galleryNext) {

    galleryNext.addEventListener("click", () => {

        document.getElementById("scene5")?.classList.add("hidden");
        document.getElementById("scene6")?.classList.remove("hidden");

    });

}

// ===========================================
// SCENE 6 -> SCENE 7
// ===========================================

const celebrateBtn = document.getElementById("celebrateBtn");

if (celebrateBtn) {

    celebrateBtn.addEventListener("click", () => {

        if (typeof confetti === "function") {

            confetti({
                particleCount: 800,
                spread: 360,
                origin: { y: 0.6 }
            });

        }

        setTimeout(() => {

            document.getElementById("scene6")?.classList.add("hidden");
            document.getElementById("scene7")?.classList.remove("hidden");

        }, 2000);

    });

}

// ===========================================
// RESTART
// ===========================================

const restartBtn = document.getElementById("restartBtn");

if (restartBtn) {

    restartBtn.addEventListener("click", () => {

        location.reload();

    });

}