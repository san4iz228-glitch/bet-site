
let balance = 1000;

function updateBalance() {
    document.getElementById("balance").innerText = balance.toFixed(2);
}

function placeBet(odds, eventName, inputId) {
    const amount = parseFloat(document.getElementById(inputId).value);
    if (!amount || amount <= 0) {
        alert("Введіть коректну суму");
        return;
    }
    if (amount > balance) {
        alert("Недостатньо коштів");
        return;
    }

    const win = Math.random() > 0.5;
    let resultText;

    if (win) {
        const winAmount = amount * odds;
        balance += winAmount;
        resultText = `${eventName}: Виграш +${winAmount.toFixed(2)}`;
    } else {
        balance -= amount;
        resultText = `${eventName}: Програш -${amount.toFixed(2)}`;
    }

    updateBalance();

    const li = document.createElement("li");
    li.innerText = resultText;
    document.getElementById("history").prepend(li);

    document.getElementById(inputId).value = "";
}

function resetBalance() {
    balance = 1000;
    updateBalance();
    document.getElementById("history").innerHTML = "";
}

updateBalance();
