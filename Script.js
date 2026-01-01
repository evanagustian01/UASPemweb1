function tampilkanWaktu() {
    const sekarang = new Date();

    let jam = sekarang.getHours();
    let menit = sekarang.getMinutes();
    let detik = sekarang.getSeconds();

    // Biar 2 digit
    jam = jam < 10 ? "0" + jam : jam;
    menit = menit < 10 ? "0" + menit : menit;
    detik = detik < 10 ? "0" + detik : detik;

    // Penentu salam
    let salam;
    if (jam >= 5 && jam < 11) {
        salam = "Selamat Pagi";
    } else if (jam >= 11 && jam < 15) {
        salam = "Selamat Siang";
    } else if (jam >= 15 && jam < 18) {
        salam = "Selamat Sore";
    } else {
        salam = "Selamat Malam";
    }

    document.getElementById("waktu").innerHTML =
        salam + " 👋 | " + jam + ":" + menit + ":" + detik;
}

// Update setiap 1 detik
setInterval(tampilkanWaktu, 1000);

// Jalankan pertama kali
tampilkanWaktu();
