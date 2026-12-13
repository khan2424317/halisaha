
// Form gönderilince teşekkür mesajı. Bağlı olduğu sayfa: iletisim.html
const form = document.querySelector("#form");
const isim = document.querySelector("#isim");
const formMesaj = document.querySelector("#formMesaj");

// required kontrolü geçince çalışır
form.addEventListener("submit", function (olay) {
  olay.preventDefault();   
  formMesaj.textContent = "Teşekkürler " + isim.value + ", mesajınız alındı.";
  form.reset();            
});