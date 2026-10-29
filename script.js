const openBid = document.getElementById("openBid");
const closeBid = document.getElementById("closeBid");
const submitBid = document.getElementById("submitBid");
const modal = document.getElementById("bidModal");
const bidAmount = document.getElementById("bidAmount");

function openModal() {
  modal.classList.add("active");
  modal.setAttribute("aria-hidden", "false");
  bidAmount.focus();
}

function closeModal() {
  modal.classList.remove("active");
  modal.setAttribute("aria-hidden", "true");
}

openBid.addEventListener("click", openModal);
closeBid.addEventListener("click", closeModal);

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    closeModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("active")) {
    closeModal();
  }
});

submitBid.addEventListener("click", () => {
  const amount = Number(bidAmount.value);

  if (!amount || amount <= 0) {
    bidAmount.focus();
    bidAmount.setCustomValidity("Введите сумму ставки.");
    bidAmount.reportValidity();
    return;
  }

  bidAmount.setCustomValidity("");
  alert(`Ваша ставка ${amount.toLocaleString("ru-RU")} принята!`);

  bidAmount.value = "";
  closeModal();
});