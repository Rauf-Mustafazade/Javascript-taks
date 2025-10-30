// Tapşırıq 1: İki ədədin ortalaması
// İstifadəçidən iki tam ədəd daxil etməsini tələb edən proqram yazın. Proqram daxil edilən ədədlərin ortalamasını hesablamalı və nəticəni ekrana çıxarmalıdır.
// Nümunə:
// Giriş: a = 8, b = 12
// Çıxış: 10
// Tapşırıq 2: Faktorial tapmaq
// İstifadəçidən n tam ədədini daxil etməsini tələb edən proqram yazın. Proqram n! faktorialını hesablamalı və nəticəni ekrana çıxarmalıdır.
// Faktorial — n! = 1 * 2 * 3 * ... * n
// Nümunə:
// Giriş: n = 5
// Çıxış: 120

//Task1
//  let a = +prompt("Eded a daxil et")
//  let b = +prompt("Eded b daxil et")
//  let ortalama =((a+b)/2)
//  console.log(`ortalama ${ortalama}`)

 //Task2
 let n = +prompt("tam eded daxil edin")
let vurmaq = 1
for (let i = 0; i<=n; i++) {
// vurmaq=vurmaq*i
  vurmaq*=i  
  if( i===0){
console.log("cavab birdi")
// break
  }
}if(vurmaq!==0){
  console.log(` bu reqemin faktoriali ${vurmaq}`)
}
