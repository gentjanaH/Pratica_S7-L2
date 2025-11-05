// ESERCIZIO 1
const KEY = "memory"

const saveButton = document.getElementById("save")
const deleteButton = document.getElementById("delete")
const firstName = document.getElementById("firstName")

const savedName = localStorage.getItem(KEY)
if (savedName) {
    firstName.value = savedName
}
// let arrayOfNames = []

// funzione per generare una card con il nome
const generateListOfNames = function () {

    const savedValue = document.getElementById("savedValue")
    const card = document.createElement("div")
    card.className = "card mt-2"

    card.innerHTML += `
    
      <div class="card-body d-flex justify-content-between align-items-center">
        <span>${firstName.value}</span>
        <button type="button" class="btn-close"  aria-label="Close"></button>
      </div>
    
    `
    const closeButton = card.querySelector(".btn-close")
    closeButton.addEventListener("click", () => {
        card.remove()
    })
    savedValue.appendChild(card)
}

// const names = localStorage.getItem(KEY)
// if (names.length > 0) {
//     arrayOfNames = names
//     arrayOfNames.forEach((nome) =>
//         generateListOfNames(nome))
// }


const form = document.getElementById("form")
form.addEventListener("submit", (e) => {
    e.preventDefault()
})

// PULSANTE SALVA

saveButton.addEventListener("click", () => {

    const firstNameContent = firstName.value

    if (firstNameContent !== "") {
        // arrayOfNames.push(firstNameContent)
        localStorage.setItem(KEY, firstNameContent)
        generateListOfNames(firstNameContent)
    }

})



// PULSANTE ELIMINA

deleteButton.addEventListener('click', () => {

    firstName.value = ''

    localStorage.removeItem(KEY)
})


// COUNTER
const time = "secondi"
let seconds

if (sessionStorage.getItem(time) !== null) {
    seconds = parseInt(sessionStorage.getItem(time))
} else {
    seconds = 0
}

setInterval(() => {

    seconds += 1

    const container = document.getElementById("counter")
    container.innerHTML = ` <span class="fs-1">${seconds}</span>`

    sessionStorage.setItem(time, seconds)

}, 1000)