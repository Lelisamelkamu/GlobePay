
const currencies = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
  ETB: 155
};

// Load saved demo transactions
let transactions = [];

try {
  transactions = JSON.parse(
    localStorage.getItem("globepayTransactions")
  ) || [];
} catch (error) {
  transactions = [];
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

  const usdAmount = amount / currencies[from];
  const converted = usdAmount * currencies[to];

  result.textContent =
    `${amount} ${from} = ${converted.toFixed(2)} ${to}`;
}

// ADD DEMO TRANSACTION
function addTransaction() {
  const amount = Number(
    document.getElementById("demoAmount").value
  );

  const currency =
    document.getElementById("demoCurrency").value;

  const transactionList =
    document.getElementById("transactionList");

  if (!Number.isFinite(amount) || amount <= 0) {
    transactionList.textContent =
      "Please enter a valid amount.";
    return;
  }

  const transaction = {
    amount: amount,
    currency: currency,
    date: new Date().toLocaleString()
  };

  transactions.unshift(transaction);

  try {
    localStorage.setItem(
      "globepayTransactions",
      JSON.stringify(transactions)
    );
  } catch (error) {
    transactions.shift();
    transactionList.textContent =
      "Could not save transaction in this browser.";
    return;
  }

  document.getElementById("demoAmount").value = "";

  displayTransactions();
  updateDashboard();
}

// DISPLAY TRANSACTIONS
function displayTransactions() {
  const list =
    document.getElementById("transactionList");

  list.replaceChildren();

  transactions.forEach(function(item) {
    const card = document.createElement("div");

    card.style.background = "#f0f7fa";
    card.style.padding = "12px";
    card.style.marginTop = "12px";
    card.style.borderRadius = "8px";

    const details = document.createElement("p");
    details.textContent =
      `${Number(item.amount).toFixed(2)} ${item.currency} — Demo transaction`;

    const status = document.createElement("p");
    status.textContent = "Status: Simulated";
    status.style.color = "#087f6b";

    const date = document.createElement("small");
    date.textContent = item.date;

    card.append(details, status, date);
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

  // Convert demo amounts to USD using sample rates
  const totalUSD = transactions.reduce(function(total, item) {
    return total + (Number(item.amount) / currencies[item.currency]);
  }, 0);

  totalAmount.textContent = totalUSD.toFixed(2) + " USD";

  currencyCount.textContent =
    Object.keys(currencies).length;
}

// START THE APP
displayTransactions();
updateDashboard();

console.log("GlobePay Dashboard is ready!");
