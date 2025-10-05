const nothingHere = document.getElementById("html")

const button1 = document.getElementById("shop_buy")
const button2 = document.getElementById("shop_buy2")

var sound = new Audio('./audio/lol.wav')
activated = false

button1.addEventListener("click", function() {
    if(activated == false){
        nothingHere.style.backgroundImage = "url(https://preview.redd.it/the-pointing-and-laughing-cat-but-its-susie-v0-ql6xq2yrjbqe1.jpg?width=640&crop=smart&auto=webp&s=a2d95fcb5891dc819a689cfa77d56f66f5239209)"
        activated = true
        sound.play()
        setTimeout(function() {
            activated = false
                nothingHere.style.backgroundImage = "url(https://st4.depositphotos.com/22719282/38770/i/450/depositphotos_387700050-stock-photo-dark-black-geometric-grid-carbon.jpg)";
            }, 3300);  
        }
})

button2.addEventListener("click", function() {
    if(activated == false){
        nothingHere.style.backgroundImage = "url(https://preview.redd.it/the-pointing-and-laughing-cat-but-its-susie-v0-ql6xq2yrjbqe1.jpg?width=640&crop=smart&auto=webp&s=a2d95fcb5891dc819a689cfa77d56f66f5239209)"
        activated = true
        sound.play()
        setTimeout(function() {
            activated = false
                nothingHere.style.backgroundImage = "url(https://st4.depositphotos.com/22719282/38770/i/450/depositphotos_387700050-stock-photo-dark-black-geometric-grid-carbon.jpg)";
            }, 3300);  
        }
})