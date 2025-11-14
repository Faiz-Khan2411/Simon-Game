let level = 0;
let compPattern = [];
let userPattern = [];
let buttonColors = ["yellow", "red", "green", "blue"];
let start = false

const isMobile = /Android|iPhone|iPad|iPod|Windows Phone/i.test(navigator.userAgent);


if(isMobile){
  $("#level-title").text("Touch the screen to start");
} else {
  $("#level-title").text("Press any key to start")
}

function initializeStart() {
  if (!start) {
    $("#level-title").text("Level " + level);
    nextSequence();
    start = true;
  }
}

$(document).keypress(initializeStart);
$(document).on("touchstart", initializeStart);


function playSequence() {
  let i = 0;
  let previousPattern = setInterval(() => {
    let color = compPattern[i];
    $("#" + color).fadeOut(200).fadeIn(200);
    playAudio(color);
    i++;
    if (i >= compPattern.length) {
      clearInterval(previousPattern);
    }
  }, 500);
}


function nextSequence() {
  level++;
  $("#level-title").text("Level " + level);
  userPattern = [];
  let randomNumber = Math.floor(Math.random() * buttonColors.length);
  let randomColor = buttonColors[randomNumber];
  compPattern.push(randomColor);
  playSequence();

}

function playAudio(audioName) {
  let audio = new Audio("sounds/" + audioName + ".mp3");
  audio.play();
}

$(".btn").click(function () {
  let clickedButton = this.id;
  $("#" + clickedButton).fadeOut(200).fadeIn(200);
  userPattern.push(clickedButton);
  playAudio(clickedButton);

  checkAnswer(userPattern.length - 1);
})

function checkAnswer(currentLevel) {
  if (userPattern[currentLevel] === compPattern[currentLevel]) {
    if (userPattern.length === compPattern.length) {
      setTimeout(() => {
        nextSequence();
      }, 1000);
    }
  }
  else {
    playAudio("wrong");
    $("body").addClass("game-over");
    $("#level-title").text("Game Over!");
    setTimeout(() => {
    $("body").removeClass("game-over");
    $("#level-title").text("Press any key to restart");
    startOver();

    }, 1000);
  }
}


function startOver() {
  level = 0;
  compPattern = [];
  userPattern = [];
  start = false;
}