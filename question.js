class Question {
    constructor(text, options, correctAnswer) {
        this.text = text;
        this.options = options;
        this.correctAnswer = correctAnswer;
    }
    checkAnswer(answer) {
        return answer === this.correctAnswer;
    }
}
let questions = [
    new Question("1- Who directed the film Inception?", { a: "Steven Spielberg", b: "Christopher Nolan", c: "Martin Scorsese" }, "b"),
    new Question("2- Which film was the first non-English-language film to win the Oscar for Best Picture?", { a: "Roma", b: "Amelie", c: "Parasite" }, "c"),
    new Question("3- Which country won the 2022 FIFA World Cup?", { a: "France", b: "Argentina", c: "Brazil" }, "b"),
    new Question("4- Who has won the most Ballon d'Or awards?", { a: "Lionel Messi", b: "Cristiano Ronaldo", c: "Michel Platini" }, "a"),
    new Question("5- Which club has won the most UEFA Champions League titles?", { a: "AC Milan", b: "Bayern Munich", c: "Real Madrid" }, "c"),
    new Question("6- Who has won Roland-Garros 14 times?", { a: "Rafael Nadal", b: "Novak Djokovic", c: "Roger Federer" }, "a"),
    new Question("7- Who won the men's singles title at Wimbledon in 2025?", { a: "Carlos Alcaraz", b: "Jannik Sinner", c: "Novak Djokovic" }, "b"),
    new Question("8- Which planet is known as the Red Planet?", { a: "Mars", b: "Venus", c: "Jupiter" }, "a"),
    new Question("9- Who created the Linux kernel?", { a: "Bill Gates", b: "Dennis Ritchie", c: "Linus Torvalds" }, "c"),
    new Question("10- What does HTML stand for?", { a: "HyperText Markup Language", b: "High Tech Modern Language", c: "Home Tool Markup Language" }, "a")
];
