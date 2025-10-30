// let a  = document.querySelector("button")
// let b = document.querySelector("h1")
// a.addEventListener("click", ()=>{
//     let c =  Math.floor(Math.random() *100)

//     b.innerHTML = (c)    
// })

let btn = document.querySelector("button")
let circle = document.querySelector("div")
btn.addEventListener("click", ()=>{
    circle.classList.toggle("circle")
    
})