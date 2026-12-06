// Create one singer card and append it to the supplied container.
function createCard(singer, container) {
  const article = document.createElement("article")
  article.className = "singer-card"

  const title = document.createElement("h2")
  title.textContent = singer.name

  const singerGender = singer.gender === "female" ? "זמרת" : "זמר";
  const summary = document.createElement("h3")
  const currentYear = new Date().getFullYear()
  const singerAge = currentYear-singer.year
  summary.textContent = `${singerGender} | שנת לידה: ${singer.year} | גיל: ${singerAge}`

  const img = document.createElement("img")
  img.src = singer.pic
  img.alt = singer.name
  img.width = 200
  img.height = 200

  const description = document.createElement("p")
  description.className = "singer-desc"
  description.textContent = singer.description

  article.append(title, summary, img, description)
  container.appendChild(article)
}

// Replace the current cards and update the heading with the selected list.
function displayCards(list, headline) {
  const container = document.getElementById("singer-card-row")
  container.innerHTML = ""
  list.forEach(singer => createCard(singer, container))

  document.getElementById("btn-description").textContent =
    `${headline} (${list.length})`
}

// Estimate ages using the current year and each singer's birth year.
const currentYear = new Date().getFullYear()

function setActiveButton(buttonId) {
  document.querySelectorAll(".filter-btn").forEach(filterButton => {
    filterButton.classList.toggle("active", filterButton.id === buttonId)
  })
}

function showAllSingers() {
  setActiveButton("all-singers")
  displayCards(singers, "כל הזמרים")
}

function showFemaleSingers() {
  setActiveButton("female-singers")
  const femaleSingers = singers.filter(singer => singer.gender === "female")
  displayCards(femaleSingers, "זמרות")
}

function showMaleSingers() {
  setActiveButton("male-singers")
  const maleSingers = singers.filter(singer => singer.gender === "male")
  displayCards(maleSingers, "זמרים")
}

// Show singers younger than 30, regardless of gender.
function showSingersUnder30() {
  setActiveButton("under30-singers")
  const youngSingers = singers.filter(
    singer => currentYear - singer.year < 30
  )
  displayCards(youngSingers, "מתחת לגיל 30")
}

function showMaleSingersOver30() {
  setActiveButton("male-singers-over30")
  const maleSingersOver30 = singers.filter(
    singer => singer.gender === "male" && currentYear - singer.year > 30
  )
  displayCards(maleSingersOver30, "זמרים מעל גיל 30")
}

// Apply both the gender and age filters.
function showFemaleSingersOver28() {
  setActiveButton("female-singers-over28")
  const femaleSingersOver28 = singers.filter(
    singer => singer.gender === "female" && currentYear - singer.year > 28
  )
  displayCards(femaleSingersOver28, "זמרות מעל גיל 28")
}

// Add an event listener to each filter button.
document.getElementById("all-singers").addEventListener("click", showAllSingers)
document.getElementById("female-singers").addEventListener("click", showFemaleSingers)
document.getElementById("male-singers").addEventListener("click", showMaleSingers)
document.getElementById("under30-singers").addEventListener("click", showSingersUnder30)
document.getElementById("male-singers-over30").addEventListener("click", showMaleSingersOver30)
document.getElementById("female-singers-over28").addEventListener("click", showFemaleSingersOver28)

// Show all singers when opening the site.
showAllSingers()