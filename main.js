let ul_menu = document.querySelector(".ul_menu")
let burger = document.querySelector(".burger")

burger.addEventListener("click",()=>{
    ul_menu.classList.toggle("active")
    burger.classList.toggle("active")
})