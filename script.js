
const currencies = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
  ETB: 155
};

// LOAD SAVED DEMO TRANSACTIONS
let transactions = [];

try {
  transactions =
    JSON.parse(localStorage.getItem("globepayTransactions")) || [];
} catch (error) {
  transactions = [];
}

// SAVE TRANSACTIONS
function saveTransactions() {
  try {
    localStorage.setItem(
      "globepayTransactions",
      JSON.stringify(transactions)
    );
    return true;
  } catch (error) {
    alert("Could not save data in this browser.");
    return false;
  }
}

// CURRENCY CONVERTER
function convertCurrency() {
  const amount = Number(
    document.getElementById("amount").value
  );

  const from = document.getElementById("from").value;
  const to = document.getElementById("to").value;
  const result = document.getElementById("result");

  if (!Number.isFinite(amount) || amount <= 0) {
    result.textContent = "Please enter a valid amount.";
    return;
  }

  const converted =
    (amount / currencies[from]) * currencies[to];

  result.textContent =
    `${amount.toFixed(2)} ${from} = ${converted.toFixed(2)} ${to}`;
}

// ADD A DEMO TRANSACTION
function addTransaction() {
  const amount = Number(
    document.getElementById("demoAmount").value
  );

  const currency =
    document.getElementById("demoCurrency").value;

  if (!Number.isFinite(amount) || amount <= 0) {
    alert("Please enter a valid amount.");
    return;
  }

  const transaction = {
    type: "Demo transaction",
    amount: amount,
    currency: currency,
    date: new Date().toLocaleString()
  };

  transactions.unshift(transaction);

  if (!saveTransactions()) {
    transactions.shift();
    return;
  }

  document.getElementById("demoAmount").value = "";

  displayTransactions();
  updateDashboard();
}

// SIMULATE INTERNATIONAL TRANSFER
function simulateTransfer() {
  const sender = document
    .getElementById("senderName").value.trim();

  const receiver = document
    .getElementById("receiverName").value.trim();

  const country = document
    .getElementById("receiverCountry").value.trim();

  const amount = Number(
    document.getElementById("transferAmount").value
  );

  const currency =
    document.getElementById("transferCurrency").value;

  const result =
    document.getElementById("transferResult");

  if (!sender || !receiver || !country) {
    result.textContent =
      "Please complete all name and country fields.";
    return;
  }

  if (!Number.isFinite(amount) || amount <= 0) {
    result.textContent =
      "Please enter a valid transfer amount.";
    return;
  }

  const transaction = {
    type: "Simulated international transfer",
    sender: sender,
    receiver: receiver,
    country: country,
    amount: amount,
    currency: currency,
    date: new Date().toLocaleString()
  };

  transactions.unshift(transaction);

  if (!saveTransactions()) {
    transactions.shift();
    return;
  }

  result.textContent =
    `Demo successful! ${amount.toFixed(2)} ${currency} simulated for ${receiver} in ${country}. No money was sent.`;

  document.getElementById("senderName").value = "";
  document.getElementById("receiverName").value = "";
  document.getElementById("receiverCountry").value = "";
  document.getElementById("transferAmount").value = "";

  displayTransactions();
  updateDashboard();
}

// DISPLAY TRANSACTION HISTORY
function displayTransactions() {
  const list =
    document.getElementById("transactionList");

  if (!list) return;

  list.replaceChildren();

  if (transactions.length === 0) {
    const message = document.createElement("p");
    message.textContent = "No demo transactions yet.";
    list.appendChild(message);
    return;
  }

  transactions.forEach(function(item) {
    const card = document.createElement("div");

    card.style.background = "#f0f7fa";
    card.style.padding = "12px";
    card.style.marginTop = "12px";
    card.style.borderRadius = "8px";

    const title = document.createElement("strong");
    title.textContent = item.type || "Demo transaction";

    const amount = document.createElement("p");
    amount.textContent =
      `${Number(item.amount).toFixed(2)} ${item.currency}`;

    card.appendChild(title);
    card.appendChild(amount);

    if (item.receiver) {
      const recipient = document.createElement("p");
      recipient.textContent =
        `Receiver: ${item.receiver} (${item.country})`;
      card.appendChild(recipient);
    }

    const status = document.createElement("p");
    status.textContent = "Status: Simulated";
    status.style.color = "#087f6b";

    const date = document.createElement("small");
    date.textContent = item.date || "";

    card.appendChild(status);
    card.appendChild(date);

    list.appendChild(card);
  });
}

// UPDATE DASHBOARD
function updateDashboard() {
  const totalTransactions =
    document.getElementById("totalTransactions");

  const totalAmount =
    document.getElementById("totalAmount");

  const currencyCount =
    document.getElementById("currencyCount");

  if (!totalTransactions || !totalAmount || !currencyCount) {
    return;
  }

  totalTransactions.textContent = transactions.length;

  const totalUSD = transactions.reduce(function(total, item) {
    const rate = currencies[item.currency];

    if (!rate || !Number.isFinite(Number(item.amount))) {
      return total;
    }

    return total + Number(item.amount) / rate;
  }, 0);

  totalAmount.textContent = totalUSD.toFixed(2) + " USD";

  currencyCount.textContent =
    Object.keys(currencies).length;
}

// START GLOBEPAY
displayTransactions();
updateDashboard();

console.log("GlobePay Demo is ready!");
