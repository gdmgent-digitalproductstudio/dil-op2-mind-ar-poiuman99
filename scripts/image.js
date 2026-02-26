const modelMap = {
    'rock': 'model-rock',
    'paper': 'model-paper',
    'scissors': 'model-scissors'
};

function playGame(playerChoice) {

    const choices = ['rock', 'paper', 'scissors'];
    const computerChoice = choices[Math.floor(Math.random() * choices.length)];

    hideAllModels();
    
    showModel(computerChoice);
    
    const result = getWinner(playerChoice, computerChoice);
    
    displayResult(playerChoice, computerChoice, result);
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

    if (player === computer) {
        return 'draw';
    }
    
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
        'rock': 'Steen',
        'paper': 'Papier',
        'scissors': 'Schaar'
    };
    
    let resultText = `<p>Jij koos: ${choiceEmojis[playerChoice]}</p>`;
    resultText += `<p>Computer koos: ${choiceEmojis[computerChoice]}</p>`;
    
    if (result === 'win') {
        resultText += '<p style="color: #4CAF50; font-size: 20px;">🎉 JE WINT!🎉</p>';
    } else if (result === 'lose') {
        resultText += '<p style="color: #ff6b6b; font-size: 20px;">❌ JE VERLIEST!</p>';
    } else {
        resultText += '<p style="color: #FFD700; font-size: 20px;">🤝 GELIJKSPEL!</p>';
    }
    
    resultDiv.innerHTML = resultText;
}
