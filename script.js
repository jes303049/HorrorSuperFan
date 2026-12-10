console.log("JavaScript is linked and ready to go!");

var artSound = new Audio("sounds/The Clown Cafe Song REAL.mp3");
var michaelSound = new Audio("sounds/Michael Myers Theme .wav");
var ghostfaceSound = new Audio("sounds/Chasing.mp3");
var resetSound = new Audio("sounds/click.wav");

var artName = "ART THE CLOWN";
var michaelName = "MICHAEL MYERS";
var ghostfaceName = "GHOSTFACE";

var artclicks = 0;
var michaelclicks = 0;
var ghostclicks = 0;

function stopSounds() {
  artSound.pause();
  michaelSound.pause();
  ghostfaceSound.pause();

  artSound.currentTime = 0;
  michaelSound.currentTime = 0;
  ghostfaceSound.currentTime = 0;
}

function changeTerrifier() {
  stopSounds();
  artSound.play();
  artclicks++;
  console.log(artclicks);

  // click 1
  if (artclicks == 1) {
    document.getElementById("theater-gif").style.display = "block";
    document.getElementById("theater-gif").src =
      "images/Happy Shock GIF by Regal (1).gif";
    document.getElementById("character-info").style.display = "none";
  }

  // click 2
  if (artclicks == 2) {
    document.querySelectorAll(".square").forEach(function (square) {
      square.style.display = "none";
    });
    document.getElementById("character-info").style.display = "flex";
    document.getElementById("character-name").textContent = artName;
    document.getElementById("character-description").textContent =
      "Art the Clown is a silent, twisted killer known for his creepy appearance, disturbing sense of humor, and unpredictable behavior. With his black-and-white makeup, exaggerated expressions, and unsettling personality, he turns every encounter into a terrifying performance.";
  }
}

function changeMichael() {
  stopSounds();
  michaelSound.play();
  michaelclicks++;
  console.log(michaelclicks);

  // click 1
  if (michaelclicks == 1) {
    document.getElementById("theater-gif").style.display = "block";
    document.getElementById("theater-gif").src =
      "images/Michael Myers Halloween GIF.gif";
    document.getElementById("character-info").style.display = "none";
  }

  // click 2
  if (michaelclicks == 2) {
    document.querySelectorAll(".square").forEach(function (square) {
      square.style.display = "none";
    });
    document.getElementById("character-info").style.display = "flex";
    document.getElementById("character-name").textContent = michaelName;
    document.getElementById("character-description").textContent =
      "Michael Myers is a silent, masked killer known for his emotionless expression, relentless nature, and terrifying presence. Wearing his iconic white mask, he silently stalks his victims without hesitation. His mysterious past and unstoppable behavior make him one of horror's most iconic villains.";
  }
}

function changeGhostface() {
  stopSounds();
  ghostfaceSound.play();
  ghostclicks++;
  console.log(ghostclicks);

  // click 1
  if (ghostclicks == 1) {
    document.getElementById("theater-gif").style.display = "block";
    document.getElementById("theater-gif").src =
      "images/Ghostface Scream GIF by Radio Silence.gif";
    document.getElementById("character-info").style.display = "none";
  }

  // click 2
  if (ghostclicks == 2) {
    document.querySelectorAll(".square").forEach(function (square) {
      square.style.display = "none";
    });
    document.getElementById("character-info").style.display = "flex";
    document.getElementById("character-name").textContent = ghostfaceName;
    document.getElementById("character-description").textContent =
      "Ghostface is the mysterious masked identity used by different killers throughout the Scream movie series. Known for the iconic white mask, black robe, and threatening phone calls, Ghostface uses fear, deception, and surprise to terrorize victims. Behind the mask, the identity is never quite what it seems.";
  }
}

function resetAll() {
  resetSound.currentTime = 0;
  resetSound.play();

  stopSounds();

  artclicks = 0;
  michaelclicks = 0;
  ghostclicks = 0;

  document.getElementById("wojak").src = "images/artclear.png";
  document.getElementById("nojak").src = "images/michaelclear.png";
  document.getElementById("mojak").src = "images/ghostclear.png";

  document.querySelectorAll(".square, .square img").forEach(function (element) {
    element.removeAttribute("style");
  });

  document.getElementById("bottom-row").removeAttribute("style");

  document.getElementById("theater-gif").style.display = "none";
  document.getElementById("theater-gif").removeAttribute("src");

  document.getElementById("character-info").style.display = "none";
  document.getElementById("character-name").textContent = "";
  document.getElementById("character-description").textContent = "";
}
