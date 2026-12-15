const menuToggle = document.querySelector(".menu-toggle");
const mainMenu = document.querySelector("#main-menu");
if (menuToggle && mainMenu) {
menuToggle.addEventListener("click", () => {
const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
menuToggle.setAttribute("aria-expanded", String(!isExpanded));
mainMenu.classList.toggle("is-open", !isExpanded);

});
}
const highlightsToggle = document.querySelector("#highlights-toggle");
const highlightsSection = document.querySelector("#highlights");
if (highlightsToggle && highlightsSection) {
highlightsToggle.addEventListener("click", () => {
const isExpanded =
highlightsToggle.getAttribute("aria-expanded") === "true";
highlightsSection.hidden = isExpanded;
highlightsToggle.setAttribute("aria-expanded", String(!isExpanded));
highlightsToggle.textContent = isExpanded
  ? "Show Highlights"
  : "Hide Highlights";

});
}
// Shared dark-and-gold / light pink-and-gold theme.
const modeToggle = document.querySelector("#mode-toggle");
let savedTheme = null;
try {
savedTheme = localStorage.getItem("portfolio-theme");
} catch (error) {
// The page still works if browser storage is unavailable.
}
if (savedTheme === "light") {
document.body.classList.add("light-mode");
}
if (modeToggle) {
const lightModeIsOn = document.body.classList.contains("light-mode");
modeToggle.setAttribute("aria-pressed", String(lightModeIsOn));
modeToggle.textContent = "Change color";
modeToggle.addEventListener("click", () => {
const isLightMode = document.body.classList.toggle("light-mode");
try {
  localStorage.setItem("portfolio-theme", isLightMode ? "light" : "dark");
} catch (error) {
  // The selected theme remains active until this page is reloaded.
}

modeToggle.setAttribute("aria-pressed", String(isLightMode));
modeToggle.textContent = "Change color";

});
}
// Favorite Things interaction on the About page.
const factButton = document.querySelector("#fact-button");
const factText = document.querySelector("#fact-text");
if (factButton && factText) {
const favoriteFacts = [
"I enjoy reading fantasy and mythology.",
"I’m interested in IT and cybersecurity.",
"Singing is one of my favorite hobbies."
];
let currentFactIndex = 0;
factButton.addEventListener("click", () => {
factText.textContent = favoriteFacts[currentFactIndex];
currentFactIndex = (currentFactIndex + 1) % favoriteFacts.length;
});
}
const favoriteInput = document.querySelector("#favorite-input");
const inputHelp = document.querySelector("#input-help");
if (favoriteInput) {
favoriteInput.addEventListener("input", () => {
const hasText = favoriteInput.value.trim().length > 0;
favoriteInput.classList.toggle("has-text", hasText);
if (inputHelp) {
  inputHelp.textContent = hasText ? "Ready to add to your list." : "";
}

});
}
const addFavoriteButton = document.querySelector("#add-favorite");
const favoritesList = document.querySelector("#favorites-list");
if (addFavoriteButton && favoriteInput && favoritesList) {
addFavoriteButton.addEventListener("click", () => {
const favoriteText = favoriteInput.value.trim();
if (!favoriteText) {
  if (inputHelp) {
    inputHelp.textContent = "Type something before adding it.";
  }

  favoriteInput.focus();
  return;
}

const listItem = document.createElement("li");
const itemText = document.createElement("span");
const deleteButton = document.createElement("button");

itemText.textContent = favoriteText;
deleteButton.textContent = "Delete";
deleteButton.type = "button";
deleteButton.setAttribute("aria-label", `Delete ${favoriteText}`);

deleteButton.addEventListener("click", () => {
  listItem.remove();
});

listItem.appendChild(itemText);
listItem.appendChild(deleteButton);
favoritesList.appendChild(listItem);

favoriteInput.value = "";
favoriteInput.classList.remove("has-text");

if (inputHelp) {
  inputHelp.textContent = "Added to your list.";
}

favoriteInput.focus();

});
}
// Custom audio player for the About page.
const favoriteAudio = document.querySelector("#favorite-audio");
const audioPlayButton = document.querySelector("#audio-play-button");
const audioProgress = document.querySelector("#audio-progress");
const audioCurrentTime = document.querySelector("#audio-current-time");
const audioDuration = document.querySelector("#audio-duration");
const audioMessage = document.querySelector("#audio-message");
if (
favoriteAudio &&
audioPlayButton &&
audioProgress &&
audioCurrentTime &&
audioDuration &&
audioMessage
) {
function formatAudioTime(seconds) {
if (!Number.isFinite(seconds)) {
return "0:00";
}
const minutes = Math.floor(seconds / 60);
const remainingSeconds = Math.floor(seconds % 60);

return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;

}
function updateProgress() {
const duration = favoriteAudio.duration;
if (!Number.isFinite(duration) || duration <= 0) {
  audioProgress.value = "0";
  audioProgress.style.setProperty("--audio-progress", "0%");
  audioProgress.setAttribute("aria-valuetext", "0 percent");
  audioCurrentTime.textContent = formatAudioTime(favoriteAudio.currentTime);
  return;
}

const percent = (favoriteAudio.currentTime / duration) * 100;
audioProgress.value = String(percent);
audioProgress.style.setProperty("--audio-progress", `${percent}%`);
audioProgress.setAttribute(
  "aria-valuetext",
  `${Math.round(percent)} percent`
);
audioCurrentTime.textContent = formatAudioTime(favoriteAudio.currentTime);

}
favoriteAudio.addEventListener("loadedmetadata", () => {
audioDuration.textContent = formatAudioTime(favoriteAudio.duration);
audioMessage.textContent = "";
updateProgress();
});
favoriteAudio.addEventListener("timeupdate", updateProgress);
favoriteAudio.addEventListener("play", () => {
audioPlayButton.innerHTML = '<span aria-hidden="true">❚❚</span>';
audioPlayButton.setAttribute("aria-label", "Pause favorite song");
audioPlayButton.setAttribute("aria-pressed", "true");
audioMessage.textContent = "";
});
favoriteAudio.addEventListener("pause", () => {
audioPlayButton.innerHTML = '<span aria-hidden="true">▶</span>';
audioPlayButton.setAttribute("aria-label", "Play favorite song");
audioPlayButton.setAttribute("aria-pressed", "false");
});
favoriteAudio.addEventListener("ended", () => {
audioPlayButton.innerHTML = '<span aria-hidden="true">▶</span>';
audioPlayButton.setAttribute("aria-label", "Play favorite song");
audioPlayButton.setAttribute("aria-pressed", "false");
favoriteAudio.currentTime = 0;
updateProgress();
});
favoriteAudio.addEventListener("error", () => {
audioMessage.textContent =
"The audio file could not be loaded. Check that audio/Selfaware.mp3 exists.";
});
audioPlayButton.addEventListener("click", async () => {
if (favoriteAudio.paused) {
try {
await favoriteAudio.play();
} catch (error) {
audioMessage.textContent =
"The song could not play. Check that the audio file is in the audio folder.";
}
} else {
favoriteAudio.pause();
}
});
audioProgress.addEventListener("input", () => {
if (!Number.isFinite(favoriteAudio.duration) || favoriteAudio.duration <= 0) {
return;
}
favoriteAudio.currentTime =
  (Number(audioProgress.value) / 100) * favoriteAudio.duration;
updateProgress();

});
favoriteAudio.load();
}
// Fifty beginner-friendly coding trivia questions, each with a hint.
const quizQuestionBank = [
{
question: "What does HTML mainly do?",
choices: [
"It structures content on a webpage.",
"It stores photos on a computer.",
"It connects a computer to Wi-Fi."
],
answer: 0,
hint: "Think about the basic building blocks and organization of a webpage."
},
{
question: "Which language is commonly used to style a webpage?",
choices: ["HTML", "CSS", "SQL"],
answer: 1,
hint: "This language controls colors, spacing, fonts, and layout."
},
{
question: "What can JavaScript do on a webpage?",
choices: [
"Add interactive behavior.",
"Replace the computer’s keyboard.",
"Turn every image into a link."
],
answer: 0,
hint: "It can make buttons and other page features respond to visitors."
},
{
question: "Which HTML element creates the largest standard heading?",
choices: ["<h1>", "<h6>", "<head>"],
answer: 0,
hint: "The largest heading uses the number one."
},
{
question: "Which HTML element creates a paragraph?",
choices: ["<p>", "<paragraph>", "<text>"],
answer: 0,
hint: "Its tag is a single letter that stands for paragraph."
},
{
question: "Which HTML element creates a link?",
choices: ["<a>", "<linkto>", "<href>"],
answer: 0,
hint: "The element name is short for anchor."
},
{
question: "Which attribute gives a link its destination?",
choices: ["src", "href", "alt"],
answer: 1,
hint: "The attribute name includes the word reference."
},
{
question: "Which HTML element displays an image?",
choices: ["<img>", "<picture-file>", "<src>"],
answer: 0,
hint: "The element name is an abbreviation for image."
},
{
question: "What is the purpose of an image alt attribute?",
choices: [
"It describes the image for users who cannot see it.",
"It changes the image size.",
"It makes the image load faster."
],
answer: 0,
hint: "It provides a text description of visual content."
},
{
question: "Which HTML element makes an unordered list?",
choices: ["<ul>", "<ol>", "<li>"],
answer: 0,
hint: "The tag starts with the letters for unordered list."
},
{
question: "Which HTML element represents one list item?",
choices: ["<item>", "<li>", "<list>"],
answer: 1,
hint: "Its two letters stand for list item."
},
{
question: "What does the CSS color property usually change?",
choices: [
"The text color.",
"The page address.",
"The HTML element name."
],
answer: 0,
hint: "It changes the color of words."
},
{
question: "Which CSS property changes an element’s background color?",
choices: ["background-color", "font-style", "text-align"],
answer: 0,
hint: "The property name directly mentions the area behind the content."
},
{
question: "What symbol starts a CSS class selector?",
choices: [".", "#", "@"],
answer: 0,
hint: "It is the punctuation mark used in a sentence’s period."
},
{
question: "What symbol starts a CSS ID selector?",
choices: ["#", ".", "&"],
answer: 0,
hint: "It is often called a hash or number sign."
},
{
question: "Which CSS property controls space inside an element’s border?",
choices: ["padding", "margin", "outline"],
answer: 0,
hint: "This space is between the content and its border."
},
{
question: "Which CSS property controls space outside an element’s border?",
choices: ["margin", "padding", "font-size"],
answer: 0,
hint: "This space separates an element from other elements."
},
{
question: "What does border-radius commonly change?",
choices: [
"The roundness of an element’s corners.",
"The element’s text content.",
"The order of page sections."
],
answer: 0,
hint: "It can make square corners look rounded."
},
{
question: "Which CSS rule is commonly used for a flexible one-dimensional layout?",
choices: ["display: flex", "position: audio", "font: grid"],
answer: 0,
hint: "The rule uses a four-letter word that means bendable."
},
{
question: "Which CSS layout system is useful for rows and columns?",
choices: ["CSS Grid", "HTML Audio", "JavaScript Alert"],
answer: 0,
hint: "Its name is also a word for a network of rows and columns."
},
{
question: "What does a media query help a webpage do?",
choices: [
"Adjust styles for different screen sizes or conditions.",
"Play a video automatically.",
"Create a new HTML page."
],
answer: 0,
hint: "It can apply different styles on phones and larger screens."
},
{
question: "Which CSS unit is relative to the root element’s font size?",
choices: ["rem", "px only", "kg"],
answer: 0,
hint: "This unit’s name starts with the letter r."
},
{
question: "What does box-sizing: border-box help include in an element’s set size?",
choices: [
"Its padding and border.",
"Its neighboring elements.",
"The browser’s toolbar."
],
answer: 0,
hint: "It includes the space inside the element’s edge."
},
{
question: "Which JavaScript keyword declares a variable that can be reassigned?",
choices: ["let", "const", "static"],
answer: 0,
hint: "It is a short, three-letter keyword."
},
{
question: "Which JavaScript keyword declares a variable that should not be reassigned?",
choices: ["const", "let", "repeat"],
answer: 0,
hint: "It is short for constant."
},
{
question: "Which data type represents true or false?",
choices: ["Boolean", "Array", "String"],
answer: 0,
hint: "Its name comes from a mathematician associated with logic."
},
{
question: "Which JavaScript method writes a message to the browser console?",
choices: ["console.log()", "page.write()", "screen.print()"],
answer: 0,
hint: "It uses the console object and a method meaning to record."
},
{
question: "Which characters are commonly used to surround a JavaScript string?",
choices: ["Quotation marks", "Curly braces only", "Angle brackets"],
answer: 0,
hint: "They are the punctuation marks used to show quoted words."
},
{
question: "What does an if statement do?",
choices: [
"Runs code when a condition is true.",
"Creates an image file.",
"Styles every heading."
],
answer: 0,
hint: "It lets code make a decision based on a condition."
},
{
question: "Which operator checks whether two values are strictly equal?",
choices: ["===", "=", "!=="],
answer: 0,
hint: "It uses three equal signs."
},
{
question: "What does a function help you do?",
choices: [
"Group reusable instructions.",
"Change the browser’s hardware.",
"Replace all HTML."
],
answer: 0,
hint: "You can call it again to run grouped instructions."
},
{
question: "What does the return keyword do in a function?",
choices: [
"Sends a value back from the function.",
"Refreshes the browser automatically.",
"Adds a CSS class."
],
answer: 0,
hint: "It gives a result back to the code that called the function."
},
{
question: "Which JavaScript structure can repeat instructions?",
choices: ["A loop", "A heading", "A stylesheet"],
answer: 0,
hint: "This structure goes around again while a condition is met."
},
{
question: "What is an array commonly used to store?",
choices: [
"An ordered collection of values.",
"Only one CSS color.",
"A browser tab."
],
answer: 0,
hint: "It can hold multiple items in a particular order."
},
{
question: "Which array property gives the number of items?",
choices: ["length", "countAll", "sizeText"],
answer: 0,
hint: "It tells you how long the collection is."
},
{
question: "What does addEventListener() do?",
choices: [
"Runs a function when a specified event happens.",
"Adds an image to a folder.",
"Changes a variable into CSS."
],
answer: 0,
hint: "It lets code respond when something like a click happens."
},
{
question: "Which event commonly happens when a button is activated?",
choices: ["click", "paint", "resizeText"],
answer: 0,
hint: "It is the same action used to press a button with a mouse."
},
{
question: "What does document.querySelector() return?",
choices: [
"The first element matching a CSS selector.",
"Every image file on the computer.",
"The page’s internet connection."
],
answer: 0,
hint: "It searches the document using a CSS-style pattern."
},
{
question: "What does textContent change or read?",
choices: [
"An element’s text.",
"The user’s screen brightness.",
"The file name of a stylesheet."
],
answer: 0,
hint: "The property name combines text and content."
},
{
question: "What does classList.toggle() commonly do?",
choices: [
"Adds a class if missing or removes it if present.",
"Deletes the HTML document.",
"Changes the page URL."
],
answer: 0,
hint: "It switches a class on or off."
},
{
question: "What does preventDefault() do in an event handler?",
choices: [
"Stops the browser’s usual action for that event.",
"Deletes the event listener.",
"Hides all form fields."
],
answer: 0,
hint: "It prevents the normal default behavior from happening."
},
{
question: "Which HTML element groups related form controls?",
choices: ["<fieldset>", "<footer>", "<figure>"],
answer: 0,
hint: "Its name suggests a set of fields."
},
{
question: "Which element provides a caption for a fieldset?",
choices: ["<legend>", "<labelset>", "<caption>"],
answer: 0,
hint: "It uses the same word as a key to a map or story."
},
{
question: "Why should a form input have a label?",
choices: [
"It identifies the input and helps users understand what to enter.",
"It automatically sends the form.",
"It changes the input into a button."
],
answer: 0,
hint: "It tells the visitor what information belongs in the field."
},
{
question: "What does the required attribute indicate on a form control?",
choices: [
"The user must provide a value before submitting.",
"The field is hidden.",
"The field is read-only."
],
answer: 0,
hint: "The word means the value is needed."
},
{
question: "What is keyboard accessibility?",
choices: [
"Being able to use page controls with a keyboard.",
"Typing faster than the computer.",
"Using only keyboard shortcuts to write HTML."
],
answer: 0,
hint: "It means interactive controls can be used without a mouse."
},
{
question: "What does a visible focus style help show?",
choices: [
"Which interactive element is currently selected by keyboard navigation.",
"Which image is largest.",
"How fast the webpage loads."
],
answer: 0,
hint: "It shows where keyboard navigation is on the page."
},
{
question: "What does aria-live help with?",
choices: [
"Announcing changing content to assistive technologies.",
"Making an image move.",
"Saving form data to a server."
],
answer: 0,
hint: "It helps announce updates that happen without reloading the page."
},
{
question: "What does the viewport meta tag help configure?",
choices: [
"How a page is sized on mobile devices.",
"The website’s CSS color palette.",
"The browser’s download folder."
],
answer: 0,
hint: "It helps the page fit the device’s screen."
},
{
question: "What is GitHub Pages commonly used for?",
choices: [
"Publishing a website from a GitHub repository.",
"Editing photos on a phone.",
"Creating a new programming language."
],
answer: 0,
hint: "It can put a repository’s website online."
},
{
question: "Why organize CSS and JavaScript into folders?",
choices: [
"To keep project files organized and easier to find.",
"To make HTML tags unnecessary.",
"To prevent visitors from using the website."
],
answer: 0,
hint: "Separate folders make project files easier to locate."
}
];
const quizStartButton = document.querySelector("#quiz-start");
const quizGame = document.querySelector("#quiz-game");
const quizProgress = document.querySelector("#quiz-progress");
const quizQuestion = document.querySelector("#quiz-question");
const quizChoices = document.querySelector("#quiz-choices");
const quizFeedback = document.querySelector("#quiz-feedback");
const quizHintButton = document.querySelector("#quiz-hint");
const quizHintText = document.querySelector("#quiz-hint-text");
const quizRetryButton = document.querySelector("#quiz-retry");
const quizNextButton = document.querySelector("#quiz-next");
const quizRestartButton = document.querySelector("#quiz-restart");
if (
quizStartButton &&
quizGame &&
quizProgress &&
quizQuestion &&
quizChoices &&
quizFeedback &&
quizHintButton &&
quizHintText &&
quizRetryButton &&
quizNextButton &&
quizRestartButton
) {
let shuffledQuestions = [];
let currentQuestionIndex = 0;
let correctAnswers = 0;
let answeredCurrentQuestion = false;
function shuffleQuestions(questions) {
const shuffled = [...questions];
for (let index = shuffled.length - 1; index > 0; index -= 1) {
  const randomIndex = Math.floor(Math.random() * (index + 1));
  [shuffled[index], shuffled[randomIndex]] = [
    shuffled[randomIndex],
    shuffled[index]
  ];
}

return shuffled;

}
function showQuestion() {
const question = shuffledQuestions[currentQuestionIndex];
answeredCurrentQuestion = false;
quizProgress.textContent =
  `Question ${currentQuestionIndex + 1} of ${shuffledQuestions.length}`;
quizQuestion.textContent = question.question;
quizChoices.replaceChildren();
quizFeedback.textContent = "";
quizHintText.textContent = "";
quizHintText.hidden = true;
quizHintButton.hidden = false;
quizRetryButton.hidden = true;
quizNextButton.hidden = true;
quizRestartButton.hidden = true;

question.choices.forEach((choice, choiceIndex) => {
  const choiceWrapper = document.createElement("div");
  choiceWrapper.className = "quiz-choice";

  const answerButton = document.createElement("button");
  answerButton.type = "button";
  answerButton.className = "quiz-answer";
  answerButton.textContent = choice;
  answerButton.dataset.answerIndex = String(choiceIndex);

  answerButton.addEventListener("click", () => {
    if (answeredCurrentQuestion) {
      return;
    }

    answeredCurrentQuestion = true;
    const isCorrect = choiceIndex === question.answer;

    if (isCorrect) {
      correctAnswers += 1;
      quizFeedback.textContent = "That’s right!";
      answerButton.classList.add("is-correct");
      quizHintButton.hidden = true;
      quizRetryButton.hidden = true;
    } else {
      quizFeedback.textContent =
        "Not quite. Want to try this question again?";
      answerButton.classList.add("is-incorrect");
      quizHintButton.hidden = false;
      quizRetryButton.hidden = false;
    }

    for (const button of quizChoices.querySelectorAll(".quiz-answer")) {
      button.disabled = true;
    }

    quizNextButton.hidden = false;
    quizNextButton.textContent =
      currentQuestionIndex === shuffledQuestions.length - 1
        ? "Finish Quiz"
        : "Move Forward";

    quizNextButton.focus();
  });

  choiceWrapper.appendChild(answerButton);
  quizChoices.appendChild(choiceWrapper);
});

}
function startNewRound() {
shuffledQuestions = shuffleQuestions(quizQuestionBank);
currentQuestionIndex = 0;
correctAnswers = 0;
quizGame.hidden = false;
quizStartButton.hidden = true;
showQuestion();
quizChoices.querySelector(".quiz-answer")?.focus();
}
quizStartButton.addEventListener("click", startNewRound);
quizRestartButton.addEventListener("click", startNewRound);
quizHintButton.addEventListener("click", () => {
const question = shuffledQuestions[currentQuestionIndex];
if (!question) {
  return;
}

quizHintText.textContent = `Hint: ${question.hint}`;
quizHintText.hidden = false;
quizHintButton.hidden = true;

});
quizRetryButton.addEventListener("click", () => {
showQuestion();
quizChoices.querySelector(".quiz-answer")?.focus();
});
quizNextButton.addEventListener("click", () => {
if (currentQuestionIndex < shuffledQuestions.length - 1) {
currentQuestionIndex += 1;
showQuestion();
quizChoices.querySelector(".quiz-answer")?.focus();
return;
}
quizProgress.textContent = "Quiz complete!";
quizQuestion.textContent =
  `You got ${correctAnswers} out of ${shuffledQuestions.length} correct.`;
quizChoices.replaceChildren();
quizFeedback.textContent =
  "Start a new round to get a new shuffled set of questions.";
quizHintButton.hidden = true;
quizHintText.hidden = true;
quizRetryButton.hidden = true;
quizNextButton.hidden = true;
quizRestartButton.hidden = false;
quizRestartButton.focus();

});
}
