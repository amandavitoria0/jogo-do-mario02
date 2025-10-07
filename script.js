const Background = document.querySelector(".plano_fundo");
const Backgrounds = [
    "./maps/mapa01.gif",
    "./maps/mapa02.gif",
    "./maps/mapa03.gif"
]

const random = Math.floor(Math.random() * Backgrounds.length)
Background.src = Backgrounds[random]

const aranha = document.querySelector(".personagem")

const position = {
    top: 600,
    left: 0
}

function Move (top,left){
    personagem.style.top = top + "px";
    personagem.style.top = left + "px";
}

document.addEventListener('keydown',(event)=>{
   if(event.key == "ArrowLeft"){
   position.left -= 10
   Character.src = ".aranha"

   }

   else if (event.key == "ArromwRight"){
    position.left += 10
   }

   Move(position.top,position.left)
})


