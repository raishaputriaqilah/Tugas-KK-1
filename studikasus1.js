const nama = "budi";
const umur = 20;
const hargabarang = [12000, 15000, 8000, 5000];

let totalbelanja = 0;

for (let i = 0; i < hargabarang.length ; i++) {
    totalbelanja += hargabarang[i];
}

let statusdiskon = "";
let pesanDiskon = "";

if (totalbelanja > 30000) {
    statusdiskon = "mendapat diskon";
    pesanDiskon = "selamat! anda mendapatkan diskon";
} else { 
    statusdiskon = "tidak mendapatkan diskon";
    pesanDiskon = "belanja lagi biar dapat diskon uy";
}

console.log("nama : " + nama);
console.log("umur : "+ umur);
console.log("total belanja :" + totalbelanja);
console.log("status diskon : " + statusdiskon);
console.log(pesanDiskon);
