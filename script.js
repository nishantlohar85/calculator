let input = document.querySelector('.input');
let buttons = document.querySelectorAll('button');
let clearBtn = document.querySelector('.clear');
let delBtn = document.querySelector('.del');
let equalBtn = document.querySelector('.equal');
let percentBtn = document.querySelector('.percent');
let inputVal = '';
let notPercent = true;

let buttonClick  = ((button) => {
    input.value += button.value;
    inputVal = input.value;

});

buttons.forEach(button => {
    button.addEventListener('click', (evt) => {
        buttonClick(button);
    });
});

clearBtn.addEventListener('click', () => {
    input.value = '';
})

delBtn.addEventListener('click', () => {
    input.value = input.value.slice(0, -1);
})

equalBtn.addEventListener('click', () => {
    if (notPercent === true) {
        let result = math.evaluate(inputVal);
        input.value = result;
    }
    else {
        let parts = inputVal.split('%');
        if (parts.length !== 2) {
            input.value = 'invalid format';
        } else {
        let total = parseFloat(parts[0]);
        let percentage = parseFloat(parts[1]);
        let perResult = (percentage / 100) * total;
        input.value = perResult;
        }
    }
})

percentBtn.addEventListener('click', () => {
    input.value += '%';
    notPercent = false;
})



