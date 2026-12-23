const div = document.querySelector("body > div");
let current = "";

div.addEventListener("click", (event) => {
  if (event.target.matches("div[id]")) {
    const isFull = event.target.hasAttribute("class");
    if (!current) {
      if (isFull) {
        current = event.target.classList.value;
        event.target.removeAttribute("class");
        console.log(current);
      }
    } else {
      if (!isFull) {
        event.target.classList.add(current);
        console.log(event.target);
        current = "";
      }
    }
  }
});
