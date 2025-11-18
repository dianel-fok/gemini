document.addEventListener('DOMContentLoaded', () => {
    const spinButton = document.getElementById('spin-button');
    const reels = document.querySelectorAll('.reel');
    const resultDisplay = document.getElementById('result');
    const balanceDisplay = document.getElementById('balance');

    const symbols = ['🍒', '🍋', '🍊', '🍇', '🔔', '⭐', '7'];
    let balance = 100;

    spinButton.addEventListener('click', () => {
        if (balance >= 10) {
            balance -= 10;
            updateBalance();
            spin();
        } else {
            resultDisplay.textContent = 'Not enough balance!';
        }
    });

    function spin() {
        const newReels = [];
        for (let i = 0; i < reels.length; i++) {
            const randomSymbol = symbols[Math.floor(Math.random() * symbols.length)];
            reels[i].textContent = randomSymbol;
            newReels.push(randomSymbol);
        }
        checkWin(newReels);
    }

    function checkWin(reels) {
        const winningCombinations = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
            [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
            [0, 4, 8], [2, 4, 6]             // Diagonals
        ];

        let win = false;
        for (const combination of winningCombinations) {
            const [a, b, c] = combination;
            if (reels[a] === reels[b] && reels[b] === reels[c]) {
                win = true;
                break;
            }
        }

        if (win) {
            resultDisplay.textContent = 'You win!';
            balance += 50;
        } else {
            resultDisplay.textContent = 'Try again!';
        }
        updateBalance();
    }

    function updateBalance() {
        balanceDisplay.textContent = `Balance: ${balance}`;
    }
});
