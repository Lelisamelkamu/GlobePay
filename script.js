const currencies = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
  ETB: 155
};

// LOAD SAVED DATA
let transactions = [];

try {
  transactions =
    JSON.parse(localStorage.getItem("globepayTransactions")) || [];
} catch (error) {
  transactions = [];
}

// DEMO LOGIN
function demoLogin() {
  const username = document
    .getElementById("username").value.trim();

  const message = document.getElementById("loginMessage");

  if (!username) {
    message.textContent = "Please enter a demo name.";
    return;
  }

  try {
    localStorage.setItem("globepayUsername", username);
  } catch (error) {
    message.textContent = "Browser storage is unavailable.";
    return;
  }

  showUser();
}

// DISPLAY USER
function showUser() {
  const username = localStorage.getItem("globepayUsername");

  const loginForm = document.getElementById("loginForm");
  const userPanel = document.getElementById("userPanel");
  const welcome = document.getElementById("welcomeMessage");

  if (username) {
    loginForm.hidden = true;
    userPanel.hidden = false;
    welcome.textContent = "Welcome, " + username + "!";
  } else {
    loginForm.hidden = false;
    userPanel.hidden = true;
  }
}

// DEMO LOGOUT
function demoLogout() {
  localStorage.removeItem("globepayUsername");

  document.getElementById("username").value = "";
  document.getElementById("loginMessage").textContent =
    "You have logged out.";

  showUser();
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

// SAVE TRANSACTIONS
function saveTransactions() {
  try {
    localStorage.setItem(
      "globepayTransactions",
      JSON.stringify(transactions)
    );
    return true;
  } catch (error) {
    alert("Could not save transaction.");
    return false;
  }
}

// ADD DEMO TRANSACTION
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

  transactions.unshift({
    type: "Demo transaction",
    amount,
    currency,
    date: new Date().toLocaleString()
  });

  if (!saveTransactions()) {
    transactions.shift();
    return;
  }

  document.getElementById("demoAmount").value = "";

  displayTransactions();
  updateDashboard();
}

// SIMULATED INTERNATIONAL TRANSFER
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
    result.textContent = "Please complete all fields.";
    return;
  }

  if (!Number.isFinite(amount) || amount <= 0) {
    result.textContent = "Please enter a valid amount.";
    return;
  }

  transactions.unshift({
    type: "Simulated international transfer",
    sender,
    receiver,
    country,
    amount,
    currency,
    date: new Date().toLocaleString()
  });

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

// DISPLAY HISTORY
function displayTransactions() {
  const list =
    document.getElementById("transactionList");

  if (!list) return;

  list.replaceChildren();

  if (transactions.length === 0) {
    const empty = document.createElement("p");
    empty.textContent = "No demo transactions yet.";
    list.appendChild(empty);
    return;
  }

  transactions.forEach(function(item) {
    const card = document.createElement("div");

    card.style.background = "#f0f7fa";
    card.style.padding = "12px";
    card.style.marginTop = "12px";
    card.style.borderRadius = "8px";

    const title = document.createElement("strong");
    title.textContent = item.type;

    const amount = document.createElement("p");
    amount.textContent =
      `${Number(item.amount).toFixed(2)} ${item.currency}`;

    card.append(title, amount);

    if (item.receiver) {
      const receiver = document.createElement("p");
      receiver.textContent =
        `Receiver: ${item.receiver} (${item.country})`;
      card.appendChild(receiver);
    }

    const status = document.createElement("p");
    status.textContent = "Status: Simulated";
    status.style.color = "#087f6b";

    const date = document.createElement("small");
    date.textContent = item.date || "";

    card.append(status, date);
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
    return total + Number(item.amount) / currencies[item.currency];
  }, 0);

  totalAmount.textContent = totalUSD.toFixed(2) + " USD";
  currencyCount.textContent = Object.keys(currencies).length;
}

// START APP
showUser();
displayTransactions();
updateDashboard();

console.log("GlobePay Demo is ready!");

