// Rock-Paper-Scissors Game Logic

const modelMap = {
    'rock': 'model-rock',
    'paper': 'model-paper',
    'scissors': 'model-scissors'
};

function playGame(playerChoice) {
    // Computer makes random choice
    const choices = ['rock', 'paper', 'scissors'];
    const computerChoice = choices[Math.floor(Math.random() * choices.length)];
    
    // Hide all models
    hideAllModels();
    
    // Show only computer's model
    setTimeout(() => {
        showModel(computerChoice);
    }, 300);
    
    // Determine winner
    const result = getWinner(playerChoice, computerChoice);
    
    // Display result
    displayResult(playerChoice, computerChoice, result);
    
    // Hide models again after 3 seconds
    setTimeout(() => {
        hideAllModels();
    }, 3000);
}

function hideAllModels() {
    Object.values(modelMap).forEach(modelId => {
        const model = document.getElementById(modelId);
        if (model) model.setAttribute('visible', 'false');
    });
}

function showModel(choice) {
    const modelId = modelMap[choice];
    if (modelId) {
        const model = document.getElementById(modelId);
        if (model) model.setAttribute('visible', 'true');
    }
}

function getWinner(player, computer) {
    // Same choice = draw
    if (player === computer) {
        return 'draw';
    }
    
    // Winning conditions
    if (
        (player === 'rock' && computer === 'scissors') ||
        (player === 'scissors' && computer === 'paper') ||
        (player === 'paper' && computer === 'rock')
    ) {
        return 'win';
    }
    
    return 'lose';
}

function displayResult(playerChoice, computerChoice, result) {
    const resultDiv = document.getElementById('result');
    const choiceEmojis = {
        'rock': '🥌 Steen',
        'paper': '📄 Papier',
        'scissors': '✂️ Schaar'
    };
    
    let resultText = `<p>Jij koos: ${choiceEmojis[playerChoice]}</p>`;
    resultText += `<p>Computer koos: ${choiceEmojis[computerChoice]}</p>`;
    
    if (result === 'win') {
        resultText += '<p style="color: #4CAF50; font-size: 20px;">🎉 JE WINT! 🎉</p>';
    } else if (result === 'lose') {
        resultText += '<p style="color: #ff6b6b; font-size: 20px;">❌ JE VERLIEST!</p>';
    } else {
        resultText += '<p style="color: #FFD700; font-size: 20px;">🤝 GELIJKSPEL!</p>';
    }
    
    resultDiv.innerHTML = resultText;
}
