
let accountNumber = "123456";
let atmPin = "1234";

let balance = 5000;
let transactions = [];

function login() {

    let account = document.getElementById("account").value;
    let pin = document.getElementById("pin").value;

    if (account === accountNumber && pin === atmPin) {

        document.getElementById("loginSection").classList.add("hidden");

        document.getElementById("dashboard").classList.remove("hidden");

        updateBalance();

    } else {

        document.getElementById("loginMessage").innerText =
        "Invalid Account Number or PIN!";
    }
}

function updateBalance() {

    document.getElementById("balance").innerText =
    "₹" + balance.toFixed(2);
}

function checkBalance() {

    document.getElementById("message").innerText =
    "Your Balance: ₹" + balance.toFixed(2);
}

function deposit() {

    let amount = Number(prompt("Enter Deposit Amount:"));

    if (Number.isFinite(amount) && amount > 0) {

        balance += amount;

        transactions.push("Deposited ₹" + amount.toFixed(2));

        updateBalance();

        document.getElementById("message").innerText =
        "Money Deposited Successfully!";

    } else {

        document.getElementById("message").innerText =
        "Please Enter a Valid Amount!";
    }
}

function withdraw() {

    let amount = Number(prompt("Enter Withdrawal Amount:"));

    if (!Number.isFinite(amount) || amount <= 0) {

        document.getElementById("message").innerText =
        "Invalid Amount!";

    } else if (amount > balance) {

        document.getElementById("message").innerText =
        "Insufficient Balance!";

    } else {

        balance -= amount;

        transactions.push("Withdrawn ₹" + amount.toFixed(2));

        updateBalance();

        document.getElementById("message").innerText =
        "Please Collect Your Cash!";
    }
}

function showHistory() {

    let history = document.getElementById("history");

    history.innerHTML = "<h3>Transaction History</h3>";

    if (transactions.length === 0) {

        history.innerHTML += "No Transactions Found.";

    } else {

        transactions.forEach(function(item) {

            let entry = document.createElement("p");
            entry.textContent = item;
            history.appendChild(entry);

        });
    }
}

function logout() {

    document.getElementById("dashboard").classList.add("hidden");

    document.getElementById("loginSection").classList.remove("hidden");

    document.getElementById("account").value = "";
    document.getElementById("pin").value = "";

    document.getElementById("message").innerText = "";
    document.getElementById("history").innerHTML = "";
}
