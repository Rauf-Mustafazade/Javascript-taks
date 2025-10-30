let products = ["iphone15", "samsung s24", "xiaomi 14", "huawei mate 60"]
let prices = [3500, 3200, 2500, 3100]


for (let i = 0; i < products.length; i++) {
  console.log(products[i].toUpperCase());
}
console.log(products);

//  let rauf = products
while (true) {
  let req = prompt("Məhsul adini daxil et ")
  let boyuk = req.toUpperCase()
  if (boyuk=== "STOP") {
    break;
  }

  if (products.includes(boyuk)) {
    console.log("Məhsul tapildi ");
  } else {
    console.log("Məhsul yoxdur");
  }
}


console.log( `Qiymetlerin Massivi: ${prices}`);

let max = Math.max(...prices);
let min = Math.min(...prices);
let avgPrice = 0;

for (let i = 0; i < prices.length; i++) {
  avgPrice += prices[i];
}
avgPrice = avgPrice / prices.length;

console.log("Ən bahali qiymət:", max)
console.log("Ən ucuz qiymət:", min)
console.log("Orta qiymət:", avgPrice)