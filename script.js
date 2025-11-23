const counter = document.getElementById('counter');
const minusBtn = document.getElementById('minus');
const plusBtn = document.getElementById('plus');
const resetBtn = document.getElementById('reset');


let countValue = 0;

function updateCounter(){
    counter.textContent = countValue;
}

plusBtn.addEventListener('click', () => {
    countValue++;
    updateCounter();
})

minusBtn.addEventListener('click', () => {
    countValue--;
    updateCounter();
})

resetBtn.addEventListener('click', () => {
    countValue = 0;
    updateCounter();
})









