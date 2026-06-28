let ul_menu = document.querySelector(".ul_menu")
let burger = document.querySelector(".burger")
let input_1 = document.querySelector(".input_1")
let inputt = document.querySelector(".inputt")
let container = document.querySelector(".container")
let button = document.querySelector("button")
let title = document.querySelector(".title")
let code = "12345"

button.addEventListener("click", (e)=>{
    if (input_1.value === code){
       container.classList.remove("none")
       container.classList.add("show")
       inputt.classList.remove("show")
       inputt.classList.add("none")
    }else{
        title.classList.remove("none")
        title.classList.add("show") 
    }
})
burger.addEventListener("click",()=>{
    ul_menu.classList.toggle("active")
    burger.classList.toggle("active")
})
