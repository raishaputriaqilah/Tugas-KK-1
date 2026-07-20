const nilai = [80, 95, 70, 88, 100, 65];

let nilaitertinggi = nilai [0];
let nilaiterrendah = nilai [0];

for (let i = 0; i < nilai.length; i++) {

    if (nilai[i] > nilaitertinggi) {
        nilaitertinggi = nilai[i];
    }
    if (nilai[i] < nilaiterrendah) {
        nilaiterrendah = nilai[i];
    }
}

console.log(`nilai tertinggi : ${nilaitertinggi}`);
console.log(`nilai terendah : ${nilaiterrendah}`);