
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

console.log("GlobePay Demo is ready!");
