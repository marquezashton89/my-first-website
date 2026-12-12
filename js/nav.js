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
// Home-page interaction: cycle through visible facts.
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
// Home-page interaction: style the input as the visitor types.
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
// Home-page interaction: add list items and let visitors remove them.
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
