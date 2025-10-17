document.addEventListener('DOMContentLoaded', () => {
    // --- ELEMENT SELECTORS (Corrected for the new layout) ---
    const statsTypeTabs = document.getElementById("stats-type-tabs");
    const statsFormatTabs = document.getElementById("stats-format-tabs");
    const statsGrid = document.getElementById("statsGrid");
    
    // State Management
    let currentPlayer = null;
    let activeStatType = 'batting';
    let activeFormat = 'odi';

    // Get player name from URL
    const urlParams = new URLSearchParams(window.location.search);
    const playerName = urlParams.get('name');

    // Fetch player data
    fetch('players.json')
        .then(response => response.json())
        .then(players => {
            currentPlayer = players.find(p => p.name === playerName);
            if (currentPlayer) {
                // Populate the page once data is loaded
                document.getElementById('playerName').textContent = currentPlayer.name;
                document.getElementById('playerNationality').textContent = currentPlayer.nationality;
                displayPlayerInfo();
                updateStatsDisplay();
            } else {
                document.getElementById('playerName').textContent = 'Player Not Found';
            }
        })
        .catch(error => {
            console.error('Error fetching player details:', error);
            document.getElementById('playerName').textContent = 'Error loading data';
        });

    // --- EVENT LISTENERS FOR TABS (Corrected) ---

    // Listener for Batting/Bowling tabs
    statsTypeTabs.addEventListener('click', (e) => {
        // Check if a tab was clicked (and not the space between them)
        if (e.target.classList.contains('rankings-tab')) {
            // Update the active class
            statsTypeTabs.querySelector('.active').classList.remove('active');
            e.target.classList.add('active');
            // Update the state and refresh the stats
            activeStatType = e.target.dataset.tab;
            updateStatsDisplay();
        }
    });

    // Listener for ODI/Test/T20I/IPL tabs
    statsFormatTabs.addEventListener('click', (e) => {
        if (e.target.classList.contains('rankings-tab')) {
            statsFormatTabs.querySelector('.active').classList.remove('active');
            e.target.classList.add('active');
            activeFormat = e.target.dataset.format;
            updateStatsDisplay();
        }
    });
    
    // --- DISPLAY FUNCTIONS ---

    function displayPlayerInfo() {
        const dob = new Date(currentPlayer.dob);
        const debutDate = new Date(currentPlayer.debutDate);
        const today = new Date();
        let age = today.getFullYear() - dob.getFullYear();
        const m = today.getMonth() - dob.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) { age--; }
        let debutAge = debutDate.getFullYear() - dob.getFullYear();
        const m2 = debutDate.getMonth() - dob.getMonth();
        if (m2 < 0 || (m2 === 0 && debutDate.getDate() < dob.getDate())) { debutAge--; }
        
        document.getElementById('playerAge').textContent = `${age} years`;
        document.getElementById('playerDebutAge').textContent = `${debutAge} years`;
        document.getElementById('playerHeight').textContent = currentPlayer.height;
        document.getElementById('playerJersey').textContent = `#${currentPlayer.jerseyNumber}`;
        document.getElementById('playerDob').textContent = new Date(currentPlayer.dob).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
        document.getElementById('playerBirthplace').textContent = currentPlayer.birthplace;
        document.getElementById('playerTeams').textContent = currentPlayer.teams.join(', ');
        document.getElementById('playerBattingStyle').textContent = currentPlayer.battingStyle;
        document.getElementById('playerBowlingStyle').textContent = currentPlayer.bowlingStyle;
    }

    function updateStatsDisplay() {
        if (!currentPlayer) return;
        const statsData = currentPlayer.stats[activeStatType]?.[activeFormat];
        statsGrid.innerHTML = '';
        if (!statsData || statsData.matches === 0) {
            statsGrid.innerHTML = '<p style="grid-column: 1 / -1;">No data available for this selection.</p>';
            return;
        }
        const statsMap = (activeStatType === 'batting') ? getBattingStatsMap(statsData) : getBowlingStatsMap(statsData);
        for (const [label, value] of Object.entries(statsMap)) {
            const card = document.createElement('div');
            card.className = 'stat-card';
            card.innerHTML = `<div class="value">${value !== undefined && value !== null ? value : '-'}</div><div class="label">${label}</div>`;
            statsGrid.appendChild(card);
        }
    }

    function getBattingStatsMap(data) {
        return { 'Matches': data.matches, 'Innings': data.innings, 'Runs': data.runs, 'Average': data.average, 'Strike Rate': data.strikeRate, 'Highest Score': data.highestScore, '100s': data.hundreds, '50s': data.fifties, '6s': data.sixes, '4s': data.fours, 'Ducks': data.ducks };
    }
    function getBowlingStatsMap(data) {
        return { 'Matches': data.matches, 'Innings': data.innings, 'Wickets': data.wickets, 'Best Figures': data.bestFigure, 'Economy': data.economy, 'Average': data.average, '5 Wicket Hauls': data.fiveWicketHauls, '3 Wicket Hauls': data.threeWicketHauls, '10 Wicket Hauls': data.tenWicketHauls, 'Maidens': data.maidenOvers, 'Avg Speed (kph)': data.avgBowlingSpeed };
    }
});
