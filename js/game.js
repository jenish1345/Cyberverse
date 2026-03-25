// Game state management
class GameState {
    constructor() {
        this.score = 0;
        this.level = 1;
        this.health = 100;
        this.currentScenarioIndex = 0;
        this.completedScenarios = [];
        this.achievements = [];
    }

    reset() {
        this.score = 0;
        this.level = 1;
        this.health = 100;
        this.currentScenarioIndex = 0;
        this.completedScenarios = [];
        this.achievements = [];
    }

    addScore(points) {
        this.score += points;
        if (this.score < 0) this.score = 0;
        this.checkLevelUp();
    }

    updateHealth(impact) {
        this.health += impact;
        if (this.health > 100) this.health = 100;
        if (this.health < 0) this.health = 0;
    }

    checkLevelUp() {
        const newLevel = Math.floor(this.score / 300) + 1;
        if (newLevel > this.level) {
            this.level = newLevel;
            return true;
        }
        return false;
    }

    recordChoice(scenarioId, choiceIndex, correct) {
        this.completedScenarios.push({
            scenarioId,
            choiceIndex,
            correct,
            timestamp: Date.now()
        });
    }

    checkAchievements() {
        const newAchievements = [];
        
        // Perfect streak
        const recentChoices = this.completedScenarios.slice(-3);
        if (recentChoices.length === 3 && recentChoices.every(c => c.correct)) {
            if (!this.achievements.includes('perfect-streak')) {
                this.achievements.push('perfect-streak');
                newAchievements.push({
                    name: '🔥 Perfect Streak',
                    description: '3 correct decisions in a row'
                });
            }
        }

        // Phishing detector
        const phishingScenarios = this.completedScenarios.filter(c => 
            SCENARIOS.find(s => s.id === c.scenarioId && s.type === 'Phishing Email')
        );
        if (phishingScenarios.length >= 2 && phishingScenarios.every(c => c.correct)) {
            if (!this.achievements.includes('phishing-detector')) {
                this.achievements.push('phishing-detector');
                newAchievements.push({
                    name: '🎣 Phishing Detector',
                    description: 'Spotted all phishing attempts'
                });
            }
        }

        // High score
        if (this.score >= 500 && !this.achievements.includes('high-scorer')) {
            this.achievements.push('high-scorer');
            newAchievements.push({
                name: '⭐ Cyber Champion',
                description: 'Reached 500 points'
            });
        }

        return newAchievements;
    }

    getCurrentScenario() {
        return SCENARIOS[this.currentScenarioIndex];
    }

    hasMoreScenarios() {
        return this.currentScenarioIndex < SCENARIOS.length;
    }

    nextScenario() {
        this.currentScenarioIndex++;
    }

    getHealthGrade() {
        if (this.health >= 90) return 'A+';
        if (this.health >= 80) return 'A';
        if (this.health >= 70) return 'B';
        if (this.health >= 60) return 'C';
        if (this.health >= 50) return 'D';
        return 'F';
    }
}

const gameState = new GameState();
