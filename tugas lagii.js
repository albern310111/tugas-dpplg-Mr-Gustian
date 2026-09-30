<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Tugas Pak Gustian</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            background-color: #f4f6f9;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
        }
        .kartu-nilai {
            background-color: white;
            padding: 20px 30px;
            border-radius: 8px;
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
            width: 300px;
        }
        h2 {
            color: #333;
            text-align: center;
            font-size: 18px;
            margin-bottom: 20px;
        }
        .info-nilai {
            margin-bottom: 10px;
            font-size: 14px;
            color: #555;
}
        .hasil-akhir {
            margin-top: 15px;
            padding-top: 10px;
            border-top: 1px solid #ddd;
            font-size: 14px;
            font-weight: bold;
            color: #2c3e50;
        }
    </style>
</head>
<body>

    <div class="kartu-nilai">
        <h2>Tugas Pak Gustian</h2>
        <div id="info" class="info-nilai"></div>
        <div id="hasil" class="hasil-akhir"></div>
    </div>

    <script>
// Variabel nilai (diisi manual sesuai ketentuan)
        let nilaiTugas = 80;
        let nilaiUTS = 75;
        let nilaiUAS = 85;

        // Fungsi untuk menghitung rata-rata dengan bobot
        function hitungRataRata(tugas, uts, uas) {
            let bobotTugas = tugas * 0.40;
            let bobotUTS = uts * 0.30;
            let bobotUAS = uas * 0.30;
            
            return bobotTugas + bobotUTS + bobotUAS;
        }
// Hitung nilai akhir
        let rataRata = hitungRataRata(nilaiTugas, nilaiUTS, nilaiUAS);
        let predikat = "";

        // Menentukan predikat kelulusan
        if (rataRata >= 85) {
            predikat = "Sangat Baik";
        } else if (rataRata >= 75) {
            predikat = "Baik";
        } else if (rataRata >= 60) {
            predikat = "Cukup";
        } else {
            predikat = "Perlu Bimbingan";
        }

        // Tampilkan ke console
        console.log("Rata-rata: " + rataRata);
        console.log("Predikat: " + predikat);

        // Tampilkan ke halaman HTML
        document.getElementById("info").innerHTML = `
            Nilai Tugas (40%): ${nilaiTugas} <br>
            Nilai UTS (30%): ${nilaiUTS} <br>
            Nilai UAS (30%): ${nilaiUAS}
        `;
// Hitung nilai akhir
        let rataRata = hitungRataRata(nilaiTugas, nilaiUTS, nilaiUAS);
        let predikat = "";

        // Menentukan predikat kelulusan
        if (rataRata >= 85) {
            predikat = "Sangat Baik";
        } else if (rataRata >= 75) {
            predikat = "Baik";
        } else if (rataRata >= 60) {
            predikat = "Cukup";
        } else {
            predikat = "Perlu Bimbingan";
        }

        // Tampilkan ke console
        console.log("Rata-rata: " + rataRata);
        console.log("Predikat: " + predikat);

        // Tampilkan ke halaman HTML
        document.getElementById("info").innerHTML = `
            Nilai Tugas (40%): ${nilaiTugas} <br>
            Nilai UTS (30%): ${nilaiUTS} <br>
            Nilai UAS (30%): ${nilaiUAS}
        `;
document.getElementById("hasil").innerHTML = `
            Hasil Rata-rata: ${rataRata.toFixed(2)} <br>
            Predikat: ${predikat}
        `;
    </script>

</body>
</html>
