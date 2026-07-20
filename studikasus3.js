const hero = [
"Layla",
"Ling",
"Franco",
"Fanny",
"Miya",
"Eudora"
];

for (let i = 0; i < hero.length ; i++) {
    const namahero = hero[i]
    const hurufdepan = namahero [0];
    if (hurufdepan.toUpperCase() === "F") {
    console.log (`${namahero} -> hero assasin/hero tank`) ;
    } else {
    console.log (`${namahero} -> hero biasa`);
    }
}