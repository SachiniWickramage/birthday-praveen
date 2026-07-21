let typewriterStarted = false;
let typingTimer = null;
const screens = document.querySelectorAll(".screen");

const yesButton = document.getElementById("yes-btn");
const noButton = document.getElementById("no-btn");
const noMessage = document.getElementById("no-message");

const correctAnswerButton = document.getElementById("correct-answer");
const wrongAnswerButton = document.querySelector(".wrong-answer");
const quizMessage = document.getElementById("quiz-message");
const quizNextButton = document.getElementById("quiz-next");

const slideshowImage = document.getElementById("slideshow-image");
const slideCaption = document.getElementById("slide-caption");
const nextSlideButton = document.getElementById("next-slide");
const previousSlideButton = document.getElementById("previous-slide");

const typewriterText = document.getElementById("typewriter-text");
const letterNextButton = document.getElementById("letter-next");

const cakeButton = document.getElementById("cake-button");
const flames = document.getElementById("flames");
const wishMessage = document.getElementById("wish-message");
const finalNextButton = document.getElementById("final-next");

const music = document.getElementById("background-music");
const musicToggle = document.getElementById("music-toggle");

const replayButton = document.getElementById("replay-btn");

const flipCards = document.querySelectorAll(".flip-card");



flipCards.forEach((card) => {
  card.addEventListener("click", () => {
    card.classList.toggle("flipped");
  });
});








let noClickCount = 0;
let currentSlide = 0;
let slideTimer = null;
let musicPlaying = false;

const noMessages = [
  "Are you sure? 🥺",
  "I made this especially for you...",
  "Please don't break my heart 💔",
  "The No button is getting shy now 😅",
  "You have only one correct choice left 😌❤️"
];

const slideData = [
  {
    src: "photo1.JPG",
    caption: "One of my favourite memories ❤️"
  },
  {
    src: "photo2.JPG",
    caption: "Every moment with you feels special"
  },
  {
    src: "photo3.JPG",
    caption: "You always make my heart smile"
  },
  {
    src: "photo4.JPG",
    caption: "My favourite person, always"
  },
  {
    src: "photo5.JPG",
    caption: "More beautiful memories are waiting for us"
  },
  {
    src: "photo6.JPG",
    caption: "Us, forever and always ❤️"
  }
];

const birthdayLetter = `Happy Birthday, love of my life❤️!

Every day with you feels like a beautiful chapter in my favourite story.

Thank you for making me smile, supporting me, caring for me, and filling my life with so many special memories.

I hope this birthday brings you all the happiness, success, peace, love, and blessings you deserve.

No matter where life takes us, you will always have a very special place in my heart.

I am so grateful that you are in my life.

My feelings would never change for you regardless of the situation. I'm here for you everything when it comes down to you.

Happy Birthday once again, Praveen.

I love you more than words can ever explain.

This is my last love era, if this ends, I'm never gonna open my heart for anyone again.

Forever yours,
Sachi ❤️`;

/* -----------------------------
   Screen Navigation
----------------------------- */

function showScreen(screenId) {
  screens.forEach((screen) => {
    screen.classList.remove("active");
  });

  const nextScreen = document.getElementById(screenId);

  if (nextScreen) {
    nextScreen.classList.add("active");
  }

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

  if (screenId === "memories-screen") {
    startSlideshow();
  } else {
    stopSlideshow();
  }

  if (screenId === "letter-screen") {
    startTypewriter();
  }

  if (screenId === "final-screen") {
    launchFinalCelebration();
  }
}

document.querySelectorAll("[data-next]").forEach((button) => {
  button.addEventListener("click", () => {
    const nextScreenId = button.dataset.next;
    showScreen(nextScreenId);
  });
});

/* -----------------------------
   Confetti
----------------------------- */

function fireConfetti(amount = 180) {
  if (typeof confetti !== "function") {
    return;
  }

  confetti({
    particleCount: amount,
    spread: 110,
    origin: {
      y: 0.65
    }
  });
}

function launchFinalCelebration() {
  fireConfetti(280);

  if (typeof confetti !== "function") {
    return;
  }

  const celebrationEnd = Date.now() + 4000;

  const celebrationTimer = setInterval(() => {
    if (Date.now() > celebrationEnd) {
      clearInterval(celebrationTimer);
      return;
    }

    confetti({
      particleCount: 12,
      angle: 60,
      spread: 70,
      origin: {
        x: 0,
        y: 0.7
      }
    });

    confetti({
      particleCount: 12,
      angle: 120,
      spread: 70,
      origin: {
        x: 1,
        y: 0.7
      }
    });
  }, 230);
}

/* -----------------------------
   Music
----------------------------- */

async function startMusic() {
  try {
    await music.play();
    musicPlaying = true;
    musicToggle.textContent = "🔊";
  } catch (error) {
    musicPlaying = false;
    musicToggle.textContent = "🔇";
  }
}

musicToggle.addEventListener("click", async () => {
  if (musicPlaying) {
    music.pause();
    musicPlaying = false;
    musicToggle.textContent = "🔇";
  } else {
    await startMusic();
  }
});

/* -----------------------------
   Yes and No Buttons
----------------------------- */

yesButton.addEventListener("click", () => {

  fireConfetti(250);

  startMusic();

  showScreen("yay-screen");

});

function moveNoButton() {

  const padding = 20;

  const maxX =
    window.innerWidth -
    noButton.offsetWidth -
    padding;

  const maxY =
    window.innerHeight -
    noButton.offsetHeight -
    padding;

  const x = Math.random() * maxX;
  const y = Math.random() * maxY;

  noButton.style.position = "fixed";
  noButton.style.left = `${x}px`;
  noButton.style.top = `${y}px`;
  noButton.style.zIndex = "999";
}

noButton.addEventListener("click", () => {

  const messageIndex = Math.min(
    noClickCount,
    noMessages.length - 1
  );

  noMessage.textContent = noMessages[messageIndex];

  noClickCount++;

  // Make YES button larger
  const scale = Math.min(
    1 + (noClickCount * 0.12),
    1.6
  );

  yesButton.style.transform = `scale(${scale})`;

  // Move NO button after 3 clicks
  if (noClickCount >= 3) {
    moveNoButton();
  }

  // Hide NO button after 5 clicks
  if (noClickCount >= 5) {

    noButton.style.display = "none";

    noMessage.innerHTML =
      "😂 You have no choice now...<br><strong>Press YES ❤️</strong>";

  }

});

/* -----------------------------
   Quiz
----------------------------- */

wrongAnswerButton.addEventListener("click", () => {
  quizMessage.textContent =
    "Wrong answer 😂 Please try again!";
});

correctAnswerButton.addEventListener("click", () => {
  quizMessage.textContent =
    "Correct! Praveen is the most handsome 😍❤️";

  quizNextButton.classList.remove("hidden");

  fireConfetti(160);
});

/* -----------------------------
   Slideshow
----------------------------- */

function updateSlide() {
  const currentPhoto = slideData[currentSlide];

  slideshowImage.src = currentPhoto.src;
  slideCaption.textContent = currentPhoto.caption;
}

function nextSlide() {
  currentSlide =
    (currentSlide + 1) % slideData.length;

  updateSlide();
}

function previousSlide() {
  currentSlide =
    (currentSlide - 1 + slideData.length) %
    slideData.length;

  updateSlide();
}

function startSlideshow() {
  stopSlideshow();

  slideTimer = setInterval(() => {
    nextSlide();
  }, 3500);
}

function stopSlideshow() {
  if (slideTimer) {
    clearInterval(slideTimer);
    slideTimer = null;
  }
}

nextSlideButton.addEventListener("click", () => {
  nextSlide();
});

previousSlideButton.addEventListener("click", () => {
  previousSlide();
});

/* -----------------------------
   Typewriter Letter
----------------------------- */

function startTypewriter() {
  if (typewriterStarted) {
    return;
  }

  typewriterStarted = true;
  typewriterText.textContent = "";
  letterNextButton.classList.add("hidden");

  let letterIndex = 0;

  if (typingTimer) {
    clearInterval(typingTimer);
  }

  typingTimer = setInterval(() => {
    typewriterText.textContent +=
      birthdayLetter.charAt(letterIndex);

    letterIndex += 1;

    if (letterIndex >= birthdayLetter.length) {
      clearInterval(typingTimer);
      typingTimer = null;

      letterNextButton.classList.remove("hidden");
    }
  }, 28);
}
/* -----------------------------
   Birthday Cake
----------------------------- */

cakeButton.addEventListener("click", () => {
  flames.textContent = "✨ ✨ ✨";

  wishMessage.textContent =
    "Your wish has been sent to the universe ❤️";

  finalNextButton.classList.remove("hidden");

  fireConfetti(260);
});

/* -----------------------------
   Photo Lightbox
----------------------------- */


/* -----------------------------
   Floating Hearts
----------------------------- */

function createFloatingHeart() {
  const floatingHeartContainer =
    document.getElementById("floating-hearts");

  const heart = document.createElement("span");

  const heartSymbols = [
    "❤️",
    "💕",
    "💖",
    "💗",
    "💘"
  ];

  heart.className = "floating-heart";

  heart.textContent =
    heartSymbols[
      Math.floor(Math.random() * heartSymbols.length)
    ];

  heart.style.left =
    `${Math.random() * 100}%`;

  heart.style.fontSize =
    `${16 + Math.random() * 24}px`;

  heart.style.animationDuration =
    `${6 + Math.random() * 5}s`;

  floatingHeartContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 11000);
}

setInterval(() => {
  createFloatingHeart();
}, 500);

/* -----------------------------
   Replay
----------------------------- */

replayButton.addEventListener("click", () => {
  noClickCount = 0;
  currentSlide = 0;

  if (typingTimer) {
    clearInterval(typingTimer);
    typingTimer = null;
  }

  typewriterStarted = false;
  typewriterText.textContent = "";

  noMessage.textContent = "";
  quizMessage.textContent = "";
  wishMessage.textContent = "";

  noButton.classList.remove("hidden");

  noButton.style.position = "";
  noButton.style.left = "";
  noButton.style.top = "";
  noButton.style.zIndex = "";

  yesButton.style.transform = "";

  quizNextButton.classList.add("hidden");
  finalNextButton.classList.add("hidden");
  letterNextButton.classList.add("hidden");

  flames.textContent = "🔥 🔥 🔥";

  flipCards.forEach((card) => {
    card.classList.remove("flipped");
  });

  updateSlide();
  showScreen("welcome-screen");
});





/* -----------------------------
   Start Website
----------------------------- */

updateSlide();