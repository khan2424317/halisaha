let favori1Mi = false;

const favori1 = document.querySelector("#favori1");

// sayfa açılınca localstorage'a bak daha önce favoriye eklendiyse uygula
if (localStorage.getItem("favori1") === "evet") {
  favori1Mi = true;
  favori1.textContent = "♥ Favorilerde";
  favori1.classList.add("secili");
}

favori1.addEventListener("click", function () {
  if (favori1Mi === false) {
    favori1Mi = true;
    favori1.textContent = "♥ Favorilerde";
    localStorage.setItem("favori1", "evet");    // kaydet
  } else {
    favori1Mi = false;
    favori1.textContent = "♡ Favorilere ekle";
    localStorage.setItem("favori1", "hayir");   // kaydet
  }
  favori1.classList.toggle("secili");
});

//SAHA 1 YORUM
const yorumListesi1 = document.querySelector("#yorumListesi1");
const yorumKutusu1 = document.querySelector("#yorumKutusu1");
const yorumGonder1 = document.querySelector("#yorumGonder1");

// sayfa açılınca kayıtlı yorumları geri koy
if (localStorage.getItem("yorumlar1") !== null) {
  yorumListesi1.textContent = localStorage.getItem("yorumlar1");
}

yorumGonder1.addEventListener("click", function () {
  if (yorumKutusu1.value !== "") {
    yorumListesi1.textContent = yorumListesi1.textContent + yorumKutusu1.value + "\n";
    yorumKutusu1.value = "";
    localStorage.setItem("yorumlar1", yorumListesi1.textContent);   // listeyi kaydet
  }
});
// yorumları sil
const yorumSil1 = document.querySelector("#yorumSil1");

yorumSil1.addEventListener("click", function () {
  yorumListesi1.textContent = "";          // ekrandan sil
  localStorage.removeItem("yorumlar1");    // localstoragedan sil
});

let favori2Mi = false;

const favori2 = document.querySelector("#favori2");

if (localStorage.getItem("favori2") === "evet") {
  favori2Mi = true;
  favori2.textContent = "♥ Favorilerde";
  favori2.classList.add("secili");
}

favori2.addEventListener("click", function () {
  if (favori2Mi === false) {
    favori2Mi = true;
    favori2.textContent = "♥ Favorilerde";
    localStorage.setItem("favori2", "evet");    // kaydet
  } else {
    favori2Mi = false;
    favori2.textContent = "♡ Favorilere ekle";
    localStorage.setItem("favori2", "hayir");   // kaydet
  }
  favori2.classList.toggle("secili");
});

// SAHA 2 YORUM
const yorumListesi2 = document.querySelector("#yorumListesi2");
const yorumKutusu2 = document.querySelector("#yorumKutusu2");
const yorumGonder2 = document.querySelector("#yorumGonder2");

// sayfa açılınca kayıtlı yorumları geri koy
if (localStorage.getItem("yorumlar2") !== null) {
  yorumListesi2.textContent = localStorage.getItem("yorumlar2");
}

yorumGonder2.addEventListener("click", function () {
  if (yorumKutusu2.value !== "") {
    yorumListesi2.textContent = yorumListesi2.textContent + yorumKutusu2.value + "\n";
    yorumKutusu2.value = "";
    localStorage.setItem("yorumlar2", yorumListesi2.textContent);   // listeyi kaydet
  }
});

const yorumSil2 = document.querySelector("#yorumSil2");

yorumSil2.addEventListener("click", function () {
  yorumListesi2.textContent = "";          
  localStorage.removeItem("yorumlar2");    
});

