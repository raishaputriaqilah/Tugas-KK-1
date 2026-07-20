const menu = [
10000,
25000,
18000,
12000,
50000
];

for (let i = 0; i < menu.length; i++) {
    const hargamenu = menu[i];
    let kategori = "";

    if (hargamenu >= 20000) {
    kategori = "menu premium";
    }else {
    kategori = "menu reguler";
    }

console.log(`menu ke-${i+1} : ${hargamenu} -> ${kategori}`);
    }