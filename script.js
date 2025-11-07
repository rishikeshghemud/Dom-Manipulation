document.addEventListener('DOMContentLoaded', () => {
    const incrementBtn = document.querySelector('#increment');
    const decrementBtn = document.querySelector('#decrement');
    const clearBtn = document.querySelector('#clear');
    const countDisplay = document.querySelector('#count');
    const errorDiv = document.querySelector('#error');

    let count = 1;

    const updateDisplay = () => {
        if(count === 0) {
            errorDiv.textContent = 'Error: Cannot go below 0';
        } else {
            errorDiv.textContent = '';
        }
        countDisplay.textContent = count;
        decrementBtn.disabled = count === 0;
        clearBtn.style.visibility = count > 0 ? 'visible' : 'hidden';
    };

    const showError = (message) => {
        errorDiv.textContent = message;
    };

    incrementBtn.addEventListener('click', () => {
        count++;
        updateDisplay();
    });

    decrementBtn.addEventListener('click', () => {
        if (count === 0) {
            showError('Error: Cannot go below 0');
            return;
        }
        count--;
        updateDisplay();
    });

    clearBtn.addEventListener('click', () => {
        count = 0;
        updateDisplay();
    });

    updateDisplay();
});
