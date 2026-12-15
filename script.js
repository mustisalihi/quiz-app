const quiz = new Quiz(questions);
const ui = new UI();

ui.btn_start.addEventListener("click", function() {
    ui.quiz_box.classList.add("active");
    startTimer(10);
    startTimerLine();
    ui.showQuestion(quiz.getQuestion());
    ui.showQuestionNumber(quiz.questionIndex + 1, quiz.questions.length);
    ui.btn_next.classList.remove("show");
});

ui.btn_next.addEventListener("click", function() {
    if (quiz.questions.length != quiz.questionIndex + 1) {
        quiz.questionIndex += 1;
        clearInterval(counter);
        clearInterval(counterLine);
        startTimer(10);
        startTimerLine();
        ui.showQuestion(quiz.getQuestion());
        ui.showQuestionNumber(quiz.questionIndex + 1, quiz.questions.length);
        ui.btn_next.classList.remove("show");
    } else {
        clearInterval(counter);
        clearInterval(counterLine);
        ui.quiz_box.classList.remove("active");
        ui.score_box.classList.add("active");
        ui.showScore(quiz.questions.length, quiz.correctAnswerCount);
    }
});

ui.btn_quit.addEventListener("click", function() {
    window.location.reload();
});//reload the quiz
ui.btn_replay.addEventListener("click", function() {
    quiz.questionIndex = 0; //reset the quiz
    quiz.correctAnswerCount = 0; //reset the score
    ui.btn_start.click(); //start the quiz
    ui.score_box.classList.remove("active"); //hide the score_box
});//reset stored information and start again

function optionSelected(option) {
    clearInterval(counter);
    clearInterval(counterLine);
    let answer = option.querySelector("span b").textContent;
    let question = quiz.getQuestion();
    if(question.checkAnswer(answer)) {
        quiz.correctAnswerCount += 1;
        option.classList.add("correct");
        option.insertAdjacentHTML("beforeend", ui.correctIcon);
    } else {
        option.classList.add("incorrect");
        option.insertAdjacentHTML("beforeend", ui.incorrectIcon);
    }
    for(let i=0; i < ui.option_list.children.length; i++) {
        ui.option_list.children[i].classList.add("disabled");
    }
    ui.btn_next.classList.add("show");
}
let counter;
function startTimer(time) {
    counter = setInterval(timer, 1000);
    function timer() {
        ui.time_second.textContent = time;
        time--;//Decrement the time
        if(time < 0) {//If the time is up
            clearInterval(counter);//Stop the timer
            ui.time_text.textContent = "Time is up";
            let answer = quiz.getQuestion().correctAnswer;
            for(let option of ui.option_list.children) {
                if(option.querySelector("span b").textContent == answer) {
                    option.classList.add("correct");//Mark the option as correct
                    option.insertAdjacentHTML("beforeend", ui.correctIcon);
                }
                option.classList.add("disabled");
            }
            ui.btn_next.classList.add("show"); //Show the next button
        }
    }
}
let counterLine;
function startTimerLine() {
    let line_width = 0;//Initialize the line width
    counterLine = setInterval(timer, 20);//Start a timer every 20 milliseconds
    function timer() {
        line_width += 1;//Increment the line width
        ui.time_line.style.width = line_width + "px";
        if(line_width > 549) {
            clearInterval(counterLine);//Stop the line timer
        }
    }
}
