const html = document.documentElement
const img = document.querySelector("#profile img")
const switchButton = document.querySelector("#switch button")
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

function applyTheme() {
  const light = html.classList.contains("light")
  img.setAttribute("src", light ? "assets/avatar-light.jpg" : "assets/avatar.jpg")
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

if (!reduceMotion) {
  const symbols = ["{ }", "</>", "=>", ";", "( )", "[ ]", "&&", "//", "#", "</>", "{ }", "=>"]
  const layer = document.createElement("div")
  layer.id = "floating-code"
  layer.setAttribute("aria-hidden", "true")
  const small = window.matchMedia("(max-width: 900px)").matches
  const count = small ? 10 : 16
  for (let i = 0; i < count; i++) {
    const s = document.createElement("span")
    const dur = 22 + Math.random() * 20
    s.textContent = symbols[i % symbols.length]
    const span = small ? 70 : 100
    s.style.setProperty("--x", `${(100 - span) / 2 + (i / count) * span + Math.random() * (span / count)}vw`)
    s.style.setProperty("--size", `${(small ? 14 : 14) + Math.random() * (small ? 10 : 14)}px`)
    s.style.setProperty("--dur", `${dur}s`)
    s.style.setProperty("--delay", `${-Math.random() * dur}s`)
    s.style.setProperty("--drift", `${(Math.random() - 0.5) * 120}px`)
    s.style.setProperty("--rot", `${(Math.random() - 0.5) * 90}deg`)
    s.style.setProperty("--alpha", (small ? 0.4 + Math.random() * 0.18 : 0.22 + Math.random() * 0.2).toFixed(2))
    layer.appendChild(s)
  }
  document.body.prepend(layer)
}