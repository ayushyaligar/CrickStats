document.addEventListener('DOMContentLoaded', () => {
    // --- ELEMENT SELECTORS ---
    const playerListElement = document.getElementById("playerList");
    const searchInputElement = document.getElementById("search");
    const otdContentElement = document.getElementById("otd-content");
    const factContentElement = document.getElementById("fact-content");
    const triviaQuestionElement = document.getElementById("trivia-question");
    const triviaOptionsElement = document.getElementById("trivia-options");
    
    // New selectors for rankings modal
    const rankingsModal = document.getElementById("rankings-modal");
    const viewRankingsBtn = document.getElementById("view-rankings-btn");
    const modalCloseBtn = document.getElementById("modal-close-btn");
    const genderTabs = document.getElementById("gender-tabs");
    const typeTabs = document.getElementById("type-tabs");

    // --- STATE MANAGEMENT ---
    let allPlayers = [];
    let rankingsData = null;
    let activeGender = 'men';
    let activeType = 'team';

    // --- DATA FETCHING ---
    Promise.all([
        fetch("players.json").then(res => res.json()),
        fetch("on-this-day.json").then(res => res.json()),
        fetch("fun-facts.json").then(res => res.json()),
        fetch("trivia-questions.json").then(res => res.json()),
        fetch("rankings.json").then(res => res.json()) // Fetch new rankings data
    ])
    .then(([playerData, otdData, funFactsData, triviaData, fetchedRankingsData]) => {
        allPlayers = playerData;
        rankingsData = fetchedRankingsData;
        
        displayOnThisDay(otdData);
        displayDailyItem(funFactsData, factContentElement);
        displayDailyTrivia(triviaData);
        displayRankings(); // Initial display for the modal (hidden)
    })
    .catch(error => console.error("Could not load initial data:", error));

    // --- SEARCH LOGIC ---
    searchInputElement.addEventListener("keyup", () => {
        const query = searchInputElement.value.toLowerCase();
        if (query.length > 0) {
            const filteredPlayers = allPlayers.filter(player => player.name.toLowerCase().includes(query));
            displayPlayers(filteredPlayers);
        } else {
            playerListElement.innerHTML = "";
        }
    });

    function displayPlayers(playersToDisplay) {
        playerListElement.innerHTML = "";
        playersToDisplay.forEach(player => {
            const listItem = document.createElement("li");
            listItem.innerHTML = `<strong>${player.name}</strong> <span class="player-team">(${player.nationality})</span>`;
            listItem.addEventListener('click', () => {
                window.location.href = `player.html?name=${encodeURIComponent(player.name)}`;
            });
            playerListElement.appendChild(listItem);
        });
    }

    // --- DAILY CONTENT LOGIC (FIXED) ---
    function getDayOfYear() {
        const now = new Date();
        const start = new Date(now.getFullYear(), 0, 0);
        const diff = now - start;
        const oneDay = 1000 * 60 * 60 * 24;
        return Math.floor(diff / oneDay);
    }

    function displayOnThisDay(otdData) {
        const today = new Date();
        const month = (today.getMonth() + 1).toString().padStart(2, '0');
        const day = today.getDate().toString().padStart(2, '0');
        const key = `${month}-${day}`;
        const event = otdData[key];
        if (event) {
            otdContentElement.innerHTML = `<strong>${event.year}:</strong> ${event.event}`;
        } else {
            otdContentElement.textContent = "No major event recorded for today.";
        }
    }

    function displayDailyItem(dataArray, element) {
        const dayIndex = getDayOfYear() % dataArray.length;
        element.textContent = dataArray[dayIndex];
    }

    function displayDailyTrivia(triviaData) {
        const dayIndex = getDayOfYear() % triviaData.length;
        const trivia = triviaData[dayIndex];
        
        triviaQuestionElement.textContent = trivia.question;
        triviaOptionsElement.innerHTML = ""; // Clear old options

        trivia.options.forEach((option, index) => {
            const li = document.createElement("li");
            li.textContent = option;
            li.addEventListener('click', () => handleTriviaAnswer(li, index, trivia.answer));
            triviaOptionsElement.appendChild(li);
        });
    }

    function handleTriviaAnswer(selectedLi, selectedIndex, correctIndex) {
        const options = triviaOptionsElement.querySelectorAll('li');
        options.forEach(opt => opt.style.pointerEvents = 'none');

        if (selectedIndex === correctIndex) {
            selectedLi.classList.add('correct');
        } else {
            selectedLi.classList.add('incorrect');
            options[correctIndex].classList.add('correct');
        }
    }

    // --- NEW RANKINGS MODAL LOGIC ---
    viewRankingsBtn.addEventListener('click', () => rankingsModal.style.display = 'flex');
    modalCloseBtn.addEventListener('click', () => rankingsModal.style.display = 'none');
    rankingsModal.addEventListener('click', (e) => {
        if (e.target === rankingsModal) {
            rankingsModal.style.display = 'none';
        }
    });

    genderTabs.addEventListener('click', (e) => {
        if (e.target.classList.contains('rankings-tab')) {
            genderTabs.querySelector('.active').classList.remove('active');
            e.target.classList.add('active');
            activeGender = e.target.dataset.gender;
            displayRankings();
        }
    });

    typeTabs.addEventListener('click', (e) => {
        if (e.target.classList.contains('rankings-tab')) {
            typeTabs.querySelector('.active').classList.remove('active');
            e.target.classList.add('active');
            activeType = e.target.dataset.type;
            displayRankings();
        }
    });

    function displayRankings() {
        if (!rankingsData) return;

        const formats = ['test', 'odi', 't20i'];
        formats.forEach(format => {
            const listEl = document.getElementById(`${format}-rankings`);
            listEl.innerHTML = ''; // Clear previous list

            const data = rankingsData[activeGender]?.[activeType]?.[format] || [];

            if (data.length > 0) {
                data.forEach(item => {
                    const li = document.createElement('li');
                    li.innerHTML = `<span class="rank">${item.rank}</span> <span class="name">${item.name}</span> <span class="rating">${item.rating}</span>`;
                    listEl.appendChild(li);
                });
            } else {
                listEl.innerHTML = '<li>No data available</li>';
            }
        });
    }
});
