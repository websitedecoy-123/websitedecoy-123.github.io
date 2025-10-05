const nothingHere = document.getElementById("html")
const hyperlink = document.getElementById("news_t1")
const hyperlink1 = document.getElementById("news_t2")

var sound = new Audio('./audio/hue.wav')
activated = false



hyperlink.addEventListener("click", function() {
    if(activated == false){
        nothingHere.style.backgroundImage = "url(https://i.redd.it/49w0f41wgql91.jpg)"
        activated = true
        sound.play()
        setTimeout(function() {
            activated = false
                nothingHere.style.backgroundImage = "url(https://st4.depositphotos.com/22719282/38770/i/450/depositphotos_387700050-stock-photo-dark-black-geometric-grid-carbon.jpg)";
            }, 500);  
        }
    })

hyperlink1.addEventListener("click", function() {
    if(activated == false){
        nothingHere.style.backgroundImage = "url(https://i.redd.it/49w0f41wgql91.jpg)"
        activated = true
        sound.play()
        setTimeout(function() {
            activated = false
                nothingHere.style.backgroundImage = "url(https://st4.depositphotos.com/22719282/38770/i/450/depositphotos_387700050-stock-photo-dark-black-geometric-grid-carbon.jpg)";
            }, 500);  
        }
    })