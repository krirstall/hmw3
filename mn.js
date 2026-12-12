
const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");
const addBtn = document.getElementById("addBtn");
const result = document.getElementById("result");

addBtn.addEventListener("click", function() {
    if (num1.value === "" || num2.value === "") {
        result.textContent = "Введите числа";
    } else {
        const number1 = Number(num1.value);
        const number2 = Number(num2.value);

        const sum = number1 + number2;

        result.textContent = "Сумма: " + sum;
    }
});
