// JavaScript utama WILDORA

console.log("WILDORA berhasil dijalankan!");

// MUSIK BERANDA
const backsound = document.getElementById("backsound");

if (backsound) {
    backsound.volume = 1;

    const posisiMusik = sessionStorage.getItem("posisiMusik");
    const musikAktif = sessionStorage.getItem("musikAktif");

    // Lanjutkan musik dari posisi welcome
    backsound.addEventListener("loadedmetadata", async function () {
        if (posisiMusik !== null) {
            backsound.currentTime = Number(posisiMusik);
        }

        // Putar musik jika sebelumnya aktif
        if (musikAktif === "true") {
            try {
                await backsound.play();
            } catch (error) {
                console.log("Musik perlu diputar ulang melalui interaksi pengguna.");
            }
        }
    });
}