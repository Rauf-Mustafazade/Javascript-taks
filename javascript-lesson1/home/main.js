// 3 ədəd dəyişən yaradın
//  (a, b, c). Ən böyük ədədi ekrana yazdırın.
//  İstifadəçidən imtahan balını daxil etməyi istəyin. Bal aşağıdakı şərtlərlə qiymətləndirilsin:
// 0–49 → "Kəsildin"
// 50–69 → "Kafi"
// 70–89 → "Yaxşı"
// 90–100 → "Əla"
// Əgər 100-dən böyük və ya mənfi bal daxil edərsə "Yanlış bal daxil etmisən" yazdırın.

//Task 1 with and 
let baki = 230
let ganca = 120
let sumqayit = 100
if (baki > ganca && baki > sumqayit) {
    console.log(baki)
}
else if (baki < sumqayit && ganca < sumqayit) {
    console.log(sumqayit)
}
else if (ganca > baki && ganca > sumqayit) {
    console.log(ganca)
}
else {
    console.log("Melimat sefdir")
}

// Task 1
// let baki = 230;
// let ganca = 120;
// let sumqayit = 100;

// let max = Math.max(baki, ganca, sumqayit);

// console.log("Ən böyük rəqəm:", max);

//Task 2
let telebe = prompt("Imtahan balini qeyd et")
if (telebe <= 49 && telebe >= 0) {
    console.log("Kesildin")
}
else if (telebe <= 69 && telebe >= 50 && telebe >= 0)  {
    console.log("Kafi")
}
else if (telebe <= 89 && telebe >= 70 && telebe >= 0) {
    console.log("Yaxwi")
}
else if (telebe <= 100 && telebe >= 90 && telebe >= 0) {
    console.log("Ela")
}
else {
    console.log("Yanliw bal daxil etmisen")
}
////
// let bal = prompt("İmtahan balını daxil et:");
// bal = Number(bal); // daxil edilən dəyəri ədədə çeviririk

// if (bal < 0 || bal > 100 || isNaN(bal)) {
//     console.log("Yanlış bal daxil etmisən");
// }
// else if (bal <= 49) {
//     console.log("Kəsildin");
// }
// else if (bal <= 69) {
//     console.log("Kafi");
// }
// else if (bal <= 89) {
//     console.log("Yaxşı");
// }
// else {
//     console.log("Əla");
// }