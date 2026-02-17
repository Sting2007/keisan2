let currentAnswer = 0;
let score = 0;
let total = 0;

const questionText = document.getElementById('question-text');
const answerInput = document.getElementById('answer-input');
const checkBtn = document.getElementById('check-btn');
const feedback = document.getElementById('feedback');
const nextBtn = document.getElementById('next-btn');
const scoreDisplay = document.getElementById('score');
const totalDisplay = document.getElementById('total');

// 問題を作成する関数
function generateQuestion() {
    const type = Math.floor(Math.random() * 2); // 2パターンの問題をランダムに
    
    if (type === 0) {
        // パターン1: 0.1が何個分か
        const num = Math.floor(Math.random() * 19) + 1; // 1〜19
        questionText.innerText = `0.1 を ${num}個 あつめた数は？`;
        currentAnswer = num / 10;
    } else {
        // パターン2: 小数を数値で答える
        const whole = Math.floor(Math.random() * 5); // 0〜4
        const tenth = Math.floor(Math.random() * 9) + 1; // 1〜9
        questionText.innerText = `${whole} と 0.${tenth} を あわせた数は？`;
        currentAnswer = whole + (tenth / 10);
    }

    answerInput.value = '';
    feedback.classList.add('hidden');
    nextBtn.classList.add('hidden');
    checkBtn.classList.remove('hidden');
    answerInput.focus();
}

// 判定ボタンのクリックイベント
checkBtn.addEventListener('click', () => {
    const userAnswer = parseFloat(answerInput.value);
    total++;
    
    if (userAnswer === currentAnswer) {
        feedback.innerText = "せいかい！ 〇";
        feedback.className = "correct";
        score++;
    } else {
        feedback.innerText = `おしい！ 答えは ${currentAnswer} です。`;
        feedback.className = "wrong";
    }

    feedback.classList.remove('hidden');
    checkBtn.classList.add('hidden');
    nextBtn.classList.remove('hidden');
    
    scoreDisplay.innerText = score;
    totalDisplay.innerText = total;
});

// 次の問題へボタン
nextBtn.addEventListener('click', generateQuestion);

// Enterキーでも判定できるようにする
answerInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') checkBtn.click();
});

// 最初の一問目を表示
generateQuestion();