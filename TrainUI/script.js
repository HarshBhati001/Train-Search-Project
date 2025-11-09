const searchBtn = document.getElementById('searchBtn');
const resultsDiv = document.getElementById('results');
const sourceInput = document.getElementById('sourceCode');
const destInput = document.getElementById('destinationCode');

searchBtn.addEventListener('click', searchTrains);

// Allow Enter key to trigger search
sourceInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') searchTrains();
});
destInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') searchTrains();
});

async function searchTrains() {
    const sourceCode = sourceInput.value.trim();
    const destinationCode = destInput.value.trim();

    if (!sourceCode || !destinationCode) {
        resultsDiv.innerHTML = '<div class="error">Please enter both source and destination codes</div>';
        return;
    }

    searchBtn.disabled = true;
    searchBtn.textContent = 'Searching...';
    resultsDiv.innerHTML = '<div class="loading"><div class="spinner"></div>Searching for trains...</div>';

    try {
        const response = await fetch(`http://localhost:8080/search/by-code?sourceCode=${sourceCode}&destinationCode=${destinationCode}`);
        
        if (!response.ok) {
            throw new Error('Failed to fetch trains');
        }

        const trains = await response.json();
        displayResults(trains);
    } catch (error) {
        resultsDiv.innerHTML = `<div class="error">Error: ${error.message}. Please check if the API server is running.</div>`;
    } finally {
        searchBtn.disabled = false;
        searchBtn.textContent = 'Search Trains';
    }
}

function displayResults(trains) {
    if (!trains || trains.length === 0) {
        resultsDiv.innerHTML = '<div class="no-results">No trains found for this route.</div>';
        return;
    }

    const html = trains.map(train => `
        <div class="train-card">
            <div class="train-header">
                <div class="train-name">${train.train.trainName}</div>
                <div class="train-number">${train.train.trainNumber}</div>
            </div>
            
            <div class="route-info">
                <div class="station">
                    <div class="station-name">${train.source.stationName}</div>
                    <div class="station-code">${train.source.stationCode}</div>
                    <div class="time">${train.departureTime}</div>
                </div>
                
                <div class="route-line"></div>
                
                <div class="station">
                    <div class="station-name">${train.destination.stationName}</div>
                    <div class="station-code">${train.destination.stationCode}</div>
                    <div class="time">${train.arrivalTime}</div>
                </div>
            </div>
        </div>
    `).join('');

    resultsDiv.innerHTML = html;
}