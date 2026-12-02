const filterButtons = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".card");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;
    cards.forEach((card) => {
      const match = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hidden", !match);
    });
  });
});

const form = document.getElementById("lead-form");
const emailInput = document.getElementById("email");
const statusMsg = document.getElementById("form-status");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = emailInput.value.trim();

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    statusMsg.textContent = "Please enter a valid work email address.";
    statusMsg.className = "status-msg error";
    return;
  }

  statusMsg.textContent = "Request received! Check your inbox for demo credentials.";
  statusMsg.className = "status-msg success";
  form.reset();
});