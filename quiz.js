class Quiz {
    constructor(questions) {
        this.questions = questions;
        this.questionIndex = 0;
        this.correctAnswerCount = 0;
    }
    getQuestion() {
        return this.questions[this.questionIndex];
    }
}
