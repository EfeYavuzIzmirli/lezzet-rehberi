let toplamPuan = 9;
let toplamYorumSayisi = 1;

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

function epostaGecerliMi(eposta) {
    const desen = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return desen.test(eposta);
}

function alanDurumuAyarla(inputElementi, hataKutusu, mesaj) {
    if (mesaj) {
        inputElementi.classList.add("input-hata");
        inputElementi.classList.remove("input-gecerli");
        hataKutusu.textContent = mesaj;
    } else {
        inputElementi.classList.remove("input-hata");
        inputElementi.classList.add("input-gecerli");
        hataKutusu.textContent = "";
    }
}

function bildirimGoster(kutuElementi, mesaj, tur) {
    kutuElementi.textContent = mesaj;
    kutuElementi.className = "form-bildirim " + tur;
}

function karakterSayaciBagla(textareaId, sayacId, maksimum) {
    const textarea = document.querySelector(textareaId);
    const sayac = document.querySelector(sayacId);
    if (!textarea || !sayac) return;

    textarea.addEventListener("input", function () {
        const uzunluk = textarea.value.length;
        sayac.textContent = uzunluk + " / " + maksimum + " karakter";
        if (uzunluk >= maksimum - 20) {
            sayac.classList.add("sinir-yakin");
        } else {
            sayac.classList.remove("sinir-yakin");
        }
    });
}

function formSinirlariniTemizle(form) {
    const alanlar = form.querySelectorAll("input, textarea");
    alanlar.forEach(function (alan) {
        alan.classList.remove("input-hata", "input-gecerli");
    });
    const uyarilar = form.querySelectorAll(".alan-uyari");
    uyarilar.forEach(function (uyari) {
        uyari.textContent = "";
    });
    const sayaclar = form.querySelectorAll(".karakter-sayaci");
    sayaclar.forEach(function (sayac) {
        sayac.classList.remove("sinir-yakin");
        if (sayac.id === "iletisimMesajSayac") {
            sayac.textContent = "0 / 300 karakter";
        } else if (sayac.id === "yorumSayac") {
            sayac.textContent = "0 / 200 karakter";
        }
    });
}

function iletisimAdDogrula() {
    const input = document.querySelector("#iletisimAd");
    const hata = document.querySelector("#iletisimAdHata");
    const deger = input.value.trim();

    if (deger.length === 0) {
        alanDurumuAyarla(input, hata, "Ad Soyad alanı boş bırakılamaz.");
        return false;
    }
    if (deger.length < 3) {
        alanDurumuAyarla(input, hata, "Ad Soyad en az 3 karakter olmalıdır.");
        return false;
    }
    alanDurumuAyarla(input, hata, "");
    return true;
}

function iletisimEpostaDogrula() {
    const input = document.querySelector("#iletisimEposta");
    const hata = document.querySelector("#iletisimEpostaHata");
    const deger = input.value.trim();

    if (deger.length === 0) {
        alanDurumuAyarla(input, hata, "E-posta alanı boş bırakılamaz.");
        return false;
    }
    if (!epostaGecerliMi(deger)) {
        alanDurumuAyarla(input, hata, "Geçerli bir e-posta adresi giriniz (örnek: isim@alanadi.com).");
        return false;
    }
    alanDurumuAyarla(input, hata, "");
    return true;
}

function iletisimMesajDogrula() {
    const input = document.querySelector("#iletisimMesaj");
    const hata = document.querySelector("#iletisimMesajHata");
    const deger = input.value.trim();

    if (deger.length === 0) {
        alanDurumuAyarla(input, hata, "Mesaj alanı boş bırakılamaz.");
        return false;
    }
    if (deger.length < 10) {
        alanDurumuAyarla(input, hata, "Mesajınız en az 10 karakter uzunluğunda olmalıdır.");
        return false;
    }
    alanDurumuAyarla(input, hata, "");
    return true;
}

function iletisimFormuKontrol(olay) {
    olay.preventDefault();

    const form = olay.target;
    const bildirimKutusu = form.querySelector(".form-bildirim");

    const adTamam = iletisimAdDogrula();
    const epostaTamam = iletisimEpostaDogrula();
    const mesajTamam = iletisimMesajDogrula();

    if (!adTamam || !epostaTamam || !mesajTamam) {
        bildirimGoster(bildirimKutusu, "Lütfen kırmızı ile işaretlenen hatalı alanları düzeltiniz.", "hata");
        return;
    }

    const ad = document.querySelector("#iletisimAd").value.trim();
    const konu = document.querySelector("#iletisimKonu").value;

    bildirimGoster(bildirimKutusu, "Teşekkürler " + ad + "! '" + konu + "' konulu mesajınız başarıyla gönderildi.", "basari");
    form.reset();
    formSinirlariniTemizle(form);
}

function tarifAdDogrula() {
    const input = document.querySelector("#adSoyad");
    const hata = document.querySelector("#adSoyadHata");
    const deger = input.value.trim();

    if (deger.length < 3) {
        alanDurumuAyarla(input, hata, "Ad Soyad en az 3 karakter olmalıdır.");
        return false;
    }
    alanDurumuAyarla(input, hata, "");
    return true;
}

function tarifEpostaDogrula() {
    const input = document.querySelector("#eposta");
    const hata = document.querySelector("#epostaHata");
    const deger = input.value.trim();

    if (!epostaGecerliMi(deger)) {
        alanDurumuAyarla(input, hata, "Geçerli bir e-posta adresi giriniz.");
        return false;
    }
    alanDurumuAyarla(input, hata, "");
    return true;
}

function tarifPuanDogrula() {
    const input = document.querySelector("#puan");
    const hata = document.querySelector("#puanHata");
    const puan = Number(input.value);

    if (input.value.trim() === "" || isNaN(puan) || puan < 1 || puan > 10) {
        alanDurumuAyarla(input, hata, "Puan 1 ile 10 arasında bir sayı olmalıdır.");
        return false;
    }
    alanDurumuAyarla(input, hata, "");
    return true;
}

function tarifYorumDogrula() {
    const input = document.querySelector("#yorum");
    const hata = document.querySelector("#yorumHata");
    const deger = input.value.trim();

    if (deger.length < 5) {
        alanDurumuAyarla(input, hata, "Lütfen en az 5 karakterlik bir pişirme yorumu yazınız.");
        return false;
    }
    alanDurumuAyarla(input, hata, "");
    return true;
}

function yeniYorumKartiEkle(ad, puan, zorluk, yorumMetni) {
    const yorumListesi = document.querySelector("#yorumListesi");
    if (!yorumListesi) return;

    const kart = document.createElement("article");
    kart.className = "yorum-karti";

    const ustBilgi = document.createElement("div");
    ustBilgi.className = "yorum-ust";

    const isimBaslik = document.createElement("strong");
    isimBaslik.textContent = ad;

    const rozet = document.createElement("span");
    rozet.className = "yorum-rozet";
    rozet.textContent = "Puan: " + puan + "/10 · Zorluk: " + zorluk;

    const paragraf = document.createElement("p");
    paragraf.textContent = yorumMetni;

    ustBilgi.appendChild(isimBaslik);
    ustBilgi.appendChild(rozet);
    kart.appendChild(ustBilgi);
    kart.appendChild(paragraf);

    yorumListesi.prepend(kart);

    toplamYorumSayisi += 1;
    toplamPuan += puan;
    const ortalama = (toplamPuan / toplamYorumSayisi).toFixed(1);

    document.querySelector("#yorumSayisi").textContent = toplamYorumSayisi;
    document.querySelector("#ortalamaPuan").textContent = ortalama;
}

function tarifFormuKontrol(olay) {
    olay.preventDefault();

    const form = olay.target;
    const bildirimKutusu = form.querySelector(".form-bildirim");

    const adTamam = tarifAdDogrula();
    const epostaTamam = tarifEpostaDogrula();
    const puanTamam = tarifPuanDogrula();
    const yorumTamam = tarifYorumDogrula();

    if (!adTamam || !epostaTamam || !puanTamam || !yorumTamam) {
        bildirimGoster(bildirimKutusu, "Lütfen formdaki eksik veya hatalı alanları düzeltiniz.", "hata");
        return;
    }

    const ad = document.querySelector("#adSoyad").value.trim();
    const puan = Number(document.querySelector("#puan").value);
    const zorluk = document.querySelector("#zorluk").value;
    const yorumMetni = document.querySelector("#yorum").value.trim();

    yeniYorumKartiEkle(ad, puan, zorluk, yorumMetni);
    bildirimGoster(bildirimKutusu, "Teşekkürler " + ad + "! Değerlendirmeniz aşağıya eklendi ve bülten kaydınız alındı.", "basari");

    form.reset();
    formSinirlariniTemizle(form);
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

    const iletisimFormu = document.querySelector("#iletisimFormu");
    if (iletisimFormu) {
        document.querySelector("#iletisimAd").addEventListener("blur", iletisimAdDogrula);
        document.querySelector("#iletisimEposta").addEventListener("blur", iletisimEpostaDogrula);
        document.querySelector("#iletisimMesaj").addEventListener("blur", iletisimMesajDogrula);
        karakterSayaciBagla("#iletisimMesaj", "#iletisimMesajSayac", 300);
        iletisimFormu.addEventListener("submit", iletisimFormuKontrol);
    }

    const tarifFormu = document.querySelector("#tarifFormu");
    if (tarifFormu) {
        document.querySelector("#adSoyad").addEventListener("blur", tarifAdDogrula);
        document.querySelector("#eposta").addEventListener("blur", tarifEpostaDogrula);
        document.querySelector("#puan").addEventListener("blur", tarifPuanDogrula);
        document.querySelector("#yorum").addEventListener("blur", tarifYorumDogrula);
        karakterSayaciBagla("#yorum", "#yorumSayac", 200);
        tarifFormu.addEventListener("submit", tarifFormuKontrol);
    }
}

document.addEventListener("DOMContentLoaded", sayfaBaslat);