const countButton = document.getElementById("countTrips");
const removeButton = document.getElementById("removeCards");
const tripCount = document.getElementById("tripCount");
const contactForm = document.getElementById("contactForm");

countButton.addEventListener("click", function() {
  const total = document.querySelectorAll(".travel-card").length;
  tripCount.textContent = `Viaggi presenti nella pagina: ${total}`;
});

removeButton.addEventListener("click", function() {
  document.querySelectorAll(".travel-card").forEach(function(card) {
    card.remove();
  });
  tripCount.textContent = "Viaggi presenti nella pagina: 0";
});

contactForm.addEventListener("submit", function(event) {
  event.preventDefault();
  document.getElementById("formFeedback").textContent = "Messaggio compilato correttamente (demo, nessun invio effettuato).";
  contactForm.reset();
});
