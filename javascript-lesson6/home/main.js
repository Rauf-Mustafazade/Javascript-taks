let sebet = ["alma","armud","banan"]
while(true){|
let req = prompt("istediyiniz mehsulu elave edin")
if(req == "stop"){
break
}
if(sebet.includes(req)){
    console.log("Mehsul artiq sebetde var")
}
else{
    sebet.push(req)
    console.log(" mehsul elave olundy")  
}
console.log(sebet)
}