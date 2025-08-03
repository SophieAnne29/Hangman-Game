let option = {
    movies: [
        { word: "inception", clue: "A sci-fi film about dreams within dreams." },
        { word: "gladiator", clue: "A Roman general becomes a fighter for revenge." },
        { word: "titanic", clue: "A tragic love story set on a doomed ship." },
        { word: "avatar", clue: "Humans invade a lush alien planet called Pandora." },
        { word: "jaws", clue: "A giant shark terrorizes a beach town." }
    ],
    countries: [
        { word: "Brazil", clue: "Famous for football and the Amazon rainforest." },
        { word: "Japan", clue: "An island nation known for sushi and technology." },
        { word: "Egypt", clue: "Home of the pyramids and the Nile River." },
        { word: "Canada", clue: "A large country with maple syrup and cold winters." },
        { word: "Italy", clue: "Known for pasta, pizza, and Roman history." }
    ],
    nature: [
        { word: "volcano", clue: "It erupts with lava and ash." },
        { word: "rainbow", clue: "Appears in the sky after rain." },
        { word: "tsunami", clue: "A massive wave caused by an undersea quake." },
        { word: "avalanche", clue: "A sudden slide of snow down a mountain." },
        { word: "earthquake", clue: "The ground shakes during this natural disaster." }
    ]
};
let optionContainer = document.getElementById('option-container')
let canvas = document.getElementById('hangman')
let inputContainer = document.getElementById('user-input')
let choosenWord = ""
let letterContainer = document.getElementById('letter-container')
let wrongCount = 0
let correctCount = 0

function init(){
    letterContainer.style.display = "none"
    letterContainer.style.flexDirection = ''
    letterContainer.innerHTML = ""
    optionContainer.innerHTML = ""
    inputContainer.innerHTML = ""
    wrongCount = 0
    correctCount = 0
    for(let i =65; i<91;i++){
        let button = document.createElement("button")
        button.classList.add("letters")
        button.innerText = String.fromCharCode(i)
        button.addEventListener("click",()=>{
            let charList = choosenWord.split("")
            let dashes = document.getElementsByClassName("dashes")
            let wrong = true
            charList.forEach((char, index)=>{
                if (char === button.innerText){
                    dashes[index].innerText = char
                    wrong = false
                    correctCount += 1
                    if (correctCount == charList.length){
                        letterContainer.style.flexDirection = 'column'
                        letterContainer.style.alignItems = 'center'
                        letterContainer.innerHTML = `
                        <h2 class="win-message">
                            Congratulations you win!
                        </h2>
                        <br>
                        <a class="play-again" onclick="init()">
                            Play Again
                        </a>`
                    }
                }

            })
            if(wrong){
                wrongCount+= 1
                drawHangman(wrongCount)
                  if (wrongCount == 6){
                        letterContainer.style.flexDirection = 'column'
                        letterContainer.style.alignItems = 'center'
                        letterContainer.innerHTML = `
                        <h2 class="lose-message">
                            You lose, try again.
                        </h2>
                        <br>
                        <a class="play-again" onclick="init()">
                            Play Again
                        </a>`
                    }
            }
            button.disabled = true
            button.style.backgroundColor = "grey"
            button.style.cursor = "not-allowed"
        })
        letterContainer.append(button)
    }
    let button = document.createElement('div')
    for (let category in option){
        button.innerHTML += `<button class="option-btn" onclick = "generateWord('${category}')">${category}</button>` 
    }
    optionContainer.appendChild(button)
    initDraw()
}
function initDraw(){
    let context = canvas.getContext('2d')
    context.beginPath()
    context.strokeStyle = "#000"
    context.lineWidth = 2
    function drawline(fromX, fromY, toX, toY){
        context.moveTo(fromX, fromY)
        context.lineTo(toX, toY)
        context.stroke()
    }
    context.clearRect(0,0,context.canvas.width,context.canvas.height)
    drawline(10,130,130,130)
    drawline(10,10,10,131)
    drawline(10,10,70,10)
    drawline(70,10,70,20)
    
}

function generateWord(catagory){
    letterContainer.style.display = "flex"
    let optionBtn = document.querySelectorAll('.option-btn')
    console.log(optionBtn)
    optionBtn.forEach((btn) =>
    {
        btn.disabled = true
        btn.style.backgroundColor = "grey"
        btn.style.cursor = "not-allowed"
        console.log(btn.innerText, catagory)
        if (btn.innerText.toLowerCase() == catagory){
            btn.style.backgroundColor = "rgb(47, 95, 47)"
        }
    })
    inputContainer.innerHTML = ""
    let words = option[catagory]
    let randomWord = words[Math.floor(Math.random()*words.length)]
    choosenWord = randomWord.word.toUpperCase()
    let clue = randomWord.clue
    let displayWord = choosenWord.replace(/./g,'<span class = "dashes">_</span>')
    inputContainer.innerHTML = clue + "<br>" + displayWord

}

function drawHangman(count){
    let context = canvas.getContext("2d");
    context.beginPath()
    context.strokeStyle = "#000"
    context.lineWidth = 2
    function drawline(fromX, fromY, toX, toY){
        context.moveTo(fromX, fromY)
        context.lineTo(toX, toY)
        context.stroke()
    }
    function head(){
        context.beginPath();
        context.arc(70, 30, 10, 0, Math.PI*2, true);
        context.stroke();
    }
    function body(){
        drawline(70, 40, 70, 80)
    }
     function leftArm(){
        drawline(70, 50, 50, 70)
    }
     function rightArm(){
        drawline(70, 50, 90, 70)
    }
     function leftLeg(){
        drawline(70, 80, 50, 110)
    }
     function rightLeg(){
        drawline(70, 80, 90, 110)
    }
    if(count == 1){
        head()
    }
    else if(count == 2){
        body()
    }
    else if(count == 3){
        leftArm()
    }
    else if(count == 4){
        rightArm()
    }
    else if(count == 5){
        leftLeg()
    }
    else if(count == 6){
        rightLeg()
    }

}


init()
