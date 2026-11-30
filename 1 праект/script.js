const display = document.getElementById('display');
const plusBtn = document.getElementById('plus-btn');
const minusBtn = document.getElementById('minus-btn');
const resetBtn = document.getElementById('reset-btn');

let count = 0;

function updateDisplay() {
    display.textContent = count;

    // Иваз кардани ранги рақам вобаста ба қимат
    if (count > 0) {
        display.style.color = '#96c93d'; // Сабз
    } else if (count < 0) {
        display.style.color = '#ff4b2b'; // Сурх
    } else {
        display.style.color = '#ffffff'; // Сафед
    }

    // Аниматсияи кӯтоҳ ҳангоми тағйири рақам
    display.classList.add('bump');
    setTimeout(() => {
        display.classList.remove('bump');
    }, 150);
}

plusBtn.addEventListener('click', () => {
    count++;
    updateDisplay();
});

minusBtn.addEventListener('click', () => {
    count--;
    updateDisplay();
});

resetBtn.addEventListener('click', () => {
    count = 0;
    updateDisplay();
});
