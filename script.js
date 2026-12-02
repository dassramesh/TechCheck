
const questions = [
    {
        question: "A user reports a Blue Screen of Death (BSOD). Which Windows tool can help you review system error events?",
        options: ["Task Manager", "Event Viewer", "Disk Cleanup", "File Explorer"],
        answer: "Event Viewer",
        explanation: "Event Viewer records system and application events that can help you investigate errors."
    },
    {
        question: "Which command checks protected Windows system files and attempts to repair corrupted files?",
        options: ["ipconfig /flushdns", "chkdsk /scan", "sfc /scannow", "gpupdate /force"],
        answer: "sfc /scannow",
        explanation: "System File Checker uses sfc /scannow to scan protected system files and repair issues when possible."
    },
    {
        question: "Which keyboard action can open the Windows recovery options from the sign-in or desktop screen?",
        options: ["Shift + Restart", "Alt + Tab", "Windows + L", "Ctrl + Shift + Esc"],
        answer: "Shift + Restart",
        explanation: "Holding Shift while selecting Restart opens the Windows recovery environment options."
    },
    {
        question: "Which Windows tool lets you review and manage startup applications?",
        options: ["Disk Management", "Task Manager", "Device Manager", "Paint"],
        answer: "Task Manager",
        explanation: "Task Manager includes a Startup apps section where you can review startup impact and manage apps."
    },
    {
        question: "What is the default TCP port used by Windows Remote Desktop?",
        options: ["80", "443", "3389", "25"],
        answer: "3389",
        explanation: "Windows Remote Desktop uses TCP port 3389 by default."
    },
    {
        question: "Which command refreshes Group Policy settings on a Windows computer?",
        options: ["netstat -an", "gpupdate /force", "ipconfig /release", "tasklist"],
        answer: "gpupdate /force",
        explanation: "The gpupdate /force command reapplies Group Policy settings."
    },
    {
        question: "A computer displays a 'No boot device' message. Which area should you investigate first?",
        options: ["Display brightness", "Boot device and storage detection", "Keyboard layout", "Printer queue"],
        answer: "Boot device and storage detection",
        explanation: "Check whether the expected drive is detected and whether the system is configured to boot from the correct device."
    },
    {
        question: "Which Windows utility is used to view and edit registry settings?",
        options: ["Resource Monitor", "Registry Editor (regedit)", "Disk Cleanup", "Character Map"],
        answer: "Registry Editor (regedit)",
        explanation: "Registry Editor is the Windows utility for viewing and editing the Windows Registry. Changes should be made carefully."
    }
];

let currentIndex = 0;
let score = 0;
let correctAnswers = 0;
let answered = false;
let quizQuestions = [];

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const feedbackEl = document.getElementById("feedback");
const quizPanel = document.getElementById("quiz-panel");
const resultPanel = document.getElementById("result-panel");

function shuffle(array) {
    const copy = [...array];

    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }

    return copy;
}

function updateProgress() {
    const completed = currentIndex;
    const percent = Math.round((completed / quizQuestions.length) * 100);

    document.getElementById("question-number").textContent =
        Math.min(currentIndex + 1, quizQuestions.length);

    document.getElementById("question-count").textContent =
        `QUESTION ${String(currentIndex + 1).padStart(2, "0")} OF ${String(quizQuestions.length).padStart(2, "0")}`;

    document.getElementById("progress-percent").textContent = `${percent}%`;
    document.getElementById("progress-fill").style.width = `${percent}%`;
    document.getElementById("score-stat").innerHTML = `${score} <small>XP</small>`;
}

function loadQuestion() {
    answered = false;

    const current = quizQuestions[currentIndex];

    questionEl.textContent = current.question;
    optionsEl.innerHTML = "";

    feedbackEl.textContent = "";
    feedbackEl.className = "feedback";

    nextBtn.disabled = true;

    nextBtn.innerHTML = currentIndex === quizQuestions.length - 1
        ? 'View results <span>→</span>'
        : 'Next question <span>→</span>';

    current.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "opt-btn";

        button.innerHTML = `
            <span class="opt-letter">${String.fromCharCode(65 + index)}</span>
            <span></span>
        `;

        button.querySelector("span:last-child").textContent = option;

        button.addEventListener("click", () => {
            chooseAnswer(option, button);
        });

        optionsEl.appendChild(button);
    });

    document.getElementById("footer-hint").textContent =
        "Select one option to continue.";

    updateProgress();
}

function chooseAnswer(selected, selectedButton) {
    if (answered) return;

    answered = true;

    const current = quizQuestions[currentIndex];

    const buttons = [...optionsEl.querySelectorAll(".opt-btn")];

    const isCorrect = selected === current.answer;

    buttons.forEach(button => {
        button.disabled = true;

        const label = button.querySelector("span:last-child").textContent;

        if (label === current.answer) {
            button.classList.add("correct");
        }
    });

    if (isCorrect) {
        score += 100;
        correctAnswers++;

        feedbackEl.textContent =
            `That's right! ${current.explanation}`;

        feedbackEl.classList.add("good");

    } else {
        selectedButton.classList.add("wrong");

        feedbackEl.textContent =
            `Not quite. ${current.explanation}`;

        feedbackEl.classList.add("bad");
    }

    document.getElementById("footer-hint").textContent =
        isCorrect ? "+100 XP earned" : "Review the explanation, then continue.";

    updateProgress();

    nextBtn.disabled = false;
}

function showResults() {
    quizPanel.classList.add("hidden");
    resultPanel.classList.remove("hidden");

    const accuracy = Math.round(
        (correctAnswers / quizQuestions.length) * 100
    );

    document.getElementById("final-score").textContent = `${score} XP`;

    document.getElementById("correct-count").textContent =
        `${correctAnswers} / ${quizQuestions.length}`;

    document.getElementById("accuracy").textContent = `${accuracy}%`;

    document.getElementById("progress-percent").textContent = "100%";

    document.getElementById("progress-fill").style.width = "100%";

    document.getElementById("question-number").textContent =
        quizQuestions.length;

    document.getElementById("score-stat").innerHTML =
        `${score} <small>XP</small>`;
}

nextBtn.addEventListener("click", () => {
    if (!answered) return;

    if (currentIndex === quizQuestions.length - 1) {
        showResults();
        return;
    }

    currentIndex++;

    loadQuestion();
});

function startQuiz() {
    currentIndex = 0;
    score = 0;
    correctAnswers = 0;

    quizQuestions = shuffle(questions).map(item => ({
        ...item,
        options: shuffle(item.options)
    }));

    resultPanel.classList.add("hidden");
    quizPanel.classList.remove("hidden");

    loadQuestion();
}

document.getElementById("restart-btn").addEventListener("click", startQuiz);

function updateClock() {
    document.getElementById("clock").textContent =
        new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
        });
}

updateClock();

setInterval(updateClock, 1000);

startQuiz();
