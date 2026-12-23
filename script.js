const tea = document.getElementById("glass-tea");
const coffee = document.getElementById("glass-coffee");
const blank = document.getElementById("glass-blank");

let current = "";

tea.addEventListener("click", (event) => {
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
});

coffee.addEventListener("click", (event) => {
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
});

blank.addEventListener("click", (event) => {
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
});
