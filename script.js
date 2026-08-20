document.addEventListener("DOMContentLoaded", () => {
  const okayBtn = document.getElementById("okayBtn");
  const noBtn = document.getElementById("noBtn");
  const landingScreen = document.getElementById("landingScreen");
  const surpriseContent = document.getElementById("surpriseContent");
  const staggerCards = document.querySelectorAll(".card-stagger");
  const bgMusic = document.getElementById("bgMusic");

  let scaleFactor = 1;
  let noCount = 0;

  // Playful text sequence when she keeps clicking "No"
  const noMessages = [
    "NO 🙈",
    "Are you sure? 🥺",
    "Think again! 🌿",
    "Please? 🐾",
    "Pretty please? ✨",
    "Nice try! 😋",
    "Just click OKAY! 💚",
    "You can't escape! 🏃‍♂️"
  ];

  /* ---------------------------------------------------
     1. "NO" BUTTON CLICK HANDLER
     --------------------------------------------------- */
  noBtn.addEventListener("click", () => {
    noCount++;
    
    // Scale up the OKAY button
    scaleFactor += 0.4;
    okayBtn.style.transform = `scale(${scaleFactor})`;

    // Cycle through playful messages
    const messageIndex = Math.min(noCount, noMessages.length - 1);
    noBtn.innerHTML = noMessages[messageIndex];

    // Playful slight jitter/dodge shift
    const randomX = (Math.random() - 0.5) * 30;
    const randomY = (Math.random() - 0.5) * 20;
    noBtn.style.transform = `translate(${randomX}px, ${randomY}px)`;
  });

  /* ---------------------------------------------------
     2. "OKAY" BUTTON CLICK HANDLER (MUSIC & REVEAL)
     --------------------------------------------------- */
  okayBtn.addEventListener("click", () => {
    // Start Solace background music
    if (bgMusic) {
      bgMusic.volume = 0.5; // Set smooth volume
      bgMusic.play().catch((err) => {
        console.log("Autoplay check:", err);
      });
    }

    // Smooth transition out for the landing card
    landingScreen.style.opacity = "0";
    landingScreen.style.transform = "scale(0.8)";
    landingScreen.style.transition = "all 0.4s ease";

    setTimeout(() => {
      landingScreen.style.display = "none";
      surpriseContent.classList.remove("hidden");

      // Staggered reveal for cards and photobooth strip
      staggerCards.forEach((card, index) => {
        setTimeout(() => {
          card.classList.add("reveal");
        }, index * 850); // 220ms delay between each element
      });

      // Spawn floating decorative heart/sparkle particles
      spawnParticles();
    }, 450);
  });

  /* ---------------------------------------------------
     3. FLOATING BACKGROUND PARTICLES
     --------------------------------------------------- */
  function spawnParticles() {
    const bgDecorations = document.getElementById("bgDecorations");
    const icons = ["💚", "✨", "🐾", "🌿", "🤍"];

    for (let i = 0; i < 20; i++) {
      const particle = document.createElement("div");
      particle.innerText = icons[Math.floor(Math.random() * icons.length)];
      
      // Styling and randomized placement
      particle.style.position = "absolute";
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.top = `${Math.random() * 100}%`;
      particle.style.fontSize = `${14 + Math.random() * 16}px`;
      particle.style.opacity = `${0.4 + Math.random() * 0.5}`;
      particle.style.pointerEvents = "none";
      
      // Dynamic float animation
      particle.style.animation = `floatParticle ${3 + Math.random() * 4}s ease-in-out infinite alternate`;
      particle.style.animationDelay = `${Math.random() * 2}s`;

      if (bgDecorations) bgDecorations.appendChild(particle);
    }
  }

  /* ---------------------------------------------------
     4. SLOW TYPING CLOSING MODAL
     --------------------------------------------------- */
  const closingBtn = document.getElementById("closingBtn");
  const messageModal = document.getElementById("messageModal");
  const closeModalBtn = document.getElementById("closeModalBtn");

  const heartfeltMessages = [
    "Remember... 💚",
    "Always Keep moving forward no matter what ✨",
    "I'll always be here to support you 🌿",
    "I really hope our bond grows stronger 🐾",
    "You are important to me:)🌿",
    "And you are special! 🐾",
    "I hope you liked this mini web page!",
    "Because this webpage is 1 of 1 made by me!"
  ];

  let currentMsgIndex = 0;

  if (closingBtn) {
    closingBtn.addEventListener("click", () => {
      currentMsgIndex = 0;
      
      // Clear out old cards inside typing-container
      const typingContainer = document.querySelector(".typing-container");
      if (typingContainer) typingContainer.innerHTML = "";
      
      closeModalBtn.classList.remove("show-btn");
      messageModal.classList.remove("hidden");
      
      typeNextCard();
    });
  }

  function typeNextCard() {
    const typingContainer = document.querySelector(".typing-container");
    if (!typingContainer || currentMsgIndex >= heartfeltMessages.length) {
      closeModalBtn.classList.add("show-btn");
      return;
    }

    // Create a dedicated card element for this message
    const card = document.createElement("div");
    card.className = "typing-card";
    
    const textSpan = document.createElement("span");
    const cursor = document.createElement("span");
    cursor.className = "typing-cursor";
    cursor.textContent = "|";

    card.appendChild(textSpan);
    card.appendChild(cursor);
    typingContainer.appendChild(card);

    const fullText = heartfeltMessages[currentMsgIndex];
    let charIndex = 0;

    const typingInterval = setInterval(() => {
      if (charIndex < fullText.length) {
        textSpan.textContent += fullText.charAt(charIndex);
        charIndex++;
      } else {
        clearInterval(typingInterval);
        cursor.remove(); // Remove blinking cursor when line finishes typing

        currentMsgIndex++;
        
        // Pause 1.2s before spawning the next card below it
        setTimeout(() => {
          typeNextCard();
        }, 1200);
      }
    }, 70); // Typing speed per character
  }

  if (closeModalBtn) {
    closeModalBtn.addEventListener("click", () => {
      messageModal.classList.add("hidden");
    });
  }
});

/* Add keyframes for floating particles dynamically */
const styleSheet = document.createElement("style");
styleSheet.innerText = `
  @keyframes floatParticle {
    0% { transform: translateY(0px) rotate(0deg); }
    100% { transform: translateY(-25px) rotate(15deg); }
  }
`;
document.head.appendChild(styleSheet);