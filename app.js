
let accountsArray = [
    { name: "Zain", balance: 2000 },
    { name: "Amir", balance: 300 }
];


function withdraw(amount) {
    if (this.balance < amount) {
        printToScreenLog(`Transaction failed: balance is too low ${this.name}!`);
        return;
    }
    this.balance -= amount;
    printToScreenLog(`Name: ${this.name}, Remaining Balance: $${this.balance}`);
}

function deposit(amount) {
    this.balance += amount;
    printToScreenLog(`Name: ${this.name}, Updated Balance: $${this.balance}`);
}

function printToScreenLog(msg) {
    console.log(msg);
    document.getElementById("log-output").innerText = msg;
}



function renderCards() {
    const container = document.getElementById("accounts-container");
    container.innerHTML = "";


    accountsArray.forEach((account, index) => {


        const card = document.createElement("div");
        card.className = "account-card";


        card.innerHTML = `
            <h2>${account.name}</h2>
            <div class="balance-display">Balance: $<span>${account.balance}</span></div>
            
            <div class="actions">
                <input type="number" id="input-${index}" placeholder="Amount">
                <div class="btn-group">
                   
                    <button onclick="handleAction('withdraw', ${index})">Withdraw</button>
                    <button onclick="handleAction('deposit', ${index})">Deposit</button>
                </div>
            </div>
        `;


        container.appendChild(card);
    });
}



function handleAction(actionType, index) {
    const targetAccount = accountsArray[index];
    const inputField = document.getElementById(`input-${index}`);
    const amount = parseFloat(inputField.value);

    if (isNaN(amount) || amount <= 0) {
        printToScreenLog("Please enter a valid amount!");
        return;
    }


    if (actionType === 'withdraw') {
        withdraw.call(targetAccount, amount);
    } else if (actionType === 'deposit') {
       deposit.apply(targetAccount, [amount]);
    }


    renderCards();
}


renderCards()