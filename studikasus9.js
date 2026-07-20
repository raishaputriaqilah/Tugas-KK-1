const produk = [
"Laptop",
"Mouse",
"Keyboard",
"Monitor",
"Flashdisk"
];

const harga = [
7000000,
150000,
350000,
1800000,
120000
];

for (let i = 0; i <produk.length; i++) {
    const namaproduk = produk[i];
    const hargaproduk = harga[i];
    let kategori = "";  

    if (hargaproduk >= 1000000) {
    kategori = "produk mahal";
    } else {
    kategori = "produk murah";
    }
    console.log(`harga ${namaproduk} : Rp${hargaproduk} -> ${kategori}`);
}