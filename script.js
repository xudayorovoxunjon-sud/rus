// Вопросы для интерактивной викторины
const quizQuestions = [
    {
        question: "В каком году был открыт Ташкентский политехнический музей?",
        options: ["В 1989 году", "В 2005 году", "В 2015 году", "В 2020 году"],
        correct: 2
    },
    {
        question: "Где расположен Музей железнодорожной техники Узбекистана?",
        options: ["В закрытом павильоне", "Под открытым небом", "В подземном бункере", "На территории аэропорта"],
        correct: 1
    },
    {
        question: "Какой паровоз в народе ласково называли «Овечкой»?",
        options: ["Паровоз серии Ов", "Паровоз серии П36", "Тепловоз ТЭ3", "Электровоз ВЛ60К"],
        correct: 0
    },
    {
        question: "На каком этаже Политехнического музея находится зал интерактивной физики?",
        options: ["На первом этаже", "На втором этаже", "На третьем этаже", "В цокольном этаже"],
        correct: 2
    },
    {
        question: "В честь какого события в 1989 году был создан Музей железнодорожной техники?",
        options: ["50-летие Ташкента", "100-летие Среднеазиатской железной дороги", "Открытие метрополитена", "Запуск поезда Афросиаб"],
        correct: 1
    }
];

// Фильтрация карточек экспонатов из HTML
const filterBtns = document.querySelectorAll(".filter-btn");
const exhibitCards = document.querySelectorAll(".exhibit-card");

filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const filter = btn.dataset.filter;
        exhibitCards.forEach(card => {
            if (filter === "all" || card.dataset.category === filter) {
                card.style.display = "flex";
            } else {
                card.style.display = "none";
            }
        });
    });
});

// Модальное окно экспоната
const modal = document.getElementById("exhibit-modal");
const closeModal = document.querySelector(".close-modal");

exhibitCards.forEach(card => {
    card.addEventListener("click", () => {
        const imgEl = card.querySelector("img");
        const modalImg = document.getElementById("modal-img");
        modalImg.src = imgEl ? imgEl.getAttribute("src") : "";
        modalImg.alt = card.dataset.title || "Экспонат";

        document.getElementById("modal-museum").textContent = card.dataset.museum;
        document.getElementById("modal-title").textContent = card.dataset.title;
        document.getElementById("modal-year").textContent = `Период / Дата: ${card.dataset.year}`;
        document.getElementById("modal-desc").textContent = card.dataset.desc;
        document.getElementById("modal-specs").innerHTML = `<strong>Технические характеристики:</strong><br>${card.dataset.specs}`;
        modal.style.display = "flex";
    });
});

if (closeModal) {
    closeModal.addEventListener("click", () => {
        modal.style.display = "none";
    });
}

window.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
    }
});

// Переключение табов музеев
const tabBtns = document.querySelectorAll(".tab-btn");
const tabContents = document.querySelectorAll(".tab-content");

tabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        tabBtns.forEach(b => b.classList.remove("active"));
        tabContents.forEach(c => c.classList.remove("active"));
        btn.classList.add("active");
        const targetTab = document.getElementById(btn.dataset.tab);
        if (targetTab) {
            targetTab.classList.add("active");
        }
    });
});

// Логика викторины с прогресс-баром
let currentQuestion = 0;
let score = 0;

const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const quizProgress = document.getElementById("quiz-progress");
const progressFill = document.getElementById("progress-fill");
const quizQuestionArea = document.getElementById("quiz-question-area");
const quizResultArea = document.getElementById("quiz-result-area");
const scoreText = document.getElementById("score-text");
const restartQuizBtn = document.getElementById("restart-quiz");

function loadQuestion() {
    if (!questionText || !optionsContainer) return;
    const q = quizQuestions[currentQuestion];
    quizProgress.textContent = `Вопрос ${currentQuestion + 1} из ${quizQuestions.length}`;
    if (progressFill) {
        progressFill.style.width = `${((currentQuestion + 1) / quizQuestions.length) * 100}%`;
    }
    questionText.textContent = q.question;
    optionsContainer.innerHTML = "";

    q.options.forEach((opt, index) => {
        const btn = document.createElement("button");
        btn.className = "option-btn";
        btn.textContent = opt;
        btn.addEventListener("click", () => checkAnswer(index, btn));
        optionsContainer.appendChild(btn);
    });
}

function checkAnswer(selectedIndex, selectedBtn) {
    const q = quizQuestions[currentQuestion];
    const allBtns = optionsContainer.querySelectorAll(".option-btn");
    allBtns.forEach(b => {
        b.disabled = true;
    });

    if (selectedIndex === q.correct) {
        selectedBtn.classList.add("correct");
        score++;
    } else {
        selectedBtn.classList.add("wrong");
        if (allBtns[q.correct]) {
            allBtns[q.correct].classList.add("correct");
        }
    }

    setTimeout(() => {
        currentQuestion++;
        if (currentQuestion < quizQuestions.length) {
            loadQuestion();
        } else {
            showResult();
        }
    }, 950);
}

function showResult() {
    if (!quizQuestionArea || !quizResultArea || !scoreText) return;
    quizQuestionArea.classList.add("hidden");
    quizResultArea.classList.remove("hidden");
    scoreText.textContent = `Вы ответили правильно на ${score} из ${quizQuestions.length} вопросов! Отличный результат!`;
}

if (restartQuizBtn) {
    restartQuizBtn.addEventListener("click", () => {
        currentQuestion = 0;
        score = 0;
        quizResultArea.classList.add("hidden");
        quizQuestionArea.classList.remove("hidden");
        loadQuestion();
    });
}

// Переключение светлой и темной темы
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark-theme");
        if (themeIcon) {
            themeIcon.textContent = document.body.classList.contains("dark-theme") ? "☀️" : "🌙";
        }
    });
}

// Запуск викторины
loadQuestion();
