const questions = [
    "Q1. かわいくて、ほわほわした雰囲気の子に惹かれる？",
    "Q2. 推しにはたくさんファンサしてほしい？",

    "Q3. 元気いっぱいで、一緒にいると楽しくなる子が好き？",
    "Q4. おっちょこちょいだけど、本番ではかっこよく決める子に惹かれる？",

    "Q5. 落ち着いていて、みんなを優しく見守る子が好き？",
    "Q6. まじめで、安心感や安定感のある子に惹かれる？",

    "Q7. クールで高身長、スタイル抜群な子が好き？",
    "Q8. ちょっと毒舌だけど、誰にでも分け隔てなく接する子が好き？",

    "Q9. 清純で王道、誰もが憧れるイケメンが好き？",
    "Q10. 推しには一途で、安心してガチ恋できる存在でいてほしい？"
];

let currentQuestion = 0;

const scores = {
    pink: 0,
    lemon: 0,
    mint: 0,
    blue: 0,
    white: 0
};

const questionElement = document.getElementById("question");
const answerArea = document.getElementById("answer-area");

questionElement.textContent = questions[currentQuestion];

function answerYes() {

    switch (currentQuestion) {

        case 0:
        case 1:
            scores.pink++;
            break;

        case 2:
        case 3:
            scores.lemon++;
            break;

        case 4:
        case 5:
            scores.mint++;
            break;

        case 6:
        case 7:
            scores.blue++;
            break;

        case 8:
        case 9:
            scores.white++;
            break;
    }

    nextQuestion();
}

function answerNo() {
    nextQuestion();
}

function nextQuestion() {

    currentQuestion++;

    if (currentQuestion < questions.length) {

        questionElement.textContent =
            questions[currentQuestion];

    } else {

        showQuestion11();
    }
}

function showQuestion11() {

    questionElement.textContent =
        "Q11. 推しに一番求めるものは？";

    answerArea.innerHTML = `

        <button class="answer-btn"
            onclick="finalAnswer('pink')">
            かわいさ・癒し
        </button>

        <button class="answer-btn"
            onclick="finalAnswer('lemon')">
            元気・楽しさ
        </button>

        <button class="answer-btn"
            onclick="finalAnswer('mint')">
            安心・頼もしさ
        </button>

        <button class="answer-btn"
            onclick="finalAnswer('blue')">
            ビジュアル・クールさ
        </button>

        <button class="answer-btn"
            onclick="finalAnswer('white')">
            清純・王道
        </button>

    `;
}

function finalAnswer(member) {

    scores[member]++;

    let winner = "pink";

    for (const key in scores) {

        if (scores[key] > scores[winner]) {
            winner = key;
        }
    }

    const members = {
        pink: "スワンピンク",
        lemon: "スワンレモン",
        mint: "スワンミント",
        blue: "スワンブルー",
        white: "スワンホワイト"
    };

    localStorage.setItem(
        "swanResult",
        members[winner]
    );

    window.location.href = "result.html";
}