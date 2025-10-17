# CrickStats 

A dynamic, client-side web application for exploring detailed cricket player statistics, ICC rankings, and daily cricket trivia. This project was built using only vanilla HTML, CSS, and JavaScript, demonstrating modern front-end development techniques without relying on any frameworks.

## About The Project

CrickStats was created as a personal project to build a comprehensive and interactive hub for cricket enthusiasts. All data is handled on the client-side, loaded from static JSON files, making the application fast, lightweight, and easy to deploy. The app features a clean, responsive, dark-mode design for a modern user experience.

## Features

* **Live Player Search:** Dynamically filters a list of players as you type, providing instant search results.
* **Detailed Player Profiles:** A dedicated page for each player, showcasing their personal information and detailed career statistics in a clean, tabbed interface.
* **Interactive ICC Rankings:** A full-featured modal that displays the top 10 rankings for Men and Women across Teams, Batsmen, Bowlers, and All-Rounders in Test, ODI, and T20I formats.
* **Daily Content Modules:**
  * **On This Day:** Automatically displays a significant cricketing event that occurred on the current calendar day.
  * **Fun Fact:** Shows a random, interesting fact about the sport.
  * **Daily Trivia:** Presents a new multiple-choice question each day with interactive feedback.
* **Responsive Dark Mode:** The entire application is styled with a consistent and visually appealing dark theme that adapts to all screen sizes.

## Built With

This project was built from the ground up using fundamental web technologies:

* **HTML5:** For the core structure and content.
* **CSS3:** For all styling, including Flexbox and Grid for responsive layouts.
* **Vanilla JavaScript (ES6+):** For all application logic, including DOM manipulation, event handling, and fetching data.

## Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

You will need a modern code editor and a local server extension to handle the `fetch` API requests correctly. This guide uses VS Code and the "Live Server" extension.

* [Visual Studio Code](https://code.visualstudio.com/)
* [Live Server Extension](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer)

### Installation & Setup

1. **Clone the repository (or download the files):**


git clone https://your-repository-url.git

2. **Open the project folder in VS Code.**
3. **Install the Live Server extension** if you don't have it already.
4. **Right-click on `index.html`** in the VS Code file explorer and select **"Open with Live Server"**, or simply click the **"Go Live"** button at the bottom-right of your editor.

The application will automatically open in your default browser.

## File Structure

* `index.html`: The main homepage of the application.
* `player.html`: The template for individual player profile pages.
* `styles.css`: A single, central stylesheet that controls the design of the entire app.
* `script.js`: Handles all the JavaScript logic for the `index.html` page.
* `player-details.js`: Handles the JavaScript logic for the `player.html` page.
* `players.json`: The main database containing all player information and stats.
* `rankings.json`: Contains the data for the ICC rankings modal.
* `on-this-day.json`: Stores the historical events for the "On This Day" feature.
* `fun-facts.json`: Stores the data for the "Fun Fact" module.
* `trivia-questions.json`: Contains the questions and answers for the "Daily Trivia" game.
