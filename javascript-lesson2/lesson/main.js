// for (let index = 10; index >0 ; index--) {

//     console.log(index)
// }
// for (let i = 0; i <=100; i++) {
    
//     console.log(i)
// }

// /////FOR
for (let i = 1; i <=100; i++) {
    if(i%2 ==0){
        console.log(`cut regemdir ${i}`)
    }
   
}

// ///WHILE
let a = 1
while(a<=100){

if(a%2 ==0){
    console.log(`cut regemdir ${a}`)
}
    a++
}

// ////DO WHILE
let b = 1
do{
if(b%2 ==0)
    console.log(`cut regemdir ${b}`)
b++
}while(b<=100){
}

let muwteri = prompt("Bir regem sec")
let cem=0
for (let i=0; i<muwteri; i++) {
    cem+=i
}
console.log(cem)