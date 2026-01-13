let has_skidka = false;
function Skidka(e) {
  e.preventDefault();
  let phone = document.querySelector("#phone");
  let text = document.querySelector("#text");
  text.value = "";
  phone.value = "";
  if (has_skidka) {
    alert("Вы уже получили скидку!");
    return;
  }
  has_skidka = true;
  let btn = document.querySelector("#skidka");
  btn.textContent = "Скидка отправлена!";
  alert("Вы получили 100$ скидку на доставку!");
}
let count = 0;
function Order() {
  count++;
  alert("Вы заказали товаров в корзине  " + count);
  let order_btn = document.querySelector("#order");
  order_btn.textContent = "Заказано " + count;
}
const ratings = document.querySelectorAll(".rating");

ratings.forEach((rating) => {
  const stars = rating.querySelector(".stars");
  const fill = stars.querySelector(".fill");
  const value = rating.querySelector(".value");
  const max = 5;

  let fixedRating = null;

  stars.addEventListener("mousemove", (e) => {
    const rect = stars.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    const hoverWidth = Math.min(Math.max(percent, 0), 1) * 100;
    fill.style.width = hoverWidth + "%";
    if (!fixedRating) {
      value.textContent = ((hoverWidth / 100) * max).toFixed(1);
    }
  });

  stars.addEventListener("click", (e) => {
    const rect = stars.getBoundingClientRect();
    let ratingValue = ((e.clientX - rect.left) / rect.width) * max;
    ratingValue = Math.round(ratingValue * 10) / 10;

    fixedRating = ratingValue;
    fill.style.width = (fixedRating / max) * 100 + "%";
    value.textContent = fixedRating.toFixed(1);
  });

  stars.addEventListener("mouseleave", () => {
    if (fixedRating !== null) {
      fill.style.width = (fixedRating / max) * 100 + "%";
      value.textContent = fixedRating.toFixed(1);
    } else {
      fill.style.width = "0%";
      value.textContent = "0.0";
    }
  });
});
