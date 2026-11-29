function mobilMenuyuAcKapa() {
    const navListesi = document.querySelector("#anaMenu");
    if (navListesi) {
        navListesi.classList.toggle("acik");
    }
}

function tarifDetayiniGosterGizle(buton) {
    const kart = buton.closest(".tarif-karti");
    const detayAlani = kart.querySelector(".tarif-detay-alani");

    if (detayAlani.classList.contains("gizli")) {
        detayAlani.classList.remove("gizli");
        buton.textContent = "Detayları Gizle";
    } else {
        detayAlani.classList.add("gizli");
        buton.textContent = "Detayları Gör";
    }
}

function sayfaBaslat() {
    const menuButonu = document.querySelector("#mobilMenuBtn");
    if (menuButonu) {
        menuButonu.addEventListener("click", mobilMenuyuAcKapa);
    }

    const detayButonlari = document.querySelectorAll(".detay-btn");
    detayButonlari.forEach(function (buton) {
        buton.addEventListener("click", function () {
            tarifDetayiniGosterGizle(buton);
        });
    });
}

document.addEventListener("DOMContentLoaded", sayfaBaslat);