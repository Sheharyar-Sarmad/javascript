

let tmoney = document.getElementById("money");
let transaction = document.getElementById("trans");
let btn = document.getElementById("btn");
let results = document.getElementById("results");

btn.addEventListener("click", function() {
    let plusMoney = parseInt(tmoney.value) - parseInt(transaction.value);

    if (plusMoney > transaction.value) {
        results.innerHTML = `You have ${plusMoney} and you have more money to spend &save`;
    } 
    else if (plusMoney < transaction.value) {
        results.innerHTML = `You didn't have such money to spend, you only have ${Math.abs(plusMoney)}`;
    } 
    else {
        alert("Please enter the number");
    }
});
