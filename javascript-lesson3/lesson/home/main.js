// İki komanda var, hərəsinin xalları array şəklində verilib. Hansının xalı çoxdursa, qalib kimi ekrana yaz.

// let team1 = [10, 20, 15]; 
// let team2 = [12, 18, 25];

// Çıxış: Team2 qalibdir (cəmi 55 > 45)

// let real = [30,20,30,20]
// let barca =[20,10,30,20]

// let cem = 0
// for (let index = 0; index < real.length; index++) {
//     cem = cem +real[index]
// }
// // console.log(cem)

// let cem1 = 0
// for (let index = 0; index < barca.length; index++) {
//     cem1 = cem1 +barca[index]
// }
// // console.log(cem1)
// if(cem>cem1){
// console.log(`qalib realdi ${cem} > ${cem1}`)
// } else if(cem1>cem){
//     console.log(`qalib barcadi ${cem1} > ${cem}`)
// }
// else{
//     console.log("hec hecedi")
// }

// let team1 = [10, 20, 15]; 
// let team2 = [12, 18, 25];

// // Əvvəlcə hər iki komandanın cəmini tapırıq
// let sum1 = team1.reduce((a, b) => a + b, 0);
// let sum2 = team2.reduce((a, b) => a + b, 0);

// // Daha sonra müqayisə edirik
// if (sum1 > sum2) {
//     console.log(`Team1 qalibdir (cəmi ${sum1} > ${sum2})`);
// } else if (sum2 > sum1) {
//     console.log(`Team2 qalibdir (cəmi ${sum2} > ${sum1})`);
// } else {
//     console.log(`Heç-heçədir (cəmi ${sum1} = ${sum2})`);
// }

 

// let input = +prompt("Введите число:");
//   let n = (input);
//   let isPrime = true;

//   if (n<2 || n % 1 !== 0) {
//     alert("Ошибка: введите целое число ≥ 2");
//   } else {
//     for (let i = 2; i < n; i++) {
//       if (n % i === 0) {
//         isPrime = false;
//         break;
//       }
//     }

//     if (isPrime) {
//       alert(n + " — простое число");
//     } else {
//       alert(n + " — составное число");
//     }
//   }

// let qrup = ["baxtiyar","xedice","saide"]
let a = ["Bextiyar","Rauf","Nahid","Nazir","Mehemmedeli","Xedice","seide"]
let IsBool = true
while(IsBool){

let yoxla =prompt("sileceyiniz adi daxil et")
 let index= a.indexOf(yoxla)
 a.splice(index,1)
 if(yoxla =="stop"){
    IsBool = false

 }

 console.log(a)
}

// let a = ["Bextiyar","Rauf","Nahid","Nazir","Mehemmedeli","Xedice","seide"]
// let isBool = true
// while(isBool){
//     let req = prompt("sileceyiniz adi daxil edin");
//      let index = a.indexOf(req)
//       a.splice(index,1)
     

//       if(req == "stop"){
//         isBool = false
//       }
// }
//     console.log(a);