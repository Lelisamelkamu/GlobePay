// GlobePay Currency Converter Demo

const currencies = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
  ETB: 155
};

function convertCurrency() {
  const amount = Number(
    document.getElementById("amount").value
  );

  const from = document.getElementById("from").value;
  const to = document.getElementById("to").value;

  if (!Number.isFinite(amount) || amount <= 0) {
    document.getElementById("result").textContent =
      "Please enter a valid amount.";
    return;
  }

  const usdAmount = amount / currencies[from];
  const converted = usdAmount * currencies[to];

  document.getElementById("result").textContent =
    `${amount} ${from} = ${converted.toFixed(2)} ${to}`;
}

console.log("GlobePay Demo is ready!");
