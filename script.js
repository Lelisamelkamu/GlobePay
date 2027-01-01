// GLOBEPAY: EDUCATIONAL DEMO ONLY

// Illustrative rates: units of currency per 1 USD.
// These are NOT live exchange rates.
const currencies = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
  ETB: 155,
  KES: 129,
  NGN: 1500,
  CAD: 1.36,
  JPY: 157,
  INR: 83,
  ZAR: 18.5,
  AED: 3.67,
  AUD: 1.5
};

// COUNTRY AND CURRENCY DATA
const countries = {
  ET: { name: "Ethiopia", currency: "ETB", flag: "🇪🇹" },
  US: { name: "United States", currency: "USD", flag: "🇺🇸" },
  GB: { name: "United Kingdom", currency: "GBP", flag: "🇬🇧" },
  EU: { name: "Eurozone", currency: "EUR", flag: "🇪🇺" },
  KE: { name: "Kenya", currency: "KES", flag: "🇰🇪" },
  NG: { name: "Nigeria", currency: "NGN", flag: "🇳🇬" },
  CA: { name: "Canada", currency: "CAD", flag: "🇨🇦" },
  JP: { name: "Japan", currency: "JPY", flag: "🇯🇵" },
  IN: { name: "India", currency: "INR", flag: "🇮🇳" },
  ZA: { name: "South Africa", currency: "ZAR", flag: "🇿🇦" },
  AE: { name: "United Arab Emirates", currency: "AED", flag: "🇦🇪" },
  AU: { name: "Australia", currency: "AUD", flag: "🇦🇺" }
};

// LOAD SAVED TRANSACTIONS
let transactions = [];

try {
  const saved = JSON.parse(
    localStorage.getItem("globepayTransactions")
  );

  if (Array.isArray(saved)) {
    transactions = saved;
  }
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

// POPULATE CURRENCY SELECTORS
function populateCurrencySelectors() {
  const selectors = [
    document.getElementById("from"),
    document.getElementById("to"),
    document.getElementById("demoCurrency")
  ];

  selectors.forEach(function(select) {
    if (!select) return;

    const previousValue = select.value;
    select.replaceChildren();

    Object.keys(currencies).forEach(function(code) {
      const option = document.createElement("option");
      option.value = code;
      option.textContent = code;
      select.appendChild(option);
    });

    if (currencies[previousValue]) {
      select.value = previousValue;
    }
  });

  const from = document.getElementById("from");
  const to = document.getElementById("to");

  if (from && !from.value) from.value = "USD";
  if (to && !to.value) to.value = "ETB";

  const demoCurrency = document.getElementById("demoCurrency");
  if (demoCurrency && !demoCurrency.value) {
    demoCurrency.value = "USD";
  }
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
    showUser();
    message.textContent = "Demo login successful!";
  } catch (error) {
    message.textContent = "Browser storage is unavailable.";
  }
}

// SHOW USER
function showUser() {
  let username = "";

  try {
    username = localStorage.getItem("globepayUsername") || "";
  } catch (error) {
    username = "";
  }

  const loginForm = document.getElementById("loginForm");
  const userPanel = document.getElementById("userPanel");
  const welcome = document.getElementById("welcomeMessage");

  if (!loginForm || !userPanel || !welcome) return;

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
  try {
    localStorage.removeItem("globepayUsername");
  } catch (error) {
    // Continue showing the login form.
  }

  document.getElementById("username").value = "";
  document.getElementById("loginMessage").textContent =
    "You have logged out.";

  showUser();
}

// SHOW COUNTRY CURRENCY
function showCountryCurrency() {
  const code = document.getElementById("countrySelect").value;
  const result = document.getElementById("countryResult");

  if (!code || !countries[code]) {
    result.textContent = "";
    return;
  }

  const country = countries[code];

  result.textContent =
    `${country.flag} ${country.name} uses ${country.currency}.`;
}

// AUTOMATICALLY SELECT TRANSFER CURRENCY
function updateTransferCurrency() {
  const countryCode =
    document.getElementById("receiverCountry").value;

  const currencySelect =
    document.getElementById("transferCurrency");

  currencySelect.replaceChildren();

  if (!countryCode || !countries[countryCode]) {
    const option = document.createElement("option");
    option.value = "";
    option.textContent = "Choose a country first";
    currencySelect.appendChild(option);
    currencySelect.disabled = true;
    return;
  }

  const country = countries[countryCode];
  const option = document.createElement("option");

  option.value = country.currency;
  option.textContent = country.currency;
  currencySelect.appendChild(option);

  currencySelect.disabled = true;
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

  if (!currencies[from] || !currencies[to]) {
    result.textContent = "Please select valid currencies.";
    return;
  }

  const converted =
    (amount / currencies[from]) * currencies[to];

  result.textContent =
    `${amount.toFixed(2)} ${from} = ${converted.toFixed(2)} ${to}`;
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

  const transaction = {
    id: "GP-" + Date.now(),
    type: "Demo transaction",
    amount: amount,
    currency: currency,
    country: "Not specified",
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

  const countryCode =
    document.getElementById("receiverCountry").value;

  const amount = Number(
    document.getElementById("transferAmount").value
  );

  const result =
    document.getElementById("transferResult");

  if (!sender || !receiver || !countryCode) {
    result.textContent = "Please complete all fields.";
    return;
  }

  if (!Number.isFinite(amount) || amount <= 0) {
    result.textContent = "Please enter a valid amount.";
    return;
  }

  const country = countries[countryCode];

  if (!country) {
    result.textContent = "Please select a valid country.";
    return;
  }

  const currency =
    document.getElementById("transferCurrency").value;

  if (currency !== country.currency) {
    result.textContent = "Country and currency do not match.";
    return;
  }

  const transaction = {
    id: "GP-" + Date.now(),
    type: "Simulated international transfer",
    sender: sender,
    receiver: receiver,
    country: country.name,
    countryCode: countryCode,
    flag: country.flag,
    amount: amount,
    currency: currency,
    date: new Date().toLocaleString()
  };

  transactions.unshift(transaction);

  if (!saveTransactions()) {
    transactions.shift();
    result.textContent = "Could not save the demo transaction.";
    return;
  }

  result.textContent =
    `Demo successful! ${amount.toFixed(2)} ${currency} simulated for ${receiver} in ${country.name}. No money was sent.`;

  showReceipt(transaction);

  document.getElementById("senderName").value = "";
  document.getElementById("receiverName").value = "";
  document.getElementById("receiverCountry").value = "";
  document.getElementById("transferAmount").value = "";

  updateTransferCurrency();
  displayTransactions();
  updateDashboard();
}

// SHOW TRANSACTION RECEIPT
function showReceipt(transaction) {
  const receipt = document.getElementById("receipt");
  receipt.hidden = false;

  document.getElementById("receiptId").textContent =
    transaction.id;

  document.getElementById("receiptSender").textContent =
    transaction.sender || "Demo user";

  document.getElementById("receiptReceiver").textContent =
    transaction.receiver || "Demo transaction";

  document.getElementById("receiptCountry").textContent =
    `${transaction.flag || ""} ${transaction.country || "Not specified"}`;

  document.getElementById("receiptAmount").textContent =
    `${Number(transaction.amount).toFixed(2)} ${transaction.currency}`;

  document.getElementById("receiptDate").textContent =
    transaction.date || "";

  receipt.scrollIntoView({ behavior: "smooth" });
}

// PRINT RECEIPT
function printReceipt() {
  window.print();
}

// DISPLAY TRANSACTION HISTORY
function displayTransactions() {
  const list = document.getElementById("transactionList");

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

    const title = document.createElement("strong");
    title.textContent = item.type || "Demo transaction";

    const amount = document.createElement("p");
    amount.textContent =
      `${Number(item.amount).toFixed(2)} ${item.currency || ""}`;

    card.append(title, amount);

    if (item.receiver) {
      const receiver = document.createElement("p");
      receiver.textContent =
        `Receiver: ${item.receiver} (${item.country || "Unknown country"})`;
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
    const rate = currencies[item.currency];
    const amount = Number(item.amount);

    if (!rate || !Number.isFinite(amount)) {
      return total;
    }

    return total + amount / rate;
  }, 0);

  totalAmount.textContent = totalUSD.toFixed(2) + " USD";
  currencyCount.textContent = Object.keys(currencies).length;
}

// START GLOBEPAY
populateCurrencySelectors();
showUser();
displayTransactions();
updateDashboard();

console.log("GlobePay Global Demo is ready!");
