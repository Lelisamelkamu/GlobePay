const currencies = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
  ETB: 155
};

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
  const convertedAmount = usdAmount * currencies[to];

  result.textContent =
    `${amount} ${from} = ${convertedAmount.toFixed(2)} ${to}`;
}

// TRANSACTION HISTORY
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

  const transaction = document.createElement("div");

  transaction.style.background = "#f0f7fa";
  transaction.style.padding = "12px";
  transaction.style.marginTop = "12px";
  transaction.style.borderRadius = "8px";

  const details = document.createElement("p");
  details.textContent =
    `${amount.toFixed(2)} ${currency} — Demo transaction`;

  const status = document.createElement("p");
  status.textContent = "Status: Simulated";
  status.style.color = "#087f6b";

  transaction.appendChild(details);
  transaction.appendChild(status);

  transactionList.prepend(transaction);

  document.getElementById("demoAmount").value = "";
}

console.log("GlobePay Demo is ready!");

