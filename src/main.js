import './style.css'
import "bootstrap/dist/css/bootstrap.css";

let adatok = []
let app = document.getElementById("app")
async function init() {
  const response = await fetch("http://localhost:3000/games");
  adatok = await response.json();
  console.log(adatok)

  betoltes();
}

init()

function betoltes() {
  for (let adat of adatok) {
    const card = document.createElement("div")
    const cardbody = document.createElement("div")
    const title = document.createElement("h5")
    const rating = document.createElement("p")
    
    card.classList.add("card")
    cardbody.classList.add("card-body")
    title.classList.add("card-text")
    rating.classList.add("card-text")

    title.innerText = adat.name
    rating.innerText = "⭐".repeat(Math.round(adat.rating))

    if (adat.rating >= 4.8) {
      card.style.backgroundColor = "lightgreen"
    }
    else if (adat.rating <= 4) {
      card.style.backgroundColor = "lightyellow"    
    }

    card.classList.add("col-3")
    

    cardbody.appendChild(title)
    cardbody.appendChild(rating)
    card.appendChild(cardbody)
    app.appendChild(card)
  }
}