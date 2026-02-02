let gameBoard = ['', '', '', '', '', '', '', '', ''];
let currentPlayer = 'W'; // W for White, B for Black
let gameActive = true;
let gameMode = 'pvp'; // pvp, ai-easy, ai-medium, ai-hard
let aiDifficulty = null;
let isAIThinking = false;
let soundEnabled = true;
let player1Name = 'Player 1';
let player2Name = 'Player 2';

const winningConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

const pieces = {
    'W': '♔', // White King
    'B': '♚'  // Black King
};

const board = document.getElementById('board');
const statusEl = document.getElementById('status');
const currentPlayerEl = document.getElementById('current-player');
const modeScreen = document.getElementById('mode-screen');
const gameScreen = document.getElementById('game-screen');
const soundBtn = document.getElementById('sound-btn');
const statsModal = document.getElementById('stats-modal');
const playerNamesModal = document.getElementById('player-names-modal');

// Audio context for sound generation
let audioContext;

// Initialize audio context
function initAudio() {
    if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
}

// Generate and play beep sound
function playBeep(frequency = 800, duration = 100, type = 'sine') {
    if (!soundEnabled) return;
    
    initAudio();
    const now = audioContext.currentTime;
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    
    osc.connect(gain);
    gain.connect(audioContext.destination);
    
    osc.frequency.value = frequency;
    osc.type = type;
    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + duration / 1000);
    
    osc.start(now);
    osc.stop(now + duration / 1000);
}

// Play different sounds for different events
function playMoveSound() {
    playBeep(600, 100);
}

function playWinSound() {
    playBeep(800, 150);
    setTimeout(() => playBeep(1000, 150), 200);
}

function playLoseSound() {
    playBeep(400, 200);
}

function playDrawSound() {
    playBeep(700, 100);
    setTimeout(() => playBeep(600, 100), 150);
}

// Toggle sound
function toggleSound() {
    soundEnabled = !soundEnabled;
    soundBtn.classList.toggle('muted');
    soundBtn.textContent = soundEnabled ? '🔊' : '🔇';
}

// Stats Management
const STATS_KEY = 'chess_ttt_stats';

function getStats() {
    const stored = localStorage.getItem(STATS_KEY);
    return stored ? JSON.parse(stored) : {
        pvp: { wins: 0, draws: 0 },
        'ai-easy': { wins: 0, losses: 0 },
        'ai-medium': { wins: 0, losses: 0 },
        'ai-hard': { wins: 0, losses: 0 }
    };
}

function saveStats(stats) {
    localStorage.setItem(STATS_KEY, JSON.stringify(stats));
    updateStatsDisplay();
}

function updateStats(mode, result) {
    const stats = getStats();
    if (mode === 'pvp') {
        if (result === 'draw') stats.pvp.draws++;
        else stats.pvp.wins++;
    } else {
        if (result === 'win') stats[mode].wins++;
        else if (result === 'loss') stats[mode].losses++;
    }
    saveStats(stats);
}

function updateStatsDisplay() {
    const stats = getStats();
    document.getElementById('stat-pvp-wins').textContent = stats.pvp.wins;
    document.getElementById('stat-pvp-draws').textContent = stats.pvp.draws;
    document.getElementById('stat-easy-wins').textContent = stats['ai-easy'].wins;
    document.getElementById('stat-easy-losses').textContent = stats['ai-easy'].losses;
    document.getElementById('stat-medium-wins').textContent = stats['ai-medium'].wins;
    document.getElementById('stat-medium-losses').textContent = stats['ai-medium'].losses;
    document.getElementById('stat-hard-wins').textContent = stats['ai-hard'].wins;
    document.getElementById('stat-hard-losses').textContent = stats['ai-hard'].losses;
}

function toggleStats() {
    statsModal.classList.toggle('show');
}

function closeStatsOnBackdrop(event) {
    if (event.target === statsModal) {
        toggleStats();
    }
}

function resetStats() {
    if (confirm('Are you sure you want to clear all statistics?')) {
        localStorage.removeItem(STATS_KEY);
        updateStatsDisplay();
    }
}

// Start game with selected mode
function startGame(mode) {
    if (mode === 'pvp') {
        // Show player names modal for PvP
        playerNamesModal.style.display = 'flex';
    } else {
        gameMode = mode;
        modeScreen.style.display = 'none';
        gameScreen.style.display = 'flex';
        resetGame();
    }
}

function startPvPGame() {
    const input1 = document.getElementById('player1-name').value.trim();
    const input2 = document.getElementById('player2-name').value.trim();
    
    player1Name = input1 || 'Player 1';
    player2Name = input2 || 'Player 2';
    
    gameMode = 'pvp';
    playerNamesModal.style.display = 'none';
    modeScreen.style.display = 'none';
    gameScreen.style.display = 'flex';
    resetGame();
}

function cancelPvP() {
    playerNamesModal.style.display = 'none';
    document.getElementById('player1-name').value = '';
    document.getElementById('player2-name').value = '';
}

// Go back to menu
function backToMenu() {
    gameMode = 'pvp';
    player1Name = 'Player 1';
    player2Name = 'Player 2';
    modeScreen.style.display = 'flex';
    gameScreen.style.display = 'none';
    resetGame();
}

// Initialize cells
board.addEventListener('click', (e) => {
    const cell = e.target;
    if (!cell.classList.contains('cell')) return;
    if (isAIThinking) return;

    const index = cell.dataset.index;

    // Check if cell is already taken or game is not active
    if (gameBoard[index] !== '' || !gameActive) return;

    // In AI mode, only allow White to move
    if (gameMode !== 'pvp' && currentPlayer !== 'W') return;

    makeMove(index, currentPlayer);

    if (!gameActive) return;

    // Switch player
    currentPlayer = currentPlayer === 'W' ? 'B' : 'W';
    updateDisplay();

    // AI move in single-player mode
    if (gameMode !== 'pvp' && currentPlayer === 'B' && gameActive) {
        setTimeout(makeAIMove, 500);
    }
});

function makeMove(index, player) {
    gameBoard[index] = player;
    const cell = document.querySelector(`[data-index="${index}"]`);
    cell.textContent = pieces[player];
    cell.classList.add('taken', player === 'W' ? 'white' : 'black', 'animating');
    
    playMoveSound();

    checkGameStatus();
}

function makeAIMove() {
    isAIThinking = true;
    statusEl.textContent = 'AI is thinking...';

    let move;
    if (gameMode === 'ai-easy') {
        move = getRandomMove();
    } else if (gameMode === 'ai-medium') {
        move = getMediumMove();
    } else if (gameMode === 'ai-hard') {
        move = getBestMove();
    }

    if (move !== null) {
        makeMove(move, 'B');
    }

    isAIThinking = false;

    if (!gameActive) return;

    currentPlayer = 'W';
    updateDisplay();
}

// Easy AI: Random valid move
function getRandomMove() {
    const availableMoves = gameBoard
        .map((cell, index) => (cell === '' ? index : null))
        .filter(val => val !== null);

    return availableMoves.length > 0
        ? availableMoves[Math.floor(Math.random() * availableMoves.length)]
        : null;
}

// Medium AI: Mix of strategic and random moves
function getMediumMove() {
    // Try to win
    const winMove = findWinningMove('B');
    if (winMove !== null) return winMove;

    // Block player from winning
    const blockMove = findWinningMove('W');
    if (blockMove !== null) return blockMove;

    // Try to take center
    if (gameBoard[4] === '') return 4;

    // Try to take corners
    const corners = [0, 2, 6, 8].filter(i => gameBoard[i] === '');
    if (corners.length > 0) return corners[Math.floor(Math.random() * corners.length)];

    // Random move
    return getRandomMove();
}

// Hard AI: Minimax algorithm
function getBestMove() {
    let bestScore = -Infinity;
    let bestMove = null;

    for (let i = 0; i < 9; i++) {
        if (gameBoard[i] === '') {
            gameBoard[i] = 'B';
            const score = minimax(gameBoard, 0, false);
            gameBoard[i] = '';

            if (score > bestScore) {
                bestScore = score;
                bestMove = i;
            }
        }
    }

    return bestMove;
}

function minimax(board, depth, isMaximizing) {
    const result = checkWinner(board);

    if (result === 'B') return 10 - depth;
    if (result === 'W') return depth - 10;
    if (result === 'draw') return 0;

    if (isMaximizing) {
        let bestScore = -Infinity;
        for (let i = 0; i < 9; i++) {
            if (board[i] === '') {
                board[i] = 'B';
                const score = minimax(board, depth + 1, false);
                board[i] = '';
                bestScore = Math.max(score, bestScore);
            }
        }
        return bestScore;
    } else {
        let bestScore = Infinity;
        for (let i = 0; i < 9; i++) {
            if (board[i] === '') {
                board[i] = 'W';
                const score = minimax(board, depth + 1, true);
                board[i] = '';
                bestScore = Math.min(score, bestScore);
            }
        }
        return bestScore;
    }
}

function checkWinner(board) {
    for (let condition of winningConditions) {
        const [a, b, c] = condition;
        if (board[a] === '' || board[b] === '' || board[c] === '') continue;
        if (board[a] === board[b] && board[b] === board[c]) {
            return board[a];
        }
    }

    if (board.every(cell => cell !== '')) {
        return 'draw';
    }

    return null;
}

// Find if a player can win in one move
function findWinningMove(player) {
    for (let i = 0; i < 9; i++) {
        if (gameBoard[i] === '') {
            gameBoard[i] = player;
            for (let condition of winningConditions) {
                const [a, b, c] = condition;
                if (gameBoard[a] === player && gameBoard[b] === player && gameBoard[c] === player) {
                    gameBoard[i] = '';
                    return i;
                }
            }
            gameBoard[i] = '';
        }
    }
    return null;
}

function checkGameStatus() {
    for (let condition of winningConditions) {
        const [a, b, c] = condition;
        if (gameBoard[a] === '' || gameBoard[b] === '' || gameBoard[c] === '') continue;
        if (gameBoard[a] === gameBoard[b] && gameBoard[b] === gameBoard[c]) {
            let winner = currentPlayer === 'W' ? 'White' : 'Black';
            if (gameMode === 'pvp') {
                winner = currentPlayer === 'W' ? player1Name : player2Name;
            }
            
            // Animations and sound
            board.classList.add('celebrate', 'pulse-win');
            playWinSound();
            
            // Update stats
            if (gameMode === 'pvp') {
                updateStats('pvp', 'win');
            } else if (currentPlayer === 'W') {
                updateStats(gameMode, 'win');
            } else {
                updateStats(gameMode, 'loss');
            }
            
            endGame(`${winner} Wins! ${pieces[currentPlayer]}`);
            return;
        }
    }

    if (gameBoard.every(cell => cell !== '')) {
        playDrawSound();
        if (gameMode === 'pvp') {
            updateStats('pvp', 'draw');
        }
        endGame("It's a Draw! ♟");
        return;
    }
}

function endGame(message) {
    gameActive = false;
    statusEl.textContent = message;
    statusEl.classList.add(message.includes('Draw') ? 'draw' : 'winner');
}

function updateDisplay() {
    let displayName = currentPlayer === 'W' ? 'White' : 'Black';
    if (gameMode === 'pvp') {
        displayName = currentPlayer === 'W' ? player1Name : player2Name;
    }
    
    currentPlayerEl.textContent = displayName;
    statusEl.textContent = `${displayName}'s Turn`;
    statusEl.classList.remove('winner', 'draw');
}

function resetGame() {
    gameBoard = ['', '', '', '', '', '', '', '', ''];
    currentPlayer = 'W';
    gameActive = true;
    isAIThinking = false;
    statusEl.textContent = "White's Turn";
    statusEl.classList.remove('winner', 'draw');
    currentPlayerEl.textContent = 'White';

    // Remove animations
    board.classList.remove('celebrate', 'pulse-win');

    // Clear board display
    document.querySelectorAll('.cell').forEach(cell => {
        cell.textContent = '';
        cell.classList.remove('taken', 'white', 'black', 'animating');
    });
}

// Initialize display and stats
updateDisplay();
updateStatsDisplay();
