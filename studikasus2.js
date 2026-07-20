const nilai = [90, 75, 60, 45, 88];

let jumlahLulus = 0;
let jumlahTidakLulus = 0;

for (let i = 0; i < nilai.length; i++) {
const nilaiSiswa = nilai[i];
let status = "";
    
    if (nilaiSiswa >= 75) {
    status = "Lulus";
    jumlahLulus++;
    } else {
    status = "Tidak Lulus";
    jumlahTidakLulus++;
    }

console.log(`Siswa ke-${i + 1} : ${nilaiSiswa} -> ${status}`);
}
console.log("--------------------------------");

console.log(`Jumlah yang Lulus : ${jumlahLulus}`);
console.log(`Jumlah yang tidak Lulus : ${jumlahTidakLulus}`);