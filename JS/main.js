// Select Elements
let countSpan = document.querySelector(".quiz-info .count span");
let quizArea = document.querySelector(".quiz-area");
let answersArea = document.querySelector(".answers-area");
let bulletsSpanContainer = document.querySelector(".bullets .spans");
let bullets = document.querySelector(".bullets");
let submitButton = document.querySelector(".submit-button");
let countDownElement = document.querySelector(".countdown");
let results = document.querySelector(".results");

// Generate function
window.onload = function () {
  getQuestions();
};

// Set Questions
let currentIndex = 0;
let rightAnswers = 0;
let countDownInterval;

function getQuestions() {
  let myRequest = new XMLHttpRequest();

  myRequest.onreadystatechange = function () {
    if (this.readyState === 4 && this.status === 200) {
      let questions = JSON.parse(this.responseText);
      let qCount = questions.length;

      // Create Bullets + Set Questions Count
      createBullets(qCount);

      // Add Questions Data
      addQuestionsData(questions[currentIndex], qCount);

      // Start Count Down
      countDown(60, qCount);

      // Click On Submit
      submitButton.onclick = () => {
        // Get The Right Answer
        let theRightAnswer = questions[currentIndex].right_answer;

        // Increase Index
        currentIndex++;

        //Check The Answer
        checkAnswer(theRightAnswer, qCount);

        // Remove Previous Question
        quizArea.innerHTML = "";
        answersArea.innerHTML = "";

        // Add Questions Data
        addQuestionsData(questions[currentIndex], qCount);

        // Handle Bullets Class
        handleBullets();

        // Start Count Down
        clearInterval(countDownInterval);
        countDown(60, qCount);

        // Show Results
        showResults(qCount);
      };
    }
  };

  myRequest.open(
    "GET",
    "https://raw.githubusercontent.com/El-Bssawy/Create-Quiz-Application/refs/heads/main/JS/questions.json",
    true,
  );
  myRequest.send();
}

function createBullets(num) {
  countSpan.innerHTML = num;

  // Create Spans
  for (let i = 0; i < num; i++) {
    // Create Span
    let theBullet = document.createElement("span");

    // Check If Its First Span
    if (i === 0) {
      theBullet.className = "on";
    }

    // Append Bullets To Main Bullet Container
    bulletsSpanContainer.appendChild(theBullet);
  }
}

function addQuestionsData(obj, count) {
  if (currentIndex < count) {
    // Create H2 Question Title
    let questionTitle = document.createElement("h2");

    // Create Question Text
    let questionText = document.createTextNode(obj.title);

    // Append Text To H2
    questionTitle.appendChild(questionText);

    // Append The H2 To Quiz Area
    quizArea.appendChild(questionTitle);

    // Create The Answers
    for (let i = 1; i <= 4; i++) {
      // Create Main Answer Div
      let mainDiv = document.createElement("div");

      // Add Class To Main Div
      mainDiv.className = "answer";

      // Create Radio Input
      let radioInput = document.createElement("input");

      // Add Type + Name + Id + Data-Attribute
      radioInput.type = "radio";
      radioInput.name = "question";
      radioInput.id = `answer_${i}`;
      radioInput.dataset.answer = obj[`answer_${i}`];

      // Create Label
      let theLabel = document.createElement("label");

      // Add For Attribute
      theLabel.htmlFor = `answer_${i}`;

      // Create Label Text
      let theLabelText = document.createTextNode(obj[`answer_${i}`]);

      // Append The Label Text To Label
      theLabel.appendChild(theLabelText);

      // Append The Radio Input + Label To Main Div
      mainDiv.appendChild(radioInput);
      mainDiv.appendChild(theLabel);

      // Append All Divs To Answers Area
      answersArea.appendChild(mainDiv);
    }
  }
}

function checkAnswer(rAnswer, count) {
  let answers = document.getElementsByName("question");
  let theChoosenAnswer;

  for (let i = 0; i < answers.length; i++) {
    if (answers[i].checked) {
      theChoosenAnswer = answers[i].dataset.answer;
    }
  }

  if (rAnswer === theChoosenAnswer) rightAnswers++;
}

function handleBullets() {
  let bulletsSpans = document.querySelectorAll(".bullets .spans span");
  let arrayOfSpans = Array.from(bulletsSpans);

  arrayOfSpans.forEach((span, index) => {
    if (currentIndex === index) {
      span.className = "on";
    }
  });
}

function showResults(count) {
  let theResults;
  if (currentIndex === count) {
    quizArea.remove();
    answersArea.remove();
    submitButton.remove();
    bullets.remove();

    if (rightAnswers > count / 2 && rightAnswers < count) {
      theResults = `<span class="good">Good</span>, You Answered ${rightAnswers} Out Of ${count} Correctly`;
    } else if (rightAnswers === count) {
      theResults = `<span class="perfect">Perfect</span>, You Answered All Questions Correctly`;
    } else {
      theResults = `<span class="bad">Bad</span>, You Answered ${rightAnswers} Out Of ${count} Correctly`;
    }

    results.innerHTML = theResults;
  }
}

function countDown(duration, count) {
  if (currentIndex < count) {
    let minutes, seconds;
    countDownInterval = setInterval(function () {
      minutes = parseInt(duration / 60);
      seconds = parseInt(duration % 60);

      minutes = minutes < 10 ? `0${minutes}` : minutes;
      seconds = seconds < 10 ? `0${seconds}` : seconds;

      countDownElement.innerHTML = `${minutes}:${seconds}`;

      if (--duration < 0) {
        clearInterval(countDownInterval);
        submitButton.click();
      }
    }, 1000);
  }
}
