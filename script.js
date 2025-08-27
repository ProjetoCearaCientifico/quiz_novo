// Dados do quiz
const quizData = [
    {
        question: "Qual é o maior animal do planeta?",
        options: ["Tubarão-baleia", "Baleia-azul", "Lula-gigante", "Tubarão-branco"],
        correctAnswer: 1,
        fact: "A baleia-azul pode atingir até 30 metros de comprimento e pesar mais de 170 toneladas!"
    },
    {
        question: "Qual destes peixes tem sangue quente?",
        options: ["Atum", "Salmão", "Peixe-palhaço", "Peixe-espada"],
        correctAnswer: 3,
        fact: "O peixe-espada é um dos poucos peixes com capacidade de manter a temperatura corporal acima da água ao seu redor."
    },
    {
        question: "O que define um animal como 'mamífero marinho'?",
        options: ["Viver apenas no mar", "Ter respiração branquial", "Amamentar seus filhotes", "Ser de sangue frio"],
        correctAnswer: 2,
        fact: "Mamíferos marinhos como golfinhos e baleias possuem glândulas mamárias e alimentam seus filhotes com leite."
    },
    {
        question: "Qual é a profundidade média dos oceanos?",
        options: ["1.200 metros", "3.700 metros", "5.800 metros", "8.000 metros"],
        correctAnswer: 1,
        fact: "A profundidade média dos oceanos é de aproximadamente 3.700 metros, com o ponto mais profundo na Fossa das Marianas (cerca de 11.000 metros)."
    },
    {
        question: "Como se chama o fenômeno que leva nutrientes das profundezas para a superfície?",
        options: ["Corrente marítima", "Maré ascendente", "Ressurgência", "Convecção oceânica"],
        correctAnswer: 2,
        fact: "A ressurgência é crucial para a vida marinha, trazendo nutrientes essenciais para a superfície onde há luz para a fotossíntese."
    },
    {
        question: "Qual destes animais NÃO faz parte do plâncton?",
        options: ["Krill", "Água-viva", "Copépodes", "Diatomáceas"],
        correctAnswer: 1,
        fact: "Águas-vivas são consideradas nécton, pois nadam ativamente, diferentemente do plâncton que é arrastado pelas correntes."
    },
    {
        question: "O que são recifes de coral?",
        options: ["Rochas submersas", "Colônias de pequenos animais", "Algas calcárias", "Formações vulcânicas"],
        correctAnswer: 1,
        fact: "Os corais são formados por colônias de pequenos animais chamados pólipos, que secretam um esqueleto de carbonato de cálcio."
    },
    {
        question: "Quantos corações tem um polvo?",
        options: ["1", "2", "3", "4"],
        correctAnswer: 2,
        fact: "Os polvos têm três corações: dois bombeiam sangue para as brânquias e um para o resto do corpo, que para quando nadam."
    },
    {
        question: "Qual a maior barreira de corais do mundo?",
        options: ["Recife de Belize", "Grande Barreira de Coral", "Barreira de Coral de Andros", "Recife Mesoamericano"],
        correctAnswer: 1,
        fact: "A Grande Barreira de Coral na Austrália é o maior sistema de recifes do mundo, visível até do espaço, com cerca de 2.300 km de extensão."
    },
    {
        question: "Por que os tubarões precisam nadar constantemente?",
        options: ["Para comer continuamente", "Para evitar predadores", "Para bombear água pelas brânquias", "Para manter o equilíbrio"],
        correctAnswer: 2,
        fact: "Muitos tubarões têm respiração branquial obrigatória, precisando nadar para fazer a água passar pelas brânquias e obter oxigênio."
    }
];

// Variáveis do quiz
let currentQuestion = 0;
let score = 0;
let timeLeft = 30;
let timer;
let selectedOption = null;

// Elementos do DOM
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const questionElement = document.getElementById('question');
const optionsElement = document.getElementById('options');
const feedbackElement = document.getElementById('feedback');
const questionCounter = document.getElementById('question-counter');
const scoreElement = document.getElementById('score');
const timerElement = document.getElementById('timer');
const finalScoreElement = document.getElementById('final-score');
const resultMessageElement = document.getElementById('result-message');
const resultImageElement = document.getElementById('result-image');
const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');
const shareBtn = document.getElementById('share-btn');

// Event listeners
startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', nextQuestion);
restartBtn.addEventListener('click', restartQuiz);
shareBtn.addEventListener('click', shareResult);

// Iniciar o quiz
function startQuiz() {
    startScreen.classList.add('hidden');
    quizScreen.classList.remove('hidden');
    loadQuestion();
    startTimer();
}

// Carregar pergunta
function loadQuestion() {
    resetState();
    const currentQuizData = quizData[currentQuestion];

    questionCounter.textContent = currentQuestion + 1;
    questionElement.textContent = currentQuizData.question;

    currentQuizData.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.classList.add('option', 'bg-white', 'border-2', 'border-[#0077b6]', 'text-[#0077b6]', 'py-3', 'px-4', 'rounded-lg', 'text-left', 'transition', 'duration-300');
        button.textContent = option;
        button.addEventListener('click', () => selectOption(index));
        optionsElement.appendChild(button);
    });
}

// Selecionar opção
function selectOption(index) {
    clearInterval(timer);
    selectedOption = index;
    const options = document.querySelectorAll('.option');

    options.forEach((option, i) => {
        option.disabled = true;
        if (i === quizData[currentQuestion].correctAnswer) {
            option.classList.add('correct');
        } else if (i === index && i !== quizData[currentQuestion].correctAnswer) {
            option.classList.add('incorrect');
        }
    });

    if (index === quizData[currentQuestion].correctAnswer) {
        score++;
        scoreElement.textContent = score;
        feedbackElement.textContent = `Correto! ${quizData[currentQuestion].fact}`;
    } else {
        feedbackElement.textContent = `Incorreto. A resposta correta é: ${quizData[currentQuestion].options[quizData[currentQuestion].correctAnswer]}. ${quizData[currentQuestion].fact}`;
    }

    feedbackElement.classList.remove('hidden');
    feedbackElement.classList.add(index === quizData[currentQuestion].correctAnswer ? 'bg-green-100' : 'bg-red-100');
    feedbackElement.classList.add(index === quizData[currentQuestion].correctAnswer ? 'text-green-800' : 'text-red-800');
    nextBtn.classList.remove('hidden');
}

// Próxima pergunta
function nextQuestion() {
    currentQuestion++;
    if (currentQuestion < quizData.length) {
        timeLeft = 30;
        timerElement.textContent = `${timeLeft}s`;
        loadQuestion();
        startTimer();
    } else {
        showResult();
    }
}

// Mostrar resultado
function showResult() {
    quizScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');

    finalScoreElement.textContent = score;

    if (score >= 8) {
        resultMessageElement.textContent = "Excelente! Você é um verdadeiro especialista em vida marinha!";
        resultImageElement.alt = "Vista subaquática de um recife de coral saudável com peixes coloridos e águas cristalinas";
    } else if (score >= 5) {
        resultMessageElement.textContent = "Bom trabalho! Você conhece bastante sobre o mundo subaquático.";
        resultImageElement.alt = "Golfinhos nadando em águas azuis claras sob a luz do sol";
    } else {
        resultMessageElement.textContent = "Continue aprendendo! O oceano é cheio de maravilhas para descobrir.";
        resultImageElement.alt = "Peixes juvenis nadando próximos a corais em águas rasas e iluminadas pelo sol";
    }
}

// Reiniciar quiz
function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    scoreElement.textContent = score;
    resultScreen.classList.add('hidden');
    startScreen.classList.remove('hidden');
}

// Compartilhar resultado
function shareResult() {
    if (navigator.share) {
        navigator.share({
            title: 'Quiz Vida Marinha',
            text: `Eu acertei ${score} de ${quizData.length} no Quiz Vida Marinha! Tente você também.`,
            url: window.location.href
        }).catch(err => {
            console.log('Erro ao compartilhar:', err);
        });
    } else {
        // Fallback para copiar para área de transferência
        const text = `Eu acertei ${score} de ${quizData.length} no Quiz Vida Marinha!`;
        navigator.clipboard.writeText(text).then(() => {
            alert('Texto copiado para a área de transferência!');
        });
    }
}

// Timer
function startTimer() {
    timer = setInterval(() => {
        timeLeft--;
        timerElement.textContent = `${timeLeft}s`;

        if (timeLeft <= 0) {
            clearInterval(timer);
            const options = document.querySelectorAll('.option');
            options.forEach(option => {
                option.disabled = true;
            });

            feedbackElement.textContent = `Tempo esgotado! A resposta correta é: ${quizData[currentQuestion].options[quizData[currentQuestion].correctAnswer]}. ${quizData[currentQuestion].fact}`;
            feedbackElement.classList.remove('hidden');
            feedbackElement.classList.add('bg-red-100', 'text-red-800');
            nextBtn.classList.remove('hidden');

            // Mostrar resposta correta
            options[quizData[currentQuestion].correctAnswer].classList.add('correct');
        }
    }, 1000);
}

// Resetar estado para nova pergunta
function resetState() {
    selectedOption = null;
    feedbackElement.classList.add('hidden');
    feedbackElement.classList.remove('bg-green-100', 'bg-red-100', 'text-green-800', 'text-red-800');
    nextBtn.classList.add('hidden');
    optionsElement.innerHTML = '';
}