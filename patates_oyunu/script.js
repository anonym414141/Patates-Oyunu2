// HTML elementlerini değişkenlere atıyoruz.
const anaMenuEkrani = document.getElementById('ana-menu-ekrani');
const oyunEkrani = document.getElementById('oyun-ekrani');
const ayarlarEkrani = document.getElementById('ayarlar-ekrani');
const hakkindaEkrani = document.getElementById('hakkinda-ekrani');
const patatesImg = document.getElementById('patates');
const sayacH2 = document.getElementById('sayac');

// Kostüm menüsü elementlerini tanımlıyoruz.
const kostumlerMenusu = document.getElementById('kostumler-menusu');
const kostumMenusuBaslik = document.getElementById('kostum-menusu-baslik');
const kostumlerIcerik = document.getElementById('kostumler-icerik');

// Kostüm resimlerini tanımlıyoruz.
const kostumResimleri = {
    normal: document.getElementById('normal-kostum'),
    zombi: document.getElementById('zombi-kostum'),
    valorant: document.getElementById('valorant-kostum'),
    arap: document.getElementById('arap-patates-kostum'),
    pepsi: document.getElementById('pepsi-patates-kostum'),
    minecraft: document.getElementById('minecraft-kostum'),
    kratos: document.getElementById('kratos-kostum'),
    spiderman: document.getElementById('spiderman-patates-kostum'),
    sushi: document.getElementById('sushi-kostum'),
    darthVader: document.getElementById('darth-vader-kostum'),
    padisah: document.getElementById('padisah-kostum'),
    elPrimo: document.getElementById('el-primo-kostum')
};

// Otomatik tıklayıcı butonlarını tanımlıyoruz.
const otomatikTiklayici1Butonu = document.getElementById('otomatik-tiklayici-1-butonu');
const otomatikTiklayici2Butonu = document.getElementById('otomatik-tiklayici-2-butonu');
const otomatikTiklayici3Butonu = document.getElementById('otomatik-tiklayici-3-butonu');
const otomatikTiklayici4Butonu = document.getElementById('otomatik-tiklayici-4-butonu');
const otomatikTiklayici5Butonu = document.getElementById('otomatik-tiklayici-5-butonu');
const otomatikTiklayici6Butonu = document.getElementById('otomatik-tiklayici-6-butonu');

// Yükseltme butonlarını tanımlıyoruz.
const ciftTiklamaButonu = document.getElementById('cift-tiklama-butonu');
const superTiklamaButonu = document.getElementById('super-tiklama-butonu');
const autoclickerHizlandirmaButonu = document.getElementById('autoclicker-hizlandirma-butonu');

// Ses elementlerini tanımlıyoruz.
const arkaPlanMuziki = document.getElementById('arka-plan-muziki');
const muzikKontrolButonu = document.getElementById('muzik-kontrol-butonu');
const patatesSarkiSesi = document.getElementById('patates-sarkisi-sesi');
const wowSesi = document.getElementById('wow-sesi');
const sesAcKapaButonu = document.getElementById('ses-ac-kapa');

// Oyunun başlangıç değerleri.
let tiklamaSayisi = 0;
let oncekiYuzluk = 0;
let acikKostumler = {
    zombi: false, valorant: false, arap: false, pepsi: false, minecraft: false, kratos: false, spiderman: false, sushi: false, darthVader: false, padisah: false, elPrimo: false
};
let toplamTiklamaHizi = 0;
let otomatikTiklayiciInterval = null;
let muzikAcik = true;
let clickMultiplier = 1;
let additiveClickValue = 0;
let autoclickerMultiplier = 1;

// Otomatik tıklayıcı maliyetleri.
const otomatikTiklayiciMaliyetleri = {
    1: 50, 2: 250, 3: 500, 4: 1500, 5: 5000, 6: 25000
};

// Kostüm kilidi açma tıklama eşikleri
const kostumEskikleri = {
    zombi: 100, valorant: 250, arap: 500, minecraft: 750, kratos: 1500, spiderman: 2500, pepsi: 10000, sushi: 12000, darthVader: 15000, padisah: 30000, elPrimo: 35000
};

function ekraniGoster(ekran) {
    anaMenuEkrani.style.display = 'none';
    oyunEkrani.style.display = 'none';
    ayarlarEkrani.style.display = 'none';
    hakkindaEkrani.style.display = 'none';
    ekran.style.display = 'flex';
}

function sayacGuncelle() {
    sayacH2.textContent = `Tıklama: ${tiklamaSayisi}`;
    if (Math.floor(tiklamaSayisi / 100) > Math.floor(oncekiYuzluk / 100)) {
        patatesSarkiSesi.currentTime = 0;
        patatesSarkiSesi.play();
    }
    oncekiYuzluk = tiklamaSayisi;

    for (const kostum in kostumEskikleri) {
        if (tiklamaSayisi >= kostumEskikleri[kostum] && !acikKostumler[kostum]) {
            acikKostumler[kostum] = true;
            kostumResimleri[kostum].style.opacity = 1;
            kostumResimleri[kostum].style.cursor = 'pointer';
            alert(`Tebrikler! ${kostum.charAt(0).toUpperCase() + kostum.slice(1)} Patates kostümü açıldı!`);
            wowSesi.play();
        }
    }

    // Butonların etkinliğini güncelle
    otomatikTiklayici1Butonu.disabled = tiklamaSayisi < otomatikTiklayiciMaliyetleri[1];
    otomatikTiklayici2Butonu.disabled = tiklamaSayisi < otomatikTiklayiciMaliyetleri[2];
    otomatikTiklayici3Butonu.disabled = tiklamaSayisi < otomatikTiklayiciMaliyetleri[3];
    otomatikTiklayici4Butonu.disabled = tiklamaSayisi < otomatikTiklayiciMaliyetleri[4];
    otomatikTiklayici5Butonu.disabled = tiklamaSayisi < otomatikTiklayiciMaliyetleri[5];
    otomatikTiklayici6Butonu.disabled = tiklamaSayisi < otomatikTiklayiciMaliyetleri[6];

    // Yükseltme butonlarının etkinliğini güncelle
    ciftTiklamaButonu.disabled = tiklamaSayisi < 10000 || clickMultiplier > 1;
    superTiklamaButonu.disabled = tiklamaSayisi < 5000 || additiveClickValue > 0;
    autoclickerHizlandirmaButonu.disabled = tiklamaSayisi < 20000 || autoclickerMultiplier > 1;
}

function otomatikTiklamayiBaslat() {
    if (otomatikTiklayiciInterval) { clearInterval(otomatikTiklayiciInterval); }
    otomatikTiklayiciInterval = setInterval(() => {
        tiklamaSayisi += toplamTiklamaHizi * autoclickerMultiplier;
        sayacGuncelle();
    }, 1000);
}

function tumKostumleriAc() {
    for (const kostum in acikKostumler) {
        acikKostumler[kostum] = true;
        kostumResimleri[kostum].style.opacity = 1;
        kostumResimleri[kostum].style.cursor = 'pointer';
    }
}

function resetGame() {
    tiklamaSayisi = 0;
    toplamTiklamaHizi = 0;
    clickMultiplier = 1;
    additiveClickValue = 0;
    autoclickerMultiplier = 1;
    acikKostumler = {
        zombi: false, valorant: false, arap: false, pepsi: false, minecraft: false, kratos: false, spiderman: false, sushi: false, darthVader: false, padisah: false, elPrimo: false
    };

    otomatikTiklayici1Butonu.disabled = false;
    otomatikTiklayici1Butonu.textContent = "Çırak Tıklayıcı (50 Tıklama, +2/s)";
    otomatikTiklayici2Butonu.disabled = true;
    otomatikTiklayici2Butonu.textContent = "Usta Tıklayıcı (250 Tıklama, +10/s)";
    otomatikTiklayici3Butonu.disabled = true;
    otomatikTiklayici3Butonu.textContent = "Çiftçi Tıklayıcı (500 Tıklama, +25/s)";
    otomatikTiklayici4Butonu.disabled = true;
    otomatikTiklayici4Butonu.textContent = "İşçi Patates (1500 Tıklama, +100/s)";
    otomatikTiklayici5Butonu.disabled = true;
    otomatikTiklayici5Butonu.textContent = "Fabrika (5000 Tıklama, +500/s)";
    otomatikTiklayici6Butonu.disabled = true;
    otomatikTiklayici6Butonu.textContent = "İmparatorluk (25000 Tıklama, +1000/s)";

    ciftTiklamaButonu.disabled = true;
    ciftTiklamaButonu.textContent = "Çift Tıklama (10000 Tıklama)";
    superTiklamaButonu.disabled = true;
    superTiklamaButonu.textContent = "Süper Tıklama (5000 Tıklama)";
    autoclickerHizlandirmaButonu.disabled = true;
    autoclickerHizlandirmaButonu.textContent = "Otomatik Tıklama Hızlandırma (20000 Tıklama)";

    const seciliKostum = document.querySelector('.kostum-resmi.secili');
    if (seciliKostum) {
        seciliKostum.classList.remove('secili');
    }
    kostumResimleri.normal.classList.add('secili');
    patatesImg.src = 'patatesler/normal_patates.png';
    for (const kostum in kostumResimleri) {
        if (kostum !== 'normal') {
            kostumResimleri[kostum].style.opacity = 0.5;
            kostumResimleri[kostum].style.cursor = 'not-allowed';
        } else {
            kostumResimleri.normal.style.opacity = 1;
            kostumResimleri.normal.style.cursor = 'pointer';
        }
    }

    sayacGuncelle();
    clearInterval(otomatikTiklayiciInterval);
    arkaPlanMuziki.pause();
    arkaPlanMuziki.currentTime = 0;
}

// Olay dinleyicileri
document.getElementById('oyna-butonu').addEventListener('click', () => {
    resetGame();
    ekraniGoster(oyunEkrani);
    if(muzikAcik) {
        arkaPlanMuziki.play();
    }
});

document.getElementById('hileli-oyna-butonu').addEventListener('click', () => {
    tiklamaSayisi = 99999999999;
    sayacGuncelle();
    tumKostumleriAc();
    ekraniGoster(oyunEkrani);
    if(muzikAcik) {
        arkaPlanMuziki.play();
    }
});

document.getElementById('ayarlar-butonu').addEventListener('click', () => {
    ekraniGoster(ayarlarEkrani);
    sesAcKapaButonu.textContent = muzikAcik ? 'Müziği Kapat' : 'Müziği Aç';
});

document.getElementById('hakkinda-butonu').addEventListener('click', () => ekraniGoster(hakkindaEkrani));
document.getElementById('geri-don-butonu').addEventListener('click', () => {
    ekraniGoster(anaMenuEkrani);
    resetGame();
});

document.getElementById('ayarlardan-geri-don').addEventListener('click', () => ekraniGoster(anaMenuEkrani));
document.getElementById('hakkindadan-geri-don').addEventListener('click', () => ekraniGoster(anaMenuEkrani));


// Yeni kostüm menüsü açma/kapama işlevi
kostumMenusuBaslik.addEventListener('click', () => {
    if (kostumlerIcerik.style.display === 'none') {
        kostumlerIcerik.style.display = 'flex';
        kostumMenusuBaslik.textContent = 'Kostümler ▲';
    } else {
        kostumlerIcerik.style.display = 'none';
        kostumMenusuBaslik.textContent = 'Kostümler ▼';
    }
});

// Ayarlar ekranındaki ses butonu
sesAcKapaButonu.addEventListener('click', () => {
    muzikAcik = !muzikAcik;
    if (muzikAcik) {
        arkaPlanMuziki.play();
        muzikKontrolButonu.src = "patatesler/muzik_kapatma.png";
        sesAcKapaButonu.textContent = 'Müziği Kapat';
    } else {
        arkaPlanMuziki.pause();
        muzikKontrolButonu.src = "patatesler/muzik_acma.png";
        sesAcKapaButonu.textContent = 'Müziği Aç';
    }
});

// Oyun içindeki müzik butonu
muzikKontrolButonu.addEventListener('click', () => {
    muzikAcik = !muzikAcik;
    if (muzikAcik) {
        arkaPlanMuziki.play();
        muzikKontrolButonu.src = "patatesler/muzik_kapatma.png";
    } else {
        arkaPlanMuziki.pause();
        muzikKontrolButonu.src = "patatesler/muzik_acma.png";
    }
});

// Patatese tıklandığında
patatesImg.addEventListener('click', () => {
    tiklamaSayisi += (1 * clickMultiplier) + additiveClickValue;
    sayacGuncelle();
});

// Yükseltmelerin işlevleri
ciftTiklamaButonu.addEventListener('click', () => {
    if (tiklamaSayisi >= 10000) {
        tiklamaSayisi -= 10000;
        clickMultiplier = 2;
        sayacGuncelle();
        ciftTiklamaButonu.disabled = true;
        ciftTiklamaButonu.textContent = "Alındı! (x2)";
        alert("Tebrikler, artık her tıklamanız 2 kat sayılıyor!");
    } else {
        alert("Yeterli tıklamanız yok! (Maliyet: 10000)");
    }
});

superTiklamaButonu.addEventListener('click', () => {
    if (tiklamaSayisi >= 5000) {
        tiklamaSayisi -= 5000;
        additiveClickValue += 1;
        sayacGuncelle();
        superTiklamaButonu.disabled = true;
        superTiklamaButonu.textContent = "Alındı! (+1)";
        alert("Tebrikler, artık her tıklamanız +1 ekstra tıklama kazandırıyor!");
    } else {
        alert("Yeterli tıklamanız yok! (Maliyet: 5000)");
    }
});

autoclickerHizlandirmaButonu.addEventListener('click', () => {
    if (tiklamaSayisi >= 20000) {
        tiklamaSayisi -= 20000;
        autoclickerMultiplier = 2;
        sayacGuncelle();
        autoclickerHizlandirmaButonu.disabled = true;
        autoclickerHizlandirmaButonu.textContent = "Alındı! (x2)";
        otomatikTiklamayiBaslat();
        alert("Tebrikler, tüm otomatik tıklayıcıların hızı 2 katına çıktı!");
    } else {
        alert("Yeterli tıklamanız yok! (Maliyet: 20000)");
    }
});

// Otomatik tıklayıcı butonları
otomatikTiklayici1Butonu.addEventListener('click', () => {
    if (tiklamaSayisi >= otomatikTiklayiciMaliyetleri[1]) {
        tiklamaSayisi -= otomatikTiklayiciMaliyetleri[1];
        toplamTiklamaHizi += 2;
        sayacGuncelle();
        otomatikTiklayici1Butonu.disabled = true;
        otomatikTiklayici1Butonu.textContent = "Alındı! (+2/s)";
        otomatikTiklamayiBaslat();
    } else { alert(`Yeterli tıklamanız yok! (Maliyet: ${otomatikTiklayiciMaliyetleri[1]})`); }
});

otomatikTiklayici2Butonu.addEventListener('click', () => {
    if (tiklamaSayisi >= otomatikTiklayiciMaliyetleri[2]) {
        tiklamaSayisi -= otomatikTiklayiciMaliyetleri[2];
        toplamTiklamaHizi += 10;
        sayacGuncelle();
        otomatikTiklayici2Butonu.disabled = true;
        otomatikTiklayici2Butonu.textContent = "Alındı! (+10/s)";
        otomatikTiklamayiBaslat();
    } else { alert(`Yeterli tıklamanız yok! (Maliyet: ${otomatikTiklayiciMaliyetleri[2]})`); }
});

otomatikTiklayici3Butonu.addEventListener('click', () => {
    if (tiklamaSayisi >= otomatikTiklayiciMaliyetleri[3]) {
        tiklamaSayisi -= otomatikTiklayiciMaliyetleri[3];
        toplamTiklamaHizi += 25;
        sayacGuncelle();
        otomatikTiklayici3Butonu.disabled = true;
        otomatikTiklayici3Butonu.textContent = "Alındı! (+25/s)";
        otomatikTiklamayiBaslat();
    } else { alert(`Yeterli tıklamanız yok! (Maliyet: ${otomatikTiklayiciMaliyetleri[3]})`); }
});

otomatikTiklayici4Butonu.addEventListener('click', () => {
    if (tiklamaSayisi >= otomatikTiklayiciMaliyetleri[4]) {
        tiklamaSayisi -= otomatikTiklayiciMaliyetleri[4];
        toplamTiklamaHizi += 100;
        sayacGuncelle();
        otomatikTiklayici4Butonu.disabled = true;
        otomatikTiklayici4Butonu.textContent = "Alındı! (+100/s)";
        otomatikTiklamayiBaslat();
    } else { alert(`Yeterli tıklamanız yok! (Maliyet: ${otomatikTiklayiciMaliyetleri[4]})`); }
});

otomatikTiklayici5Butonu.addEventListener('click', () => {
    if (tiklamaSayisi >= otomatikTiklayiciMaliyetleri[5]) {
        tiklamaSayisi -= otomatikTiklayiciMaliyetleri[5];
        toplamTiklamaHizi += 500;
        sayacGuncelle();
        otomatikTiklayici5Butonu.disabled = true;
        otomatikTiklayici5Butonu.textContent = "Alındı! (+500/s)";
        otomatikTiklamayiBaslat();
    } else { alert(`Yeterli tıklamanız yok! (Maliyet: ${otomatikTiklayiciMaliyetleri[5]})`); }
});

otomatikTiklayici6Butonu.addEventListener('click', () => {
    if (tiklamaSayisi >= otomatikTiklayiciMaliyetleri[6]) {
        tiklamaSayisi -= otomatikTiklayiciMaliyetleri[6];
        toplamTiklamaHizi += 1000;
        sayacGuncelle();
        otomatikTiklayici6Butonu.disabled = true;
        otomatikTiklayici6Butonu.textContent = "Alındı! (+1000/s)";
        otomatikTiklamayiBaslat();
    } else { alert(`Yeterli tıklamanız yok! (Maliyet: ${otomatikTiklayiciMaliyetleri[6]})`); }
});

// Kostüm seçme işlevleri
for (const kostum in kostumResimleri) {
    kostumResimleri[kostum].addEventListener('click', () => {
        if (kostum === 'normal' || acikKostumler[kostum]) {
            patatesImg.src = kostumResimleri[kostum].src;
            const currentSecili = document.querySelector('.kostum-resmi.secili');
            if (currentSecili) {
                currentSecili.classList.remove('secili');
            }
            kostumResimleri[kostum].classList.add('secili');
        } else {
            alert(`Bu kostümü kullanmak için ${kostumEskikleri[kostum]} tıklamaya ulaşmanız gerekiyor.`);
        }
    });
}