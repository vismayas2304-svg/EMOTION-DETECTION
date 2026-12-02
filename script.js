// ==========================================
// EMOTION DETECTIVE GAME
// ==========================================


// ==========================================
// GAME QUESTIONS
// ==========================================

const levels = [

    // --------------------------------------
    // LEVEL 1
    // --------------------------------------

    {
        name: "Level 1 - Meet the Emotions",

        questions: [

            {
                emoji: "😊",

                question:
                    "How is this character feeling?",

                options:
                    ["Happy", "Sad", "Angry", "Scared"],

                answer:
                    "Happy"
            },

            {
                emoji: "😢",

                question:
                    "How is this character feeling?",

                options:
                    ["Happy", "Sad", "Angry", "Scared"],

                answer:
                    "Sad"
            },

            {
                emoji: "😠",

                question:
                    "How is this character feeling?",

                options:
                    ["Happy", "Sad", "Angry", "Scared"],

                answer:
                    "Angry"
            },

            {
                emoji: "😨",

                question:
                    "How is this character feeling?",

                options:
                    ["Happy", "Sad", "Angry", "Scared"],

                answer:
                    "Scared"
            }

        ]
    },


    // --------------------------------------
    // LEVEL 2
    // --------------------------------------

    {
        name: "Level 2 - Discover More Feelings",

        questions: [

            {
                emoji: "🤩",

                question:
                    "What feeling might this show?",

                options:
                    ["Excited", "Sad", "Angry", "Bored"],

                answer:
                    "Excited"
            },

            {
                emoji: "😮",

                question:
                    "What feeling might this show?",

                options:
                    ["Happy", "Surprised", "Scared", "Angry"],

                answer:
                    "Surprised"
            },

            {
                emoji: "😕",

                question:
                    "What feeling might this show?",

                options:
                    ["Confused", "Happy", "Excited", "Calm"],

                answer:
                    "Confused"
            },

            {
                emoji: "😟",

                question:
                    "What feeling might this show?",

                options:
                    ["Worried", "Happy", "Excited", "Proud"],

                answer:
                    "Worried"
            }

        ]
    },


    // --------------------------------------
    // LEVEL 3
    // --------------------------------------

    {
        name: "Level 3 - Everyday Feelings",

        questions: [

            {
                emoji: "🎁",

                question:
                    "Mia receives a gift she loves. How might she feel?",

                options:
                    ["Happy", "Sad", "Angry", "Worried"],

                answer:
                    "Happy"
            },

            {
                emoji: "🧸",

                question:
                    "Sam cannot find his favourite toy. How might he feel?",

                options:
                    ["Sad", "Excited", "Proud", "Calm"],

                answer:
                    "Sad"
            },

            {
                emoji: "🌧️",

                question:
                    "It starts raining during a picnic. How might someone feel?",

                options:
                    ["Disappointed", "Excited", "Proud", "Happy"],

                answer:
                    "Disappointed"
            },

            {
                emoji: "🎂",

                question:
                    "A child sees a birthday cake. How might they feel?",

                options:
                    ["Excited", "Worried", "Angry", "Sad"],

                answer:
                    "Excited"
            }

        ]
    }

];


// ==========================================
// GAME VARIABLES
// ==========================================

let currentLevel = 0;

let currentQuestion = 0;

let score = 0;

let answered = false;

let voiceEnabled = true;


// ==========================================
// HTML ELEMENTS
// ==========================================

const questionElement =
    document.getElementById("question");

const characterElement =
    document.getElementById("character");

const optionsElement =
    document.getElementById("options");

const feedbackElement =
    document.getElementById("feedback");

const scoreElement =
    document.getElementById("score");

const levelElement =
    document.getElementById("level");

const progressElement =
    document.getElementById("progress");

const progressFill =
    document.getElementById("progress-fill");

const nextButton =
    document.getElementById("next-button");

const speakButton =
    document.getElementById("speak-button");

const muteButton =
    document.getElementById("mute-button");


// ==========================================
// VOICE FUNCTION
// ==========================================

function speakQuestion() {

    // Check if voice is enabled
    if (!voiceEnabled) {
        return;
    }

    // Check browser support
    if (!("speechSynthesis" in window)) {

        alert(
            "Sorry, voice is not supported in this browser."
        );

        return;
    }


    // Stop previous speech
    window.speechSynthesis.cancel();


    // Get current question
    const text =
        questionElement.textContent;


    // Create speech
    const speech =
        new SpeechSynthesisUtterance(text);


    // Voice settings
    speech.lang = "en-US";

    speech.rate = 0.8;

    speech.pitch = 1.0;

    speech.volume = 1.0;


    // Speak
    window.speechSynthesis.speak(speech);
}


// ==========================================
// MUTE / UNMUTE
// ==========================================

function toggleVoice() {

    if (voiceEnabled) {

        // Turn OFF
        voiceEnabled = false;

        window.speechSynthesis.cancel();

        muteButton.textContent =
            "🔊 Voice Off";

    }

    else {

        // Turn ON
        voiceEnabled = true;

        muteButton.textContent =
            "🔇 Mute Voice";

        speakQuestion();
    }
}


// ==========================================
// SHOW QUESTION
// ==========================================

function showQuestion() {

    const level =
        levels[currentLevel];

    const question =
        level.questions[currentQuestion];


    // Level name
    levelElement.textContent =
        level.name;


    // Question number
    progressElement.textContent =
        `Question ${currentQuestion + 1} of ${level.questions.length}`;


    // Question
    questionElement.textContent =
        question.question;


    // Emoji
    characterElement.textContent =
        question.emoji;


    // Feedback
    feedbackElement.textContent =
        "Choose an answer. Take your time!";


    // Score
    scoreElement.textContent =
        "Score: " + score;


    // Progress bar
    const progress =
        ((currentQuestion + 1) /
            level.questions.length) * 100;

    progressFill.style.width =
        progress + "%";


    // Clear old options
    optionsElement.innerHTML = "";


    // Create answer buttons
    question.options.forEach(function (option) {

        const button =
            document.createElement("button");

        button.textContent =
            option;


        // When clicked
        button.addEventListener(
            "click",
            function () {

                checkAnswer(option);

            }
        );


        // Add button to page
        optionsElement.appendChild(button);

    });


    // Reset answer status
    answered = false;


    // Disable next button
    nextButton.disabled = true;

    nextButton.textContent =
        "Next Question →";


    // Automatically speak question
    if (voiceEnabled) {

        setTimeout(function () {

            speakQuestion();

        }, 500);

    }
}


// ==========================================
// CHECK ANSWER
// ==========================================

function checkAnswer(selectedAnswer) {

    // Prevent multiple answers
    if (answered) {
        return;
    }


    const question =
        levels[currentLevel]
            .questions[currentQuestion];


    // Get all answer buttons
    const buttons =
        optionsElement.querySelectorAll("button");


    // Correct answer
    if (selectedAnswer === question.answer) {

        score++;

        feedbackElement.textContent =
            "Wonderful! You got it! 🎉";

    }

    // Wrong answer
    else {

        feedbackElement.textContent =
            "Good try! The answer is " +
            question.answer +
            ". Let's learn together! 💙";

    }


    // Mark question as answered
    answered = true;


    // Disable all options
    buttons.forEach(function (button) {

        button.disabled = true;

    });


    // Update score
    scoreElement.textContent =
        "Score: " + score;


    // Enable next button
    nextButton.disabled = false;


    // Last question of level
    if (
        currentQuestion ===
        levels[currentLevel].questions.length - 1
    ) {

        nextButton.textContent =
            "Finish Level →";

    }

}


// ==========================================
// NEXT QUESTION
// ==========================================

function nextQuestion() {

    // Make sure the question was answered
    if (answered === false) {
        return;
    }

    // Move to the next question
    currentQuestion++;

    // If there are more questions in this level
    if (
        currentQuestion <
        levels[currentLevel].questions.length
    ) {

        showQuestion();

        return;
    }

    // Current level is finished
    currentLevel++;

    // Check if all levels are completed
    if (currentLevel >= levels.length) {

        showFinalResult();

        return;
    }

    // Start first question of the next level
    currentQuestion = 0;

    showQuestion();
}

// ==========================================
// FINAL RESULT
// ==========================================

function showFinalResult() {

    // Stop voice
    window.speechSynthesis.cancel();


    const container =
        document.querySelector(".game-container");


    container.innerHTML = `

        <h1>🏆 Amazing Work!</h1>

        <div class="character">
            🌟
        </div>

        <h2>
            You completed all 3 levels!
        </h2>

        <p>
            Your final score is
            ${score} out of 12.
        </p>

        <p style="margin: 20px;">
            Thank you for exploring
            emotions with us!
        </p>

        <button
            onclick="restartGame()"
            id="next-button">

            Play Again

        </button>

    `;
}


// ==========================================
// RESTART GAME
// ==========================================

function restartGame() {

    currentLevel = 0;

    currentQuestion = 0;

    score = 0;

    answered = false;

    voiceEnabled = true;

    location.reload();
}


// ==========================================
// BUTTON EVENTS
// ==========================================

speakButton.addEventListener(
    "click",
    speakQuestion
);


muteButton.addEventListener(
    "click",
    toggleVoice
);


nextButton.addEventListener(
    "click",
    nextQuestion
);


// ==========================================
// START GAME
// ==========================================

showQuestion();