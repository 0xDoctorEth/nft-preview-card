const cardImg = document.querySelector(".card__image");
const cardView = document.querySelector(".card__image__view");

function toggleView(e) {
  cardView.classList.toggle("active");
}

cardImg.addEventListener("click", toggleView);
cardView.addEventListener("click", toggleView);
