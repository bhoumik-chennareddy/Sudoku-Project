document.addEventListener('DOMContentLoaded', () => {
    const sudokuContainer = document.getElementById('sudoku-container');
    const newGameButton = document.getElementById('new-game');
    const submitButton = document.getElementById('submit');
    const timerDisplay = document.getElementById('timer');
    const modal = document.getElementById('modal');
    const modalMessage = document.getElementById('modal-message');
    const rulesModal = document.getElementById('rules-modal');
    const difficultyModal = document.getElementById('difficulty-modal');
    const startGameButton = document.getElementById('start-game');
    const easyButton = document.getElementById('easy');
    const mediumButton = document.getElementById('medium');

    let timer = 0;
    let interval = null;
    let currentPuzzle = [];
    let currentSolution = [];
    let difficulty = 'easy';

    const easyPuzzles = [
        [
            [5,3,0,0,7,0,0,0,0],
            [6,0,0,1,9,5,0,0,0],
            [0,9,8,0,0,0,0,6,0],
            [8,0,0,0,6,0,0,0,3],
            [4,0,0,8,0,3,0,0,1],
            [7,0,0,0,2,0,0,0,6],
            [0,6,0,0,0,0,2,8,0],
            [0,0,0,4,1,9,0,0,5],
            [0,0,0,0,8,0,0,7,9]
        ],
        [
            [0,0,2,6,0,7,0,1,0],
            [6,8,0,0,7,0,9,0,0],
            [1,9,0,0,0,4,5,0,0],
            [8,2,0,1,0,0,0,4,0],
            [0,0,4,6,0,2,9,0,0],
            [0,5,0,0,0,3,0,2,8],
            [0,0,9,3,0,0,0,7,4],
            [0,4,0,0,5,0,0,3,6],
            [7,0,3,0,1,8,0,0,0]
        ]
    ];

    const mediumPuzzles = [
        [
            [0,0,3,0,0,0,0,0,9],
            [8,0,0,0,4,0,3,0,0],
            [0,2,9,0,0,6,0,0,8],
            [7,0,0,0,8,9,0,0,0],
            [0,5,6,0,9,0,0,0,0],
            [0,0,0,7,0,0,6,0,0],
            [3,0,0,9,0,0,0,8,0],
            [0,0,1,0,0,5,0,9,7],
            [9,0,0,0,0,0,8,0,0]
        ],
        [
            [0,2,0,6,0,8,0,0,0],
            [5,8,0,0,9,7,0,0,0],
            [0,0,0,4,0,0,0,0,0],
            [3,7,0,0,0,0,5,0,0],
            [6,0,0,0,0,0,0,0,4],
            [0,0,8,0,0,0,1,3,0],
            [0,0,0,2,0,0,0,0,0],
            [0,0,9,8,0,0,3,6,0],
            [0,0,0,3,0,6,0,9,0]
        ]
    ];

    const solutions = {
        easy: [
            [
                [5,3,4,6,7,8,9,1,2],
                [6,7,2,1,9,5,3,4,8],
                [1,9,8,3,4,2,5,6,7],
                [8,5,9,7,6,1,4,2,3],
                [4,2,6,8,5,3,7,9,1],
                [7,1,3,9,2,4,8,5,6],
                [9,6,1,5,3,7,2,8,4],
                [2,8,7,4,1,9,6,3,5],
                [3,4,5,2,8,6,1,7,9]
            ],
            [
                [4,3,5,2,6,9,7,8,1],
                [6,8,2,5,7,1,4,9,3],
                [1,9,7,8,3,4,5,6,2],
                [8,2,6,1,9,5,3,4,7],
                [3,7,4,6,8,2,9,1,5],
                [9,5,1,7,4,3,6,2,8],
                [5,1,9,3,2,6,8,7,4],
                [2,4,8,9,5,7,1,3,6],
                [7,6,3,4,1,8,2,5,9]
            ]
        ],
        medium: [
            [
                [1,4,3,2,7,8,5,6,9],
                [8,9,2,5,4,1,3,7,6],
                [4,2,9,3,1,6,7,5,8],
                [7,6,5,1,8,9,2,4,3],
                [2,5,6,4,9,3,1,8,7],
                [9,3,8,7,2,4,6,1,5],
                [3,7,4,9,5,2,1,8,6],
                [6,8,1,6,3,5,4,9,7],
                [9,1,7,6,7,2,8,6,8]
            ],
            [
                [1,2,3,6,7,8,9,4,5],
                [5,8,4,2,3,9,7,6,1],
                [9,6,7,1,4,5,3,2,8],
                [3,7,2,4,6,1,5,8,9],
                [6,9,1,5,8,3,2,7,4],
                [4,5,8,7,9,2,6,1,3],
                [8,3,6,9,2,4,1,5,7],
                [2,1,9,8,5,7,4,3,6],
                [7,4,5,3,1,6,8,9,2]
            ]
        ]
    };

    // Initially show rules modal
    rulesModal.style.display = 'flex';
    difficultyModal.style.display = 'none';

    startGameButton.addEventListener('click', () => {
        rulesModal.style.display = 'none';
        difficultyModal.style.display = 'flex';
    });

    easyButton.addEventListener('click', () => {
        difficulty = 'easy';
        startGame();
    });

    mediumButton.addEventListener('click', () => {
        difficulty = 'medium';
        startGame();
    });

    function startGame() {
        difficultyModal.style.display = 'none';
        loadPuzzle();
        startTimer();
    }

    function startTimer() {
        timer = 0;
        if (interval) clearInterval(interval);
        interval = setInterval(() => {
            timer++;
            const minutes = Math.floor(timer / 60);
            const seconds = timer % 60;
            timerDisplay.textContent = `Time: ${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
        }, 1000);
    }

    function stopTimer() {
        clearInterval(interval);
    }

    function loadPuzzle() {
        sudokuContainer.innerHTML = '';
        const puzzles = difficulty === 'easy' ? easyPuzzles : mediumPuzzles;
        const randomIndex = Math.floor(Math.random() * puzzles.length);
        currentPuzzle = puzzles[randomIndex];
        currentSolution = solutions[difficulty][randomIndex];

        currentPuzzle.forEach((row, rowIndex) => {
            row.forEach((value, colIndex) => {
                const cell = document.createElement('input');
                cell.type = 'text';
                cell.maxLength = 1;
                if (value !== 0) {
                    cell.value = value;
                    cell.disabled = true;
                }
                cell.dataset.row = rowIndex;
                cell.dataset.col = colIndex;
                sudokuContainer.appendChild(cell);

                cell.addEventListener('input', (e) => {
                    const inputValue = e.target.value;
                    if (inputValue && (inputValue < 1 || inputValue > 9 || isNaN(inputValue))) {
                        cell.value = '';
                        cell.classList.add('wrong-number');
                        setTimeout(() => cell.classList.remove('wrong-number'), 500);
                    } else if (inputValue) {
                        highlightSameNumbers(inputValue);
                    }
                });
            });
        });
    }

    function highlightSameNumbers(number) {
        const cells = sudokuContainer.querySelectorAll('input');
        cells.forEach(cell => {
            cell.classList.remove('highlight-same');
            if (cell.value === number) {
                cell.classList.add('highlight-same');
            }
        });
    }

    function checkSolution() {
        const inputs = Array.from(sudokuContainer.querySelectorAll('input'));
        let isCorrect = true;

        inputs.forEach(input => {
            const row = parseInt(input.dataset.row, 10);
            const col = parseInt(input.dataset.col, 10);
            const value = parseInt(input.value, 10);

            if (value !== currentSolution[row][col]) {
                isCorrect = false;
                input.classList.add('incorrect');
                input.classList.remove('correct');
            } else {
                input.classList.add('correct');
                input.classList.remove('incorrect');
            }
        });

        return isCorrect;
    }

    function showModal(message, isCorrect) {
        modalMessage.textContent = message;
        const minutes = Math.floor(timer / 60);
        const seconds = timer % 60;
        const timeMessage = `Time taken: ${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
        
        // Clearprevious content
        while (modal.querySelector('.modal-content').children.length > 0) {
            modal.querySelector('.modal-content').removeChild(
                modal.querySelector('.modal-content').firstChild
            );
        }
        
        const modalContent = modal.querySelector('.modal-content');
        
        // result msgs
        const messageElement = document.createElement('p');
        messageElement.textContent = message;
        modalContent.appendChild(messageElement);
        
        //timeee message
        const timeElement = document.createElement('p');
        timeElement.textContent = timeMessage;
        modalContent.appendChild(timeElement);
        
        // Add solution grid if incorrect or user wants to see solution
        if (!isCorrect) {
            const solutionGrid = document.createElement('div');
            solutionGrid.className = 'solution-grid';
            
            currentSolution.forEach(row => {
                row.forEach(value => {
                    const cell = document.createElement('div');
                    cell.className = 'solution-cell';
                    cell.textContent = value;
                    solutionGrid.appendChild(cell);
                });
            });
            
            modalContent.appendChild(solutionGrid);
        }
        
        // Add buttons
        const buttonContainer = document.createElement('div');
        buttonContainer.className = 'modal-buttons';
        
        const closeButton = document.createElement('button');
        closeButton.textContent = 'Close';
        closeButton.onclick = closeModal;
        buttonContainer.appendChild(closeButton);
        
        modalContent.appendChild(buttonContainer);
        modal.style.display = 'flex';
        
        // Update background based on result
        if (isCorrect) {
            document.body.classList.add('win-state');
        } else {
            document.body.classList.add('lose-state');
        }
    }

    window.closeModal = function() {
        modal.style.display = 'none';
        document.body.classList.remove('win-state', 'lose-state');
    };

    newGameButton.addEventListener('click', () => {
        difficultyModal.style.display = 'flex';
    });

    submitButton.addEventListener('click', () => {
        stopTimer();
        const isCorrect = checkSolution();
        if (isCorrect) {
            showModal('Congratulations! You Win! 🎉', true);
        } else {
            showModal('Sorry, You Lose! Here\'s the correct solution:', false);
        }
    });
});