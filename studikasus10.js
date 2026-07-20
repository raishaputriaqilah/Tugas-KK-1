const skor = [100, 450, 800, 150, 900];

for (let i = 0; i < skor.length; i++) {
    const skorplayer = skor[i];
    let rank = "";

    if (skorplayer >= 800) {
    rank = "mythic";
    } else if (skorplayer >= 500) {
    rank = "lengeds";
    } else if (skorplayer >= 300) {
    rank = "epic";
    } else {
    rank = "warrior";
    }
    console.log(`skor player ke-${i+1} : ${skorplayer} -> ${rank}`);
}