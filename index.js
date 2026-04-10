const button = document.querySelector('.inner-circle');
const message = document.querySelector(".message h1");
const bg = document.querySelector("body");
const icon = document.querySelector('.inner-circle i')

const savedTheme = localStorage.getItem("theme");

if(savedTheme == "DARK"){
    button.classList.toggle("move");
    bg.classList.toggle("bg");
    message.classList.toggle("text-color");
    message.innerHTML = "DARK MODE"
    icon.className = "fa-regular fa-moon";
}

localStorage.getItem("theme")
function themeSwitcher(){
    button.addEventListener("click",function(){
        button.classList.toggle('move');
        message.classList.toggle('text-color');
        bg.classList.toggle('bg');
        if(button.classList.contains('move')){
            message.innerHTML = "DARK MODE"
            localStorage.setItem("theme","DARK");
            icon.className = "fa-regular fa-moon";
        }
        else{
            message.innerHTML = "LIGHT MODE";
            localStorage.setItem("theme","LIGHT");
            icon.className = "fa-regular fa-sun";
        }
    })
}

themeSwitcher();