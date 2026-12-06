// Calculate age by subtracting the birth year from the current year
function getSingerAge(singer) {
  return new Date().getFullYear() - singer.year
}

function createCard(singer, container) {
  const article = document.createElement("article")
  article.className = "singer-card"

  const title = document.createElement("h2")
  title.textContent = singer.name

  const singerGender = singer.gender === "female" ? "זמרת" : "זמר"
  const singerAge = getSingerAge(singer)
  const summary = document.createElement("p")
  summary.className = "singer-info"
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

function displayCards(list, filterLabel) {
  const container = document.getElementById("singer-card-row")
  container.replaceChildren()
  list.forEach(singer => createCard(singer, container))

  document.getElementById("btn-description").textContent =
    `${filterLabel} (${list.length})`
}

function setActiveButton(buttonId) {
  document.querySelectorAll(".filter-btn").forEach(filterButton => {
    filterButton.setAttribute("aria-pressed", String(filterButton.id === buttonId))
  })
}

function showAllSingers() {
  setActiveButton("all-singers")
  displayCards(singers, "כל הזמרים והזמרות")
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

function showSingersUnder30() {
  setActiveButton("under30-singers")
  const youngSingers = singers.filter(singer => getSingerAge(singer) < 30)
  displayCards(youngSingers, "מתחת לגיל 30")
}

function showMaleSingersOver30() {
  setActiveButton("male-singers-over30")
  const maleSingersOver30 = singers.filter(
    singer => singer.gender === "male" && getSingerAge(singer) > 30
  )
  displayCards(maleSingersOver30, "זמרים מעל גיל 30")
}

function showFemaleSingersOver28() {
  setActiveButton("female-singers-over28")
  const femaleSingersOver28 = singers.filter(
    singer => singer.gender === "female" && getSingerAge(singer) > 28
  )
  displayCards(femaleSingersOver28, "זמרות מעל גיל 28")
}

document.getElementById("all-singers").addEventListener("click", showAllSingers)
document.getElementById("female-singers").addEventListener("click", showFemaleSingers)
document.getElementById("male-singers").addEventListener("click", showMaleSingers)
document.getElementById("under30-singers").addEventListener("click", showSingersUnder30)
document.getElementById("male-singers-over30").addEventListener("click", showMaleSingersOver30)
document.getElementById("female-singers-over28").addEventListener("click", showFemaleSingersOver28)

showAllSingers()
