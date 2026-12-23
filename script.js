const div = document.querySelector("body > div");
let current = "";

div.addEventListener("click", (event) => {
  if (event.target.matches("div[id]")) {
    const isFull = event.target.hasAttribute("class");
    if (!current && isFull) {
      current = event.target.classList.value;
      event.target.removeAttribute("class");
    } else if (current && !isFull) {
      event.target.classList.add(current);
      current = "";
    }
  }
});
