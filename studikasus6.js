const umur = [8, 13, 17, 20, 25, 11];

for (let i = 0; i <umur.length; i++){
    const umurorang = umur[i];
    let status = "";

    if (umurorang >= 17 ) {
        status = "boleh masuk";   
     } else {
        status = "tidak boleh masuk";
    }
    console.log(`orang ke-${i + 1} : ${umurorang} -> ${status}`);
}
