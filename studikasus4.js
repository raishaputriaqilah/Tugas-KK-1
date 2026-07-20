const stok = [12, 0, 5, 8, 0, 20];

let baranghabis =  0;
let barangtersedia = 0;

for (let i = 0; i < stok.length; i++) {
  const jumlahstok = stok[i];
  let status = "";

  if (jumlahstok === 0 ) {
    status = "barang habis";
    baranghabis++;
  }
  else {
    status = "barang tersedia";
    barangtersedia++;

  }
  console.log(`barang ke-${i + 1} : ${jumlahstok} -> ${status}`);

}

console.log(`jumlah barang yang habis : ${baranghabis}`);
console.log(`jumlah barang yang tersedia : ${barangtersedia}`);