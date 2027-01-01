function convertCurrency() {
  const amountInput = document.getElementById("amount");
  const fromInput = document.getElementById("from");
  const toInput = document.getElementById("to");
  const result = document.getElementById("result");

  if (!amountInput || !fromInput || !toInput || !result) {
    console.error("Currency Converter elements not found.");
    return;
  }

  const amount = Number(amountInput.value);
  const from = fromInput.value;
  const to = toInput.value;

  const currencies = {
    USD: 1,
    EUR: 0.92,
    GBP: 0.79,
    ETB: 155
  };

  if (!Number.isFinite(amount) || amount <= 0) {
    result.textContent = "Please enter a valid amount.";
    return;
  }

  if (!currencies[from] || !currencies[to]) {
    result.textContent = "Unsupported currency.";
    return;
  }

  const converted = (amount / currencies[from]) * currencies[to];

  result.textContent =
    `${amount} ${from} = ${converted.toFixed(2)} ${to}`;
}
