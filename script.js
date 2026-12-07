const html = document.documentElement
const img = document.querySelector("#profile img")
const switchButton = document.getElementById("switch")
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

function applyTheme() {
  const light = html.classList.contains("light")
  img.setAttribute("src", light ? "assets/avatar-light.png" : "assets/avatar.png")
  switchButton.setAttribute("aria-pressed", String(light))
  document.querySelector('meta[name="theme-color"]').setAttribute("content", light ? "#eef1f6" : "#1c222c")
}

function toggleMode() {
  html.classList.toggle("light")
  localStorage.setItem("theme", html.classList.contains("light") ? "light" : "dark")
  applyTheme()
}

applyTheme()

const nameTitle = document.querySelector("#profile h1")
const fullName = nameTitle.textContent.trim()
nameTitle.setAttribute("aria-label", fullName)
if (!reduceMotion) {
  nameTitle.textContent = ""
  nameTitle.classList.add("typing")
  let n = 0
  const typeName = () => {
    nameTitle.textContent = fullName.slice(0, ++n)
    if (n < fullName.length) setTimeout(typeName, 70 + Math.random() * 70)
    else nameTitle.classList.remove("typing")
  }
  setTimeout(typeName, 600)
}
