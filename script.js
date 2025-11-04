

 const questions = [{
    questions: "What does HTML stand for?",
    answers:[
        {text:"Hyper Text Markup Language", correct: true},
         {text:" High Transfer Machine Language", correct: false},
          {text:"Hyper Tool Multi Language", correct: false},
           {text:"Home Text Mark Language", correct: false},
    ]
    },

   {
    questions: "Which company developed the Java programming language?",
    answers: [
        { text: "Sun Microsystems", correct: true },
        { text: "Microsoft", correct: false },
        { text: "Google", correct: false },
        { text: "Apple", correct: false },
    ]
},


    {questions: "Which CSS property is used to change the background color of an element?",
    answers:[
        {text:"bgcolor", correct: false},
         {text:" color", correct: false},
          {text:"background-color", correct: true},
           {text:"background-style", correct: false},
    ]
},

   { questions: "Which keyword is used to declare a variable in JavaScript (ES6)?",
    answers:[
        {text:"Hvar", correct: false},
         {text:" let", correct: true },
          {text:"int", correct: false},
           {text:"define", correct: false},
    ]
},

    { questions: "Which of the following is not a JavaScript data type?",
    answers:[
        {text:"Number", correct: false},
         {text:"Text", correct: false },
          {text:"Character", correct: true},
           {text:"Boolean", correct: false},
    ]
},

];

const questonelmnt =document.getElementById("questions");
const answerbutton =document.getElementById("answer-buttons");
const nextbutton=document.getElementById("next-button");
const timerElement = document.getElementById("timer");

let currentQuestionIndex=0;
let score=0;
let quizFinished=false;
let timer;
let timeLeft=10;


function startquiz(){
    document.getElementById("quiz_main").style.display="none";
    document.getElementById("start-quiz").style.display="block";
    currentQuestionIndex=0;
    score=0;
    quizFinished=false;
    nextbutton.style.display="none";
    showQuestion();
}
function showQuestion() {
    resetTimer();
    let currentQuestion=questions[currentQuestionIndex];
    questonelmnt.innerHTML=currentQuestion.questions;
    answerbutton.innerHTML="";
    
    currentQuestion.answers.forEach(answer => {
        const btn =document.createElement("button");
        btn.innerHTML=answer.text;
        btn.classList.add("btn");

         btn.addEventListener("click", ()=>{
             const allButtons=answerbutton.querySelectorAll("button");
            allButtons.forEach(b =>b.disabled=true);
            clearInterval(timer);
            if(answer.correct){
                btn.style.backgroundColor="green";
                score++;
                }
                else{
                    btn.style.backgroundColor="red";
                }
                nextbutton.style.display="block";
            
         });
         answerbutton.appendChild(btn);
        
    });
}
function resetTimer() {
    clearInterval(timer);
    timeLeft = 10;
    timerElement.innerText = `Time left: ${timeLeft}s`;
     timer = setInterval(() => {
        timeLeft--;
        timerElement.innerText = `Time left: ${timeLeft}s`;

        if (timeLeft <= 0) {
            clearInterval(timer);
             const allButtons = answerbutton.querySelectorAll("button");
            allButtons.forEach(b => b.disabled = true);
            nextbutton.style.display = "block";
        }
    }, 1000);
}

nextbutton.addEventListener("click",()=>{
    if(!quizFinished){
        currentQuestionIndex++;
   
    if(currentQuestionIndex<questions.length){
        showQuestion();
        nextbutton.style.display="none";

    } else{
        showScore();
    }
  } else{
    startquiz();
  }
});

function showScore() {
    clearInterval(timer);
    questonelmnt.innerText = `You scored ${score} out of ${questions.length}! 🎉`;
    answerbutton.innerHTML="";
    nextbutton.innerText = "Play Again";
    nextbutton.style.display = "block";
    timerElement.innerText = "";
    quizFinished=true;
  
   
}









 