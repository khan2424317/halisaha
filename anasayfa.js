
let favori1Mi = false;

const favori1 = document.querySelector("#favori1");

favori1.addEventListener("click", function () {
  if (favori1Mi === false) {
    favori1Mi = true;
    favori1.textContent = "♥ Favorilerde";
  } else {
    favori1Mi = false;
    favori1.textContent = "♡ Favorilere ekle";
  }
  favori1.classList.toggle("secili");
});

//SAHA 1 YORUM
const yorumListesi1 = document.querySelector("#yorumListesi1");
const yorumKutusu1 = document.querySelector("#yorumKutusu1");
const yorumGonder1 = document.querySelector("#yorumGonder1");

yorumGonder1.addEventListener("click", function () {
  console.log(yorumKutusu1.value);
  yorumListesi1.textContent = yorumListesi1.textContent + yorumKutusu1.value +'\n';
});

let favori2Mi = false;

const favori2 = document.querySelector("#favori2");

favori2.addEventListener("click", function () {
  if (favori2Mi === false) {
    favori2Mi = true;
    favori2.textContent = "♥ Favorilerde";
  } else {
    favori2Mi = false;
    favori2.textContent = "♡ Favorilere ekle";
  }
  favori2.classList.toggle("secili");
});
// SAHA 2 YORUM
const yorumListesi2 = document.querySelector("#yorumListesi2");
const yorumKutusu2 = document.querySelector("#yorumKutusu2");
const yorumGonder2 = document.querySelector("#yorumGonder2");

yorumGonder2.addEventListener("click", function () {
  console.log(yorumKutusu2.value);
  yorumListesi2.textContent = yorumListesi2.textContent + yorumKutusu2.value +'\n';
});

