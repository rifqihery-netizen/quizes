const questions = [
    {question: "What is the capital of Germany ?",
    optionA:"Berlin",
    optionB:"Hamburg",
    optionC:"Geneva",
    optionD:"Nurburg",
    correctOption: "optionA"},
    
  {
    question: "In which year did World War I begin?",
    optionA: "1910",
    optionB: "1914",
    optionC: "1918",
    optionD: "1939",
    correctOption: "optionB"
  },
  {
    question: "Who was the leader of the Soviet Union during most of World War II?",
    optionA: "Vladimir Lenin",
    optionB: "Leon Trotsky",
    optionC: "Joseph Stalin",
    optionD: "Mikhail Gorbachev",
    correctOption: "optionC"
  },
  {
    question: "Which ancient civilization built the pyramids?",
    optionA: "Greeks",
    optionB: "Romans",
    optionC: "Egyptians",
    optionD: "Babylonians",
    correctOption: "optionC"
  },
  {
    question: "The Magna Carta was signed in which year?",
    optionA: "1066",
    optionB: "1215",
    optionC: "1381",
    optionD: "1455",
    correctOption: "optionB"
  },
  {
    question: "Which continent is considered the 'cradle of humankind'?",
    optionA: "Asia",
    optionB: "Europe",
    optionC: "Africa",
    optionD: "South America",
    correctOption: "optionC"
  },
  {
    question: "Who was the first emperor of unified China in 221 BCE?",
    optionA: "Sun Tzu",
    optionB: "Confucius",
    optionC: "Qin Shi Huang",
    optionD: "Genghis Khan",
    correctOption: "optionC"
  },
  {
    question: "Which country was NOT part of the Allied Powers in World War I?",
    optionA: "France",
    optionB: "Russia",
    optionC: "Germany",
    optionD: "United Kingdom",
    correctOption: "optionC"
  },
  {
    question: "The Industrial Revolution began in which country?",
    optionA: "France",
    optionB: "Germany",
    optionC: "United Kingdom",
    optionD: "United States",
    correctOption: "optionC"
  },
  {
    question: "Who is known for discovering the Americas in 1492?",
    optionA: "Vasco da Gama",
    optionB: "Ferdinand Magellan",
    optionC: "Christopher Columbus",
    optionD: "James Cook",
    correctOption: "optionC"
  },
  {
    question: "The French Revolution began in which year?",
    optionA: "1776",
    optionB: "1789",
    optionC: "1799",
    optionD: "1812",
    correctOption: "optionB"
  },
  {
    question: "Which empire ruled over much of the Indian subcontinent until 1858?",
    optionA: "Persian Empire",
    optionB: "Mogul Empire",
    optionC: "Maurya Empire",
    optionD: "British East India Company",
    correctOption: "optionD"
  },
  {
    question: "The Berlin Wall fell in which year?",
    optionA: "1985",
    optionB: "1989",
    optionC: "1991",
    optionD: "1945",
    correctOption: "optionB"
  },
  {
    question: "Who was the first female Prime Minister of the United Kingdom?",
    optionA: "Theresa May",
    optionB: "Margaret Thatcher",
    optionC: "Queen Victoria",
    optionD: "Elizabeth II",
    correctOption: "optionB"
  },
  {
    question: "The ancient city of Babylon was located in present day:",
    optionA: "Egypt",
    optionB: "Iraq",
    optionC: "Iran",
    optionD: "Turkey",
    correctOption: "optionB"}

]

let shuffledQuestions= []
function handleQuestion() {
    while (shuffledQuestions.length <=9) {
    
        const random = questions[Math.floor(Math.random() * questions.length)]
        if(!shuffledQuestions.includes(random)) {
            shuffledQuestions.push(random)
        }
    
    }
}

let questionNumber = 1
let playerScore = 0
let wrongAttempt = 0
let indexNumber = 0

function NextQuestion(index) {

    handleQuestion()
    const currentQuestion = shuffledQuestions[index]
    document.getElementById("question-number").innerHTML = questionNumber
    document.getElementById("player-score").innerHTML = playerScore
    document.getElementById("display-question").innerHTML = currentQuestion.question;
    document.getElementById("option-one-label").innerHTML = currentQuestion.optionA;
    document.getElementById("option-two-label").innerHTML = currentQuestion.optionB;
    document.getElementById("option-three-label").innerHTML = currentQuestion.optionC;
    document.getElementById("option-four-label").innerHTML = currentQuestion.optionD;
    
}

function handleNextQuestion() {

    checkForAnswer()
    unCheckRadioButtons()
    setTimeout(() => {
    if(indexNumber <=9){
        
        NextQuestion(indexNumber)
        
    }
    
    else {
    
        handleEndGame()}
    
    resetOptionBackground()
    },1000)


}

function checkForAnswer() {

    const currentQuestion = shuffledQuestions[indexNumber]
    const currentQuestionAnswer = currentQuestion.correctOption
    const options = document.getElementsByName("option");
    let correctOption = null
    
    options.forEach((option) => {
    
        if(option.value === currentQuestionAnswer) {
        
            correctOption = option.labels[0].id
            
        }
    
    })

if (options[0].checked === false && options[1].checked === false && options[2].checked === false && options[3].checked === false ) {

    document.getElementById("option-modal").style.display = "flex"

} 

options.forEach((option) => {

    if(option.checked === true && option.value === currentQuestionAnswer) {
    
        document.getElementById(correctOption).style.backgroundColor = "green"
        playerScore++
        indexNumber++
        setTimeout(() => {questionNumber++}, 1000) 
    
    }
    
    else if(option.checked === true && option.value !== currentQuestionAnswer) {
        
        const wrongLabelId = option.labels[0].id
        document.getElementById(wrongLabelId).style.backgroundColor = "red"
        document.getElementById(correctOption).style.backgroundColor = "green"
        wrongAttempt++
        indexNumber++
        setTimeout(() => {questionNumber++}, 1000) 
    
    }

})

}

function resetOptionBackground() {

    const options = document.getElementsByName("option");
    options.forEach((option) => {
    
        document.getElementById(option.labels[0].id).style.backgroundColor = ""
    
    })

}

function unCheckRadioButtons() {

    const options = document.getElementsByName("option");
    for(let i = 0;i < options.length; i++) {
    
        options[i].checked = false;
    
    }

}

function handleEndGame() {

    let remark = null
    let remarkColor = null
    if(playerScore <= 3) {
    
        remark = "Bad Grades, Keep On Practicing."
        remarkColor = "red"
    
    }
    
    else if(playerScore >= 4 && playerScore < 7) {
    
        remark = "Still Needs Improving, Keep On Practicing."
        remarkColor = "orange"
    
    }
    
    else {
    
        remark = "You Have Great Grades, Congrats."
        remarkColor = "green"
    
    }
    const playerGrade = (playerScore / 10) * 100
    document.getElementById("remarks").innerHTML = remark
    document.getElementById("remarks").style.color = remarkColor
    document.getElementById("grade-percentage").innerHTML = playerGrade
    document.getElementById("wrong-answers").innerHTML = wrongAttempt
    document.getElementById("right-answers").innerHTML = playerScore
    document.getElementById("score-modal").style.display = "flex"
}

function closeScoreModal() {

    questionNumber = 1
    playerScore = 0
    wrongAttempt = 0
    indexNumber = 0
    shuffledQuestions = []
    NextQuestion(indexNumber)
    document.getElementById("score-modal").style.display = "none"
    
}

function closeOptionModal() {

        document.getElementById("option-modal").style.display = "none"

}




















