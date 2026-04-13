// Interview Questions
const questions = [
    "Tell us about a time when you had to work through a challenging problem with a team member.",
    "Describe a project where you drove results despite facing significant obstacles.",
    "How do you approach learning new technologies in your field?",
    "Give an example of when you went above and beyond to deliver exceptional service.",
    "Tell us about a time you had to follow complex procedures or compliance requirements.",
    "How do you collaborate with colleagues from different departments or backgrounds?"
];

let currentQuestionIndex = 0;
let isRecording = false;
let timerInterval = null;
let timeRemaining = 60;

// DOM Elements
const currentQuestionEl = document.getElementById('currentQuestion');
const questionTextEl = document.getElementById('questionText');
const nextBtn = document.getElementById('nextBtn');
const recordBtn = document.getElementById('recordBtn');
const recordingIndicator = document.getElementById('recordingIndicator');
const timerBar = document.getElementById('timerBar');

// INTERVIEW SECTION - QUESTION MANAGEMENT
function updateQuestion() {
    questionTextEl.textContent = questions[currentQuestionIndex];
    currentQuestionEl.textContent = currentQuestionIndex + 1;
}

nextBtn.addEventListener('click', () => {
    if (currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        updateQuestion();
        resetTimer();
        stopRecording();
    } else {
        alert('Interview complete! All questions answered.');
    }
});

// RECORDING & TIMER
recordBtn.addEventListener('click', () => {
    isRecording = !isRecording;

    if (isRecording) {
        startRecording();
    } else {
        stopRecording();
    }
});

function startRecording() {
    isRecording = true;
    recordBtn.classList.add('recording');
    recordBtn.innerHTML = '<span class="record-icon">●</span> Stop Recording';
    recordingIndicator.classList.add('active');
    timeRemaining = 60;
    startTimer();
}

function stopRecording() {
    isRecording = false;
    recordBtn.classList.remove('recording');
    recordBtn.innerHTML = '<span class="record-icon">●</span> Start Recording';
    recordingIndicator.classList.remove('active');
    clearInterval(timerInterval);
}

function startTimer() {
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        timeRemaining--;
        updateTimerBar();

        if (timeRemaining <= 0) {
            stopRecording();
        }
    }, 1000);
}

function updateTimerBar() {
    const percentage = (timeRemaining / 60) * 100;
    timerBar.style.width = percentage + '%';
}

function resetTimer() {
    timeRemaining = 60;
    timerBar.style.width = '0%';
}

// EVALUATION DASHBOARD - INTERACTIVE SLIDERS
const sliders = {
    overall: document.getElementById('overallSlider'),
    stability: document.getElementById('stabilitySlider'),
    problem: document.getElementById('problemSlider'),
    results: document.getElementById('resultsSlider'),
    service: document.getElementById('serviceSlider'),
    collaboration: document.getElementById('collaborationSlider'),
    compliance: document.getElementById('complianceSlider')
};

const scoreElements = {
    overall: document.getElementById('overallScore'),
    stability: document.getElementById('stabilityScore'),
    problem: document.getElementById('problemScore'),
    results: document.getElementById('resultsScore'),
    service: document.getElementById('serviceScore'),
    collaboration: document.getElementById('collaborationScore'),
    compliance: document.getElementById('complianceScore')
};

const resultElements = {
    overall: document.getElementById('overallResult'),
    stability: document.getElementById('stabilityResult')
};

// Update scores when sliders change
function updateScoreDisplay(key) {
    const value = parseInt(sliders[key].value);
    scoreElements[key].textContent = value;
}

function getResultClass(score) {
    if (score >= 75) return 'high';
    if (score >= 40) return 'medium';
    return 'low';
}

function getResultText(score) {
    if (score >= 75) return 'High';
    if (score >= 40) return 'Medium';
    return 'Low';
}

function updateResultDisplay(key) {
    const value = parseInt(sliders[key].value);
    const resultClass = getResultClass(value);
    const resultText = getResultText(value);

    if (resultElements[key]) {
        resultElements[key].className = `eval-result ${resultClass}`;
        resultElements[key].textContent = resultText;
    }
}

// Add event listeners to all sliders
Object.keys(sliders).forEach(key => {
    sliders[key].addEventListener('input', () => {
        updateScoreDisplay(key);
        updateResultDisplay(key);
        updateOverallPerformance();
    });
});

// Calculate and update overall performance
function updateOverallPerformance() {
    const overallScore = parseInt(sliders.overall.value);
    const stabilityScore = parseInt(sliders.stability.value);
    const problemScore = parseInt(sliders.problem.value);
    const resultsScore = parseInt(sliders.results.value);
    const serviceScore = parseInt(sliders.service.value);
    const collaborationScore = parseInt(sliders.collaboration.value);
    const complianceScore = parseInt(sliders.compliance.value);

    // Calculate average of all scores
    const allScores = [
        overallScore,
        stabilityScore,
        problemScore,
        resultsScore,
        serviceScore,
        collaborationScore,
        complianceScore
    ];

    const averageScore = Math.round(
        allScores.reduce((sum, score) => sum + score, 0) / allScores.length
    );

    // Update badge and text
    const performanceBadge = document.getElementById('performanceBadge');
    const performanceText = document.getElementById('performanceText');
    const avgScoreDisplay = document.getElementById('avgScore');

    const resultClass = getResultClass(averageScore);
    const resultText = getResultText(averageScore);

    performanceBadge.className = `performance-badge performance-${resultClass}`;
    performanceBadge.textContent = resultText;
    avgScoreDisplay.textContent = averageScore;
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    updateQuestion();
    updateOverallPerformance();
});
