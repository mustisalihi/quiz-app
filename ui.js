class UI {
    constructor() {
        this.btn_start = document.querySelector(".btn_start");
        this.btn_next = document.querySelector(".next_btn");
        this.btn_replay = document.querySelector(".btn_replay");
        this.btn_quit = document.querySelector(".btn_quit");
        this.quiz_box = document.querySelector(".quiz_box");
        this.option_list = document.querySelector(".option_list");
        this.correctIcon = '<div class="icon"><i class="fas fa-check"></i></div>';
        this.incorrectIcon = '<div class="icon"><i class="fas fa-times"></i></div>';
        this.score_box = document.querySelector(".score_box");
        this.time_text = document.querySelector(".time_text");
        this.time_second = document.querySelector(".time_second");
        this.time_line = document.querySelector(".time_line");
    }
    showScore(totalQuestions, correctAnswers) {
        let tag = `You got ${correctAnswers} out of ${totalQuestions} questions right.`;
        document.querySelector(".score_box .score_text").innerHTML = tag;
    }
    showQuestion(question) {
        let questionHtml = `<span>${question.text}</span>`;
        let optionsHtml = '';
        for (let key in question.options) {
            optionsHtml +=
                `
                <div class="option"> 
                    <span><b>${key}</b>: ${question.options[key]}</span>
                </div>
            `;
        }
        document.querySelector(".question_text").innerHTML = questionHtml;
        this.option_list.innerHTML = optionsHtml;
        const optionElements = this.option_list.querySelectorAll(".option");
        for (let optionElement of optionElements) {
            optionElement.setAttribute("onclick", "optionSelected(this)");
        }
    }
    showQuestionNumber(questionNumber, totalQuestions) {
        let tag = `<span class="badge badge_accent">${questionNumber} / ${totalQuestions}</span>`;
        document.querySelector(".quiz_box .question_index").innerHTML = tag;
    }
}
