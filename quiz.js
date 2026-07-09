const quizData = [
{
    question: "Which country is famous for Pizza?",
    options: ["India", "Italy", "China", "Japan"],
    answer: 1
},
{
    question: "Which ingredient is used to make Paneer?",
    options: ["Milk", "Rice", "Egg", "Wheat"],
    answer: 0
},
{
    question: "Which dish is a popular South Indian breakfast?",
    options: ["Pizza", "Burger", "Dosa", "Pasta"],
    answer: 2
},
{
    question: "What is the main ingredient in French Fries?",
    options: ["Potato", "Tomato", "Carrot", "Onion"],
    answer: 0
},
{
    question: "Which spice gives Biryani its unique aroma?",
    options: ["Pepper", "Cardamom", "Turmeric", "Chilli"],
    answer: 1
}
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const question = document.getElementById("question");
const option0 = document.getElementById("option0");
const option1 = document.getElementById("option1");
const option2 = document.getElementById("option2");
const option3 = document.getElementById("option3");
const nextBtn = document.getElementById("nextBtn");

loadQuestion();

function loadQuestion() {

    answered = false;

    let q = quizData[currentQuestion];

    question.innerHTML = q.question;

    option0.innerHTML = "A. " + q.options[0];
    option1.innerHTML = "B. " + q.options[1];
    option2.innerHTML = "C. " + q.options[2];
    option3.innerHTML = "D. " + q.options[3];

    let buttons = document.querySelectorAll(".option-btn");

    buttons.forEach(function(btn){
        btn.disabled = false;
        btn.style.background = "#ffe0b2";
        btn.style.color = "black";
    });

    nextBtn.disabled = true;
}

function checkAnswer(selected){

    if(answered) return;

    answered = true;

    let buttons = document.querySelectorAll(".option-btn");

    buttons.forEach(function(btn){
        btn.disabled = true;
    });

    if(selected === quizData[currentQuestion].answer){

        score++;

        buttons[selected].style.background = "green";
        buttons[selected].style.color = "white";

    }else{

        buttons[selected].style.background = "red";
        buttons[selected].style.color = "white";

        buttons[quizData[currentQuestion].answer].style.background = "green";
        buttons[quizData[currentQuestion].answer].style.color = "white";
    }

    nextBtn.disabled = false;
}

function nextQuestion(){

    currentQuestion++;

    if(currentQuestion < quizData.length){

        loadQuestion();

    }else{

        document.getElementById("quiz").style.display = "none";

        document.getElementById("result").style.display = "block";

        document.getElementById("score").innerHTML =
        "🎉 Your Score: " + score + " / " + quizData.length;
    }
}