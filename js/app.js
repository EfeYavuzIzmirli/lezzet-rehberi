const FAVORILER_ANAHTAR = "lezzetRehberiFavoriler";
const YORUMLAR_ANAHTAR = "lezzetRehberiYorumlar";
const DURUM_ANAHTAR = "lezzetRehberiDurumHafta8";
const TARIFLER_ANAHTAR = "lezzetRehberiTariflerCRUD";

const VARSAYILAN_YORUMLAR = [
    {
        id: "varsayilan-1",
        ad: "Kuzey Özkan",
        puan: 9,
        zorluk: "Kolay",
        yorumMetni: "Kremayı biraz sarımsak ve karabiberle ısıtınca lezzeti katlandı, çok pratik bir tarif.",
        silinebilir: false
    }
];

const VARSAYILAN_DURUM = {
    kategori: "tumu",
    arama: "",
    sadeceFavoriler: false,
    porsiyon: 1
};

const VARSAYILAN_TARIFLER = [
    {
        id: "crud-1",
        ad: "Fırında Kremalı Makarna",
        kategori: "Ana Yemek",
        sure: 25,
        porsiyon: 2,
        malzemeler: "makarna, krema, kaşar peyniri",
        yapilis: "Haşlanan makarnayı kremayla karıştırıp kaşarla fırınlayın."
    },
    {
        id: "crud-2",
        ad: "Klasik Mercimek Çorbası",
        kategori: "Çorbalar",
        sure: 20,
        porsiyon: 4,
        malzemeler: "kırmızı mercimek, soğan, havuç, tereyağı",
        yapilis: "Sebzeleri haşlayıp blenderdan geçirin, sos ekleyin."
    }
];

let durum = { ...VARSAYILAN_DURUM };

function durumYukle() {
    const kayitli = localStorage.getItem(DURUM_ANAHTAR);
    if (!kayitli) {
        durum = { ...VARSAYILAN_DURUM };
        return;
    }
    try {
        const parsed = JSON.parse(kayitli);
        durum = { ...VARSAYILAN_DURUM, ...parsed };
    } catch {
        durum = { ...VARSAYILAN_DURUM };
    }
}

function durumKaydet() {
    localStorage.setItem(DURUM_ANAHTAR, JSON.stringify(durum));
}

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

function favorileriGetir() {
    const kayitli = localStorage.getItem(FAVORILER_ANAHTAR);
    return kayitli ? JSON.parse(kayitli) : [];
}

function favorileriKaydet(favoriListesi) {
    localStorage.setItem(FAVORILER_ANAHTAR, JSON.stringify(favoriListesi));
}

function favoriArayuzunuGuncelle() {
    const favoriler = favorileriGetir();
    const favoriButonlari = document.querySelectorAll(".favori-btn");
    const sayacElementi = document.querySelector("#favoriSayaci");

    if (sayacElementi) {
        sayacElementi.textContent = favoriler.length;
    }

    favoriButonlari.forEach(function (buton) {
        const tarifId = buton.dataset.tarifId;
        if (favoriler.includes(tarifId)) {
            buton.classList.add("favori-aktif");
            buton.textContent = "♥ Favorilerde";
        } else {
            buton.classList.remove("favori-aktif");
            buton.textContent = "♡ Favori";
        }
    });
}

function favoriEkleCikar(tarifId) {
    let favoriler = favorileriGetir();

    if (favoriler.includes(tarifId)) {
        favoriler = favoriler.filter(function (id) {
            return id !== tarifId;
        });
    } else {
        favoriler.push(tarifId);
    }

    favorileriKaydet(favoriler);
    favoriArayuzunuGuncelle();
    tarifleriFiltrele();
}

function filtreButonArayuzunuSenkronizeEt() {
    const filtreButonlari = document.querySelectorAll(".filtre-btn");
    filtreButonlari.forEach(function (buton) {
        const aktifMi = buton.dataset.kategori === durum.kategori;
        buton.classList.toggle("aktif-filtre", aktifMi);
    });

    const favoriFiltreBtn = document.querySelector("#favoriFiltreBtn");
    if (favoriFiltreBtn) {
        favoriFiltreBtn.classList.toggle("aktif-filtre", Boolean(durum.sadeceFavoriler));
    }

    const aramaInput = document.querySelector("#tarifArama");
    if (aramaInput && aramaInput.value !== durum.arama) {
        aramaInput.value = durum.arama;
    }
}

function tarifleriFiltrele() {
    const aramaInput = document.querySelector("#tarifArama");
    const kartlar = document.querySelectorAll(".tarif-karti");
    const sonucYokKutusu = document.querySelector("#sonucYokMesaji");

    if (!kartlar.length) return;

    const arananMetin = aramaInput ? aramaInput.value.trim().toLowerCase() : "";
    durum.arama = aramaInput ? aramaInput.value : "";
    durumKaydet();

    const favoriler = favorileriGetir();
    let gorunenSayisi = 0;

    kartlar.forEach(function (kart) {
        const kartKategori = kart.dataset.kategori;
        const kartId = kart.dataset.id;
        const kartIcerik = kart.textContent.toLowerCase();

        const kategoriUygun = durum.kategori === "tumu" || kartKategori === durum.kategori;
        const aramaUygun = arananMetin === "" || kartIcerik.includes(arananMetin);
        const favoriUygun = !durum.sadeceFavoriler || favoriler.includes(kartId);

        if (kategoriUygun && aramaUygun && favoriUygun) {
            kart.classList.remove("gizli");
            gorunenSayisi += 1;
        } else {
            kart.classList.add("gizli");
        }
    });

    if (sonucYokKutusu) {
        if (gorunenSayisi === 0) {
            sonucYokKutusu.classList.remove("gizli");
        } else {
            sonucYokKutusu.classList.add("gizli");
        }
    }
}

function porsiyonOlceginiUygula(carpan) {
    const carpanSayi = Number(carpan) || 1;
    durum.porsiyon = carpanSayi;
    durumKaydet();

    const secici = document.querySelector("#porsiyonSecici");
    if (secici) secici.value = String(carpanSayi);

    const bilgi = document.querySelector("#porsiyonBilgi");
    if (bilgi) bilgi.textContent = carpanSayi + "x Ölçek";

    const malzemeOgeleri = document.querySelectorAll("#malzemeListesi li[data-miktar]");
    malzemeOgeleri.forEach(function (li) {
        const temel = Number(li.dataset.miktar);
        const birim = li.dataset.birim;
        const yeniMiktar = temel * carpanSayi;
        li.textContent = yeniMiktar + " " + birim;
    });

    const tabloHucreleri = document.querySelectorAll("td[data-tablo-deger]");
    tabloHucreleri.forEach(function (td) {
        const temel = Number(td.dataset.tabloDeger);
        const birim = td.dataset.tabloBirim;
        td.textContent = (temel * carpanSayi) + " " + birim;
    });
}

function okumaCubuguVeYukariButonuBaslat() {
    const cubuk = document.querySelector("#okumaCubugu");
    const yukariBtn = document.querySelector("#yukariCikBtn");

    function guncelle() {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const yukseklik = document.documentElement.scrollHeight - window.innerHeight;
        const oran = yukseklik > 0 ? Math.min(100, Math.max(0, (scrollTop / yukseklik) * 100)) : 0;

        if (cubuk) {
            cubuk.style.width = oran.toFixed(1) + "%";
        }
        if (yukariBtn) {
            yukariBtn.classList.toggle("gorunur", scrollTop > 220);
        }
    }

    window.addEventListener("scroll", guncelle, { passive: true });
    guncelle();

    if (yukariBtn) {
        yukariBtn.addEventListener("click", function () {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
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

function yorumlariGetir() {
    const kayitli = localStorage.getItem(YORUMLAR_ANAHTAR);
    if (!kayitli) {
        localStorage.setItem(YORUMLAR_ANAHTAR, JSON.stringify(VARSAYILAN_YORUMLAR));
        return VARSAYILAN_YORUMLAR;
    }
    return JSON.parse(kayitli);
}

function yorumlariKaydet(yorumListesi) {
    localStorage.setItem(YORUMLAR_ANAHTAR, JSON.stringify(yorumListesi));
}

function yorumSil(yorumId) {
    let yorumlar = yorumlariGetir();
    yorumlar = yorumlar.filter(function (item) {
        return item.id !== yorumId;
    });
    yorumlariKaydet(yorumlar);
    yorumlariEkranaCiz();
}

function yorumlariEkranaCiz() {
    const yorumListesiKutusu = document.querySelector("#yorumListesi");
    const sayiElementi = document.querySelector("#yorumSayisi");
    const ortalamaElementi = document.querySelector("#ortalamaPuan");

    if (!yorumListesiKutusu) return;

    const yorumlar = yorumlariGetir();
    yorumListesiKutusu.innerHTML = "";

    let toplam = 0;

    yorumlar.forEach(function (yorumObj) {
        toplam += Number(yorumObj.puan);

        const kart = document.createElement("article");
        kart.className = "yorum-karti";

        const ustBilgi = document.createElement("div");
        ustBilgi.className = "yorum-ust";

        const isimBaslik = document.createElement("strong");
        isimBaslik.textContent = yorumObj.ad;

        const sagGrup = document.createElement("div");
        sagGrup.className = "yorum-sag-grup";

        const rozet = document.createElement("span");
        rozet.className = "yorum-rozet";
        rozet.textContent = "Puan: " + yorumObj.puan + "/10 · Zorluk: " + yorumObj.zorluk;

        sagGrup.appendChild(rozet);

        if (yorumObj.silinebilir) {
            const silBtn = document.createElement("button");
            silBtn.type = "button";
            silBtn.className = "yorum-sil-btn";
            silBtn.textContent = "Sil";
            silBtn.addEventListener("click", function () {
                yorumSil(yorumObj.id);
            });
            sagGrup.appendChild(silBtn);
        }

        const paragraf = document.createElement("p");
        paragraf.textContent = yorumObj.yorumMetni;

        ustBilgi.appendChild(isimBaslik);
        ustBilgi.appendChild(sagGrup);
        kart.appendChild(ustBilgi);
        kart.appendChild(paragraf);

        yorumListesiKutusu.appendChild(kart);
    });

    const ortalama = yorumlar.length > 0 ? (toplam / yorumlar.length).toFixed(1) : "0.0";
    if (sayiElementi) sayiElementi.textContent = yorumlar.length;
    if (ortalamaElementi) ortalamaElementi.textContent = ortalama;
}

function yeniYorumKartiEkle(ad, puan, zorluk, yorumMetni) {
    const yorumlar = yorumlariGetir();
    const yeniYorum = {
        id: "yorum-" + Date.now(),
        ad: ad,
        puan: puan,
        zorluk: zorluk,
        yorumMetni: yorumMetni,
        silinebilir: true
    };
    yorumlar.unshift(yeniYorum);
    yorumlariKaydet(yorumlar);
    yorumlariEkranaCiz();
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
    bildirimGoster(bildirimKutusu, "Teşekkürler " + ad + "! Değerlendirmeniz tarayıcı hafızasına kaydedildi.", "basari");

    form.reset();
    formSinirlariniTemizle(form);
}

function crudTarifleriGetir() {
    const kayitli = localStorage.getItem(TARIFLER_ANAHTAR);
    if (!kayitli) {
        localStorage.setItem(TARIFLER_ANAHTAR, JSON.stringify(VARSAYILAN_TARIFLER));
        return [...VARSAYILAN_TARIFLER];
    }
    try {
        return JSON.parse(kayitli);
    } catch {
        return [...VARSAYILAN_TARIFLER];
    }
}

function crudTarifleriKaydet(liste) {
    localStorage.setItem(TARIFLER_ANAHTAR, JSON.stringify(liste));
}

function crudOzetGuncelle(liste) {
    const toplamEl = document.querySelector("#toplamTarifSayisi");
    const sureEl = document.querySelector("#ortalamaSureDegeri");
    const favEl = document.querySelector("#favoriOzetSayisi");

    if (toplamEl) toplamEl.textContent = liste.length;
    if (sureEl) {
        const ort = liste.length
            ? Math.round(liste.reduce((acc, t) => acc + Number(t.sure || 0), 0) / liste.length)
            : 0;
        sureEl.textContent = ort + " dk";
    }
    if (favEl) {
        const favs = favorileriGetir();
        favEl.textContent = favs.length;
    }
}

function crudTablosunuCiz() {
    const tbody = document.querySelector("#tarifTabloGovdesi");
    if (!tbody) return;

    const liste = crudTarifleriGetir();
    tbody.innerHTML = "";

    liste.forEach(function (tarif) {
        const tr = document.createElement("tr");
        tr.innerHTML =
            "<td>" + tarif.ad + "</td>" +
            "<td>" + tarif.kategori + "</td>" +
            "<td>" + tarif.sure + " dk</td>" +
            "<td>" + tarif.porsiyon + "</td>" +
            "<td>" + (tarif.malzemeler || "-") + "</td>" +
            "<td>" +
                "<button type='button' class='tablo-duzenle-btn' data-id='" + tarif.id + "'>Düzenle</button>" +
                "<button type='button' class='tablo-sil-btn' data-id='" + tarif.id + "'>Sil</button>" +
            "</td>";
        tbody.appendChild(tr);
    });

    crudOzetGuncelle(liste);
}

function tarifYonetimiBaslat() {
    const form = document.querySelector("#tarifYonetimFormu");
    const tbody = document.querySelector("#tarifTabloGovdesi");
    if (!form || !tbody) return;

    const idInput = document.querySelector("#duzenlenenTarifId");
    const adInput = document.querySelector("#tarifAdiInput");
    const katInput = document.querySelector("#tarifKategoriInput");
    const sureInput = document.querySelector("#tarifSureInput");
    const porsiyonInput = document.querySelector("#tarifPorsiyonInput");
    const malzemeInput = document.querySelector("#tarifMalzemelerInput");
    const yapilisInput = document.querySelector("#tarifYapilisInput");
    const baslikEl = document.querySelector("#crudFormBaslik");
    const iptalBtn = document.querySelector("#tarifIptalBtn");
    const bildirim = form.querySelector(".form-bildirim");

    function formuSifirla() {
        form.reset();
        idInput.value = "";
        baslikEl.textContent = "Yeni Tarif Ekle";
        iptalBtn.classList.add("gizli");
    }

    form.addEventListener("submit", function (e) {
        e.preventDefault();
        const ad = adInput.value.trim();
        const sure = Number(sureInput.value);

        if (ad.length < 2 || isNaN(sure) || sure < 1) {
            bildirimGoster(bildirim, "Lütfen geçerli bir tarif adı ve süre girin.", "hata");
            return;
        }

        let liste = crudTarifleriGetir();
        const duzenlenenId = idInput.value;

        if (duzenlenenId) {
            liste = liste.map(function (item) {
                if (item.id === duzenlenenId) {
                    return {
                        ...item,
                        ad: ad,
                        kategori: katInput.value,
                        sure: sure,
                        porsiyon: Number(porsiyonInput.value) || 1,
                        malzemeler: malzemeInput.value.trim(),
                        yapilis: yapilisInput.value.trim()
                    };
                }
                return item;
            });
            bildirimGoster(bildirim, "Tarif güncellendi.", "basari");
        } else {
            liste.unshift({
                id: "crud-" + Date.now(),
                ad: ad,
                kategori: katInput.value,
                sure: sure,
                porsiyon: Number(porsiyonInput.value) || 1,
                malzemeler: malzemeInput.value.trim(),
                yapilis: yapilisInput.value.trim()
            });
            bildirimGoster(bildirim, "Yeni tarif eklendi.", "basari");
        }

        crudTarifleriKaydet(liste);
        crudTablosunuCiz();
        formuSifirla();
    });

    iptalBtn.addEventListener("click", formuSifirla);

    tbody.addEventListener("click", function (e) {
        const hedef = e.target;
        const id = hedef.dataset.id;
        if (!id) return;

        let liste = crudTarifleriGetir();

        if (hedef.classList.contains("tablo-sil-btn")) {
            liste = liste.filter((item) => item.id !== id);
            crudTarifleriKaydet(liste);
            crudTablosunuCiz();
            bildirimGoster(bildirim, "Tarif silindi.", "basari");
        } else if (hedef.classList.contains("tablo-duzenle-btn")) {
            const kayit = liste.find((item) => item.id === id);
            if (!kayit) return;
            idInput.value = kayit.id;
            adInput.value = kayit.ad;
            katInput.value = kayit.kategori;
            sureInput.value = kayit.sure;
            porsiyonInput.value = kayit.porsiyon;
            malzemeInput.value = kayit.malzemeler || "";
            yapilisInput.value = kayit.yapilis || "";
            baslikEl.textContent = "Tarifi Güncelle";
            iptalBtn.classList.remove("gizli");
        }
    });

    crudTablosunuCiz();
}

function sayfaBaslat() {
    durumYukle();
    okumaCubuguVeYukariButonuBaslat();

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

    const favoriButonlari = document.querySelectorAll(".favori-btn");
    if (favoriButonlari.length) {
        favoriArayuzunuGuncelle();
        favoriButonlari.forEach(function (buton) {
            buton.addEventListener("click", function () {
                favoriEkleCikar(buton.dataset.tarifId);
            });
        });
    }

    const aramaInput = document.querySelector("#tarifArama");
    if (aramaInput) {
        aramaInput.addEventListener("input", tarifleriFiltrele);
        aramaInput.addEventListener("keydown", function (olay) {
            if (olay.key === "Escape") {
                aramaInput.value = "";
                tarifleriFiltrele();
            }
        });
    }

    const filtreButonlari = document.querySelectorAll(".filtre-btn");
    filtreButonlari.forEach(function (buton) {
        buton.addEventListener("click", function () {
            durum.kategori = buton.dataset.kategori;
            filtreButonArayuzunuSenkronizeEt();
            tarifleriFiltrele();
        });
    });

    const favoriFiltreBtn = document.querySelector("#favoriFiltreBtn");
    if (favoriFiltreBtn) {
        favoriFiltreBtn.addEventListener("click", function () {
            durum.sadeceFavoriler = !durum.sadeceFavoriler;
            filtreButonArayuzunuSenkronizeEt();
            tarifleriFiltrele();
        });
    }

    const filtreSifirlaBtn = document.querySelector("#filtreSifirlaBtn");
    if (filtreSifirlaBtn) {
        filtreSifirlaBtn.addEventListener("click", function () {
            durum.kategori = "tumu";
            durum.arama = "";
            durum.sadeceFavoriler = false;
            filtreButonArayuzunuSenkronizeEt();
            tarifleriFiltrele();
        });
    }

    if (document.querySelector("#tarifKartListesi")) {
        filtreButonArayuzunuSenkronizeEt();
        tarifleriFiltrele();
    }

    const porsiyonSecici = document.querySelector("#porsiyonSecici");
    if (porsiyonSecici) {
        porsiyonOlceginiUygula(durum.porsiyon);
        porsiyonSecici.addEventListener("change", function () {
            porsiyonOlceginiUygula(porsiyonSecici.value);
        });
    }

    const verileriSifirlaBtn = document.querySelector("#verileriSifirlaBtn");
    if (verileriSifirlaBtn) {
        verileriSifirlaBtn.addEventListener("click", function () {
            localStorage.removeItem(FAVORILER_ANAHTAR);
            localStorage.removeItem(YORUMLAR_ANAHTAR);
            localStorage.removeItem(DURUM_ANAHTAR);
            localStorage.removeItem(TARIFLER_ANAHTAR);
            durum = { ...VARSAYILAN_DURUM };
            porsiyonOlceginiUygula(1);
            yorumlariEkranaCiz();
            crudTablosunuCiz();
            const form = document.querySelector("#tarifFormu");
            if (form) {
                const bildirimKutusu = form.querySelector(".form-bildirim");
                if (bildirimKutusu) {
                    bildirimGoster(bildirimKutusu, "Yerel veriler sıfırlandı ve varsayılan duruma dönüldü.", "basari");
                }
            }
        });
    }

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
        yorumlariEkranaCiz();
        document.querySelector("#adSoyad").addEventListener("blur", tarifAdDogrula);
        document.querySelector("#eposta").addEventListener("blur", tarifEpostaDogrula);
        document.querySelector("#puan").addEventListener("blur", tarifPuanDogrula);
        document.querySelector("#yorum").addEventListener("blur", tarifYorumDogrula);
        karakterSayaciBagla("#yorum", "#yorumSayac", 200);
        tarifFormu.addEventListener("submit", tarifFormuKontrol);
    }

    tarifYonetimiBaslat();
}

document.addEventListener("DOMContentLoaded", sayfaBaslat);
