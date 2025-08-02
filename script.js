function showBirthday() {
    document.getElementById("startScreen").style.display = "none";
    document.getElementById("birthdayScreen").style.display = "flex";
  }
  
  function showCake() {
    document.getElementById("birthdayScreen").style.display = "none";
    document.getElementById("cakeScreen").style.display = "flex";
  }
  
  function showEnvelope() {
    document.getElementById("cakeScreen").style.display = "none";
    document.getElementById("envelopeScreen").style.display = "flex";
  }
  
  function openLetter() {
    document.getElementById("letter").style.display = "block";
  }
  
  function downloadLetter() {
    alert("Download feature coming soon!");
  }
  
  function restart() {
    document.getElementById("envelopeScreen").style.display = "none";
    document.getElementById("letter").classList.add("hidden");
    document.getElementById("buttonContainer").classList.add("hidden");
    document.getElementById("startScreen").style.display = "flex";
  }

  flame.addEventListener("click", function () {
    flame.style.opacity = "0";
    flame.style.transition = "opacity 0.5s ease";
  
    setTimeout(() => {
      flame.style.opacity = "1";
    }, 3000);
  });

  document.addEventListener("DOMContentLoaded",
  function() {
    const envelope =
    document.querySelector('.envelope-img');

    if(envelope) {
        envelope.addEventListener('click',() => {
            envelope.classList.toggle('open-envelope');
        });
    }
  })

  document.addEventListener("DOMContentLoaded", function () {
    const envelope = document.getElementById('envelope');
    const letter = document.getElementById('letter');
    const buttonContainer = document.querySelector('.button-container');
    const welcomeImage = document.getElementById('welcomeImage');
  
    if (envelope && letter && buttonContainer && welcomeImage) {
      envelope.addEventListener('click', () => {
        // Show letter and buttons
        letter.classList.remove('hidden');
        buttonContainer.classList.remove('hidden');
  
        // Hide the welcome image
        welcomeImage.style.display = 'none';
      });
    }
  });