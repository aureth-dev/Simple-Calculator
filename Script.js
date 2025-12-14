const handleAddition = () => {
    const input1 = document.getElementById('num1');
    const input2 = document.getElementById('num2');

    const num1 = parseInt(input1.value);
    const num2 = parseInt(input2.value);

    const sum = num1 + num2;

    const  resultEl = document.getElementById('result-display');
    resultEl.textContent = sum;
}

const addButton = document.getElementById('add-btn');
addButton.addEventListener('click', handleAddition);

const handleSubtraction = () => {

    const input1 = document.getElementById('num1');
    const input2 = document.getElementById('num2');

    const num1 = parseInt(input1.value);
    const num2 = parseInt(input2.value);

    const sum = num1 - num2 ;

    const resultEl = document.getElementById('result-display');
    resultEl.textContent = sum ;
}

const subtractButton = document.getElementById('subtract-btn');
subtractButton.addEventListener('click',handleSubtraction);