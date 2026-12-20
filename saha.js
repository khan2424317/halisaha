let secilenGun = "";
let saat = 16;
let ucret = 1500;
const ucretYazi = document.querySelector("#ucretYazi");

// sayfadaki saha adını oku: "Saha 1" ya da "Saha 2"
const sahaAdi = document.querySelector("#sahaAdi").textContent;

const adSoyad = document.querySelector("#adSoyad");
const telefon = document.querySelector("#telefon");

const saatYazi = document.querySelector("#saatYazi");
const saatArtir = document.querySelector("#saatArtir");
const saatAzalt = document.querySelector("#saatAzalt");
const kaydet = document.querySelector("#kaydet");
const mesaj = document.querySelector("#mesaj");

const pzt = document.querySelector("#pzt");
const sali = document.querySelector("#sali");
const carsamba = document.querySelector("#carsamba");
const persembe = document.querySelector("#persembe");
const cuma = document.querySelector("#cuma");
const cumartesi = document.querySelector("#cumartesi");
const pazar = document.querySelector("#pazar");

pzt.addEventListener("click", function () {
  secilenGun = "Pazartesi";
});
sali.addEventListener("click", function () {
  secilenGun = "Salı";
});
carsamba.addEventListener("click", function () {
  secilenGun = "Çarşamba";
});
persembe.addEventListener("click", function () {
  secilenGun = "Perşembe";
});
cuma.addEventListener("click", function () {
  secilenGun = "Cuma";
});
cumartesi.addEventListener("click", function () {
  secilenGun = "Cumartesi";
});
pazar.addEventListener("click", function () {
  secilenGun = "Pazar";
});

saatArtir.addEventListener("click", function () {
  if (saat < 23) {
    saat = saat + 1;
    saatYazi.textContent = saat;
    
    if (saat >= 19) {
      ucret = 2000;
    } else {
      ucret = 1500;
    }
    ucretYazi.textContent = ucret;
  }
});

saatAzalt.addEventListener("click", function () {
  if (saat > 16) {
    saat = saat - 1;
    saatYazi.textContent = saat;

    if (saat >= 19) {
      ucret = 2000;
    } else {
      ucret = 1500;
    }
    ucretYazi.textContent = ucret;
  }
});

kaydet.addEventListener("click", function () {
  
  const anahtar = sahaAdi + " " + secilenGun + " " + saat;

  if (adSoyad.value === "") {
    mesaj.textContent = "Lütfen adınızı yazın.";
  } else if (telefon.value === "") {
    mesaj.textContent = "Lütfen telefon numaranızı yazın.";
  } else if (secilenGun === "") {
    mesaj.textContent = "Lütfen bir gün seçin.";
  } else if (localStorage.getItem(anahtar) !== null) {
    mesaj.textContent = secilenGun + " " + saat + ".00 dolu. Lütfen başka bir saat seçin.";
  } else {
    localStorage.setItem(anahtar, adSoyad.value + " - " + telefon.value);
    mesaj.textContent = adSoyad.value + ", " + secilenGun + " " + saat + ".00 için rezervasyonunuz alındı. Ücret: " + ucret + " TL.";
  }
});

//  DOLU SAATLER 
const gunler = ["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi", "Pazar"];
const doluListe = document.querySelector("#doluListe");

let liste = "";
for (let i = 0; i < gunler.length; i++) {
  for (let s = 16; s <= 23; s++) {
    const anahtar = sahaAdi + " " + gunler[i] + " " + s;

    // local storagea ekle
    if (localStorage.getItem(anahtar) !== null) {
      liste = liste + gunler[i] + " " + s + ".00\n";
    }
  }
}

if (liste === "") {
  doluListe.textContent = "Henüz dolu saat yok.";
} else {
  doluListe.textContent = liste;
}