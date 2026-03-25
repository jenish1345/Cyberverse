// UI management and interactions
class UIManager {
    constructor() {
        this.screens = {
            welcome: document.getElementById('welcome-screen'),
            game: document.getElementById('game-screen'),
            results: document.getElementById('results-screen')
        };
        this.modal = document.getElementById('feedback-modal');
        this.timerInterval = null;
    }

    showScreen(screenName) {
        Object.values(this.screens).forEach(screen => screen.classList.remove('active'));
        this.screens[screenName].classList.add('active');
    }

    updateStats() {
        document.getElementById('score').textContent = gameState.score;
        document.getElementById('level').textContent = gameState.level;
        document.getElementById('health').textContent = `${gameState.health}%`;
    }

    displayScenario(scenario) {
        document.getElementById('scenario-type').textContent = scenario.type;
        document.getElementById('scenario-number').textContent = 
            `Scenario ${gameState.currentScenarioIndex + 1} of ${SCENARIOS.length}`;
        document.getElementById('scenario-text').textContent = scenario.text;
        
        const visualElement = document.getElementById('scenario-visual');
        if (scenario.visual) {
            visualElement.textContent = scenario.visual;
            visualElement.style.display = 'block';
        } else {
            visualElement.style.display = 'none';
        }

        this.displayChoices(scenario.choices);
        
        if (scenario.hasTimer) {
            this.startTimer(scenario.timerSeconds);
        } else {
            this.hideTimer();
        }
    }

    displayChoices(choices) {
        const container = document.getElementById('choices-container');
        container.innerHTML = '';
        
        choices.forEach((choice, index) => {
            const button = document.createElement('button');
            button.className = 'choice-btn';
            button.textContent = choice.text;
            button.onclick = () => this.handleChoice(index);
            container.appendChild(button);
        });
    }

    handleChoice(choiceIndex) {
        this.stopTimer();
        const scenario = gameState.getCurrentScenario();
        const choice = scenario.choices[choiceIndex];
        
        gameState.recordChoice(scenario.id, choiceIndex, choice.correct);
        gameState.addScore(choice.points);
        gameState.updateHealth(choice.healthImpact);
        
        this.showFeedback(choice);
    }

    showFeedback(choice) {
        const icon = choice.correct ? '✅' : '❌';
        const title = choice.feedback;
        
        document.getElementById('feedback-icon').textContent = icon;
        document.getElementById('feedback-title').textContent = title;
        document.getElementById('feedback-text').textContent = choice.explanation;
        document.getElementById('points-earned').textContent = 
            `${choice.points > 0 ? '+' : ''}${choice.points} points`;
        
        this.modal.classList.remove('hidden');
    }

    hideFeedback() {
        this.modal.classList.add('hidden');
    }

    startTimer(seconds) {
        const container = document.getElementById('timer-container');
        const fill = document.getElementById('timer-fill');
        const text = document.getElementById('timer-text');
        
        container.classList.remove('hidden');
        let remaining = seconds;
        
        const updateTimer = () => {
            const percentage = (remaining / seconds) * 100;
            fill.style.width = `${percentage}%`;
            text.textContent = `Time remaining: ${remaining}s`;
            
            if (remaining <= 0) {
                this.handleTimeout();
            }
            remaining--;
        };
        
        updateTimer();
        this.timerInterval = setInterval(updateTimer, 1000);
    }

    stopTimer() {
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
            this.timerInterval = null;
        }
    }

    hideTimer() {
        document.getElementById('timer-container').classList.add('hidden');
        this.stopTimer();
    }

    handleTimeout() {
        this.stopTimer();
        const scenario = gameState.getCurrentScenario();
        const timeoutChoice = {
            correct: false,
            points: -30,
            healthImpact: -15,
            feedback: "Time's up!",
            explanation: "In cybersecurity, quick decisions matter, but so does careful analysis. Practice recognizing threats faster."
        };
        
        gameState.recordChoice(scenario.id, -1, false);
        gameState.addScore(timeoutChoice.points);
        gameState.updateHealth(timeoutChoice.healthImpact);
        
        this.showFeedback(timeoutChoice);
    }

    showResults() {
        document.getElementById('final-score').textContent = gameState.score;
        document.getElementById('final-health').textContent = gameState.getHealthGrade();
        document.getElementById('final-level').textContent = gameState.level;
        
        const achievementsContainer = document.getElementById('achievements');
        achievementsContainer.innerHTML = '';
        
        if (gameState.achievements.length > 0) {
            gameState.achievements.forEach(achievement => {
                const badge = document.createElement('div');
                badge.className = 'achievement-badge';
                badge.textContent = achievement;
                achievementsContainer.appendChild(badge);
            });
        } else {
            achievementsContainer.innerHTML = '<p>Complete more scenarios to earn achievements!</p>';
        }
        
        this.showScreen('results');
    }
}

const uiManager = new UIManager();
