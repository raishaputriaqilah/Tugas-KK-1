const hadir = [
true,
false,
true,
true,
false,
true
];

let totalhadir = 0;
let totaltidakhadir = 0;

for (let i = 0; i < hadir.length; i++) {
    const statushadir = hadir[i];
    let teksstatus = "" ;
    if (statushadir === true) {
    teksstatus = "hadir";
    totalhadir++;
    } else {
        teksstatus = "tidak hadir" ;
        totaltidakhadir++;
    }
    console.log(`siswa ke-${i+1} : ${statushadir} -> ${teksstatus}`);
}

console.log(`total siswa yang hadir : ${totalhadir}`);
console.log(`total siswa yang tidak hadir : ${totaltidakhadir}`);