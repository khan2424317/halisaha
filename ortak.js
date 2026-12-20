const temaDugmesi = document.querySelector("#tema");

if (localStorage.getItem("tema") === "karanlik") {
  document.body.classList.add("karanlik");
  temaDugmesi.textContent = "Aydınlık";
}

temaDugmesi.addEventListener("click", function () {
  document.body.classList.toggle("karanlik");

  if (document.body.classList.contains("karanlik")) {
    temaDugmesi.textContent = "Aydınlık";
    localStorage.setItem("tema", "karanlik");   // tercihi kaydet
  } else {
    temaDugmesi.textContent = "Karanlık";
    localStorage.setItem("tema", "aydinlik");
  }
});

const menuDugme = document.querySelector("#menu-dugme");
const menu = document.querySelector("#menu");

menuDugme.addEventListener("click", function () {
  menu.classList.toggle("acik");
});

// SIKÇA SORULAN SORULAR 
// Bir maddeye tıklayınca acik sınıfını ekler ya da çıkarır.

const maddeler = document.querySelectorAll(".sss-madde");

for (let i = 0; i < maddeler.length; i++) {
  maddeler[i].addEventListener("click", function () {
    maddeler[i].classList.toggle("acik");
  });
}