const BASE_URL = "https://open.er-api.com/v6/latest";

const fromCurr = document.querySelector("#from-currency");
const toCurr = document.querySelector("#to-currency");
const btn = document.querySelector("#btn");
const msg = document.querySelector("#msg");
const amountInput = document.querySelector(".amount-input");
const selects = document.querySelectorAll("select");
const menu=document.getElementById("menu")
const link=document.querySelector(".link")
const container = document.querySelector(".container")
const modeBtn = document.querySelector("#mode");

menu.addEventListener("click",()=>{
  link.classList.toggle("active")
  container.classList.toggle("move");
})


for (let select of selects) {
  for (let code in countryList) {
    let option = document.createElement("option");
    option.value = code;
    option.innerText = code;
    select.appendChild(option);

    if (select.id === "from-currency" && code === "USD") {
      option.selected = true;
    }

    if (select.id === "to-currency" && code === "INR") {
      option.selected = true;
    }
  }

  select.addEventListener("change", updateFlag);
}

// Update flag
function updateFlag(e) {
  let code = e.target.value;
  let img = e.target.parentElement.querySelector("img");
  img.src = `https://flagsapi.com/${countryList[code]}/flat/32.png`;
}

// Convert currency
async function convert() {
  let amount = amountInput.value;

  if (!amount || amount < 1) {
    amount = 1;
    amountInput.value = 1;
  }

  const URL = `https://open.er-api.com/v6/latest/${fromCurr.value}`;

  try {
    let res = await fetch(URL);
    let data = await res.json();

    console.log(data); // DEBUG IMPORTANT

    let rate = data.rates[toCurr.value];

    // ✅ FIX HERE
    if (!rate) {
      throw new Error("Rate not found");
    }

    let result = amount * rate;

    msg.innerText = `${amount} ${fromCurr.value} = ${result.toFixed(2)} ${toCurr.value}`;

  } catch (err) {
    msg.innerText = "Conversion failed 😕";
    console.error(err);
  }
}

// Button click
btn.addEventListener("click", (e) => {
  e.preventDefault();
  convert();
});

// Swap currencies
function swapCurrencies() {
  let temp = fromCurr.value;
  fromCurr.value = toCurr.value;
  toCurr.value = temp;

  updateFlag({ target: fromCurr });
  updateFlag({ target: toCurr });

  convert();
}
convert();
modeBtn.addEventListener("click", (e) => {
    e.preventDefault();
    document.body.classList.toggle("dark-mode");
    
    // Optional: Change text based on mode
    modeBtn.innerText = document.body.classList.contains("dark-mode") ? "Light Mode" : "Dark Mode";
});