// Main application logic
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    // Start button
    document.getElementById('start-btn').addEventListener('click', startGame);
    
    // Continue button (after feedback)
    document.getElementById('continue-btn').addEventListener('click', continueGame);
    
    // Restart button
    document.getElementById('restart-btn').addEventListener('click', restartGame);
}

function startGame() {
    gameState.reset();
    uiManager.showScreen('game');
    loadNextScenario();
}

function loadNextScenario() {
    if (!gameState.hasMoreScenarios()) {
        endGame();
        return;
    }
    
    const scenario = gameState.getCurrentScenario();
    uiManager.updateStats();
    uiManager.displayScenario(scenario);
}

function continueGame() {
    uiManager.hideFeedback();
    
    // Check for new achievements
    const newAchievements = gameState.checkAchievements();
    if (newAchievements.length > 0) {
        // Could show achievement notification here
        console.log('New achievements:', newAchievements);
    }
    
    gameState.nextScenario();
    loadNextScenario();
}

function endGame() {
    uiManager.showResults();
}

function restartGame() {
    startGame();
}
