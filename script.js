const word = document.getElementById("word")
const text = document.getElementById("text")
const scoreEl = document.getElementById("score")
const timeEl = document.getElementById("time")
const endgameEl = document.getElementById("end-game-container")
const wingameEl = document.getElementById("end-game-container-win")

// List of words for game
const words = [

 "Godefroy the Grafted","Godfrey, First Elden Lord","Godrick the Grafted","Godwyn the Golden","Malenia, Blade of Miquella","Margit, the Fell Omen","Melina","Messmer the Impaler","Miquella the Kind","Mohg, Lord of Blood","Morgott, the Omen King","Prince of Death","Promised Consort Radahn","Radagon of the Golden Order (former)","Ranni the Witch","Rykard, Lord of Blasphemy","St. Trina","Starscourge Radahn","Twin Prodigies","Soulless demigod",
]

// Init word
let randomWord

// Init score
let score = 0

// Init time
let time = 10

// Focus on text on start
text.focus()

// Start counting down
const timeInterval = setInterval(updateTime, 1000)

// Generate random word from array
function getRandomWord() {
  return words[Math.floor(Math.random() * words.length)]
}

// Add word to DOM
function addWordToDOM() {
  randomWord = getRandomWord()
  word.innerHTML = randomWord
}

// Update score
function updateScore() {
  score++
  scoreEl.innerHTML = score
}

// Update time
function updateTime() {
  time--
  timeEl.innerHTML = time + "s"

  if (time === 0) {
    clearInterval(timeInterval)
    // end game
    gameOver()
  }
  else if (time === 100) {
    clearInterval(timeInterval)
    YouWon()
  }
}

// Game over, show end screen
function gameOver() {
  endgameEl.innerHTML = `
    <h1>YOU DIED</h1>
    <p>Your final score is ${score}</p>
    <button onclick="location.reload()">Reload</button>
  `

  endgameEl.style.display = "flex"
}

function YouWon() {
  wingameEl.innerHTML = `
    <h1>DEMI GOD SLANE</h1>
    <p>Your final score is ${score}</p>
    <button onclick="location.reload()">WANT MORE</button>
  `

  wingameEl.style.display = "flex"
    }

addWordToDOM()

// Typing
text.addEventListener("input", (e) => {
  const insertedText = e.target.value

  if (insertedText === randomWord) {
    addWordToDOM()
    updateScore()

    // Clear
    e.target.value = ""
    time += 5

    updateTime()
  }
})
